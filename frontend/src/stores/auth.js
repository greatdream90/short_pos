import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import api from '@/services/api'

export const useAuthStore = defineStore('auth', () => {
  const user = ref(null)
  const accessToken = ref(null)
  const refreshToken = ref(null)
  const tempPhone = ref(null) // For two-step login

  const isAuthenticated = computed(() => !!accessToken.value)

  // Initialize from localStorage
  const initAuth = () => {
    const savedUser = localStorage.getItem('user')
    const savedAccessToken = localStorage.getItem('accessToken')
    const savedRefreshToken = localStorage.getItem('refreshToken')

    if (savedUser && savedAccessToken) {
      user.value = JSON.parse(savedUser)
      accessToken.value = savedAccessToken
      refreshToken.value = savedRefreshToken
      api.setAuthToken(savedAccessToken)
    }
  }

  // Request login (step 1)
  const requestLogin = async (phone) => {
    try {
      const response = await api.post('/auth/request-login', { phone })
      tempPhone.value = phone
      return response.data
    } catch (error) {
      throw error
    }
  }

  // Login with PIN (step 2)
  const login = async (pin) => {
    try {
      const response = await api.post('/auth/login', {
        phone: tempPhone.value,
        pin
      })

      const { user: userData, accessToken: token, refreshToken: refresh } = response.data.data

      user.value = userData
      accessToken.value = token
      refreshToken.value = refresh

      // Save to localStorage
      localStorage.setItem('user', JSON.stringify(userData))
      localStorage.setItem('accessToken', token)
      localStorage.setItem('refreshToken', refresh)

      // Set token for future requests
      api.setAuthToken(token)

      tempPhone.value = null

      return response.data
    } catch (error) {
      throw error
    }
  }

  // Logout
  const logout = async () => {
    try {
      if (refreshToken.value) {
        await api.post('/auth/logout', { refresh_token: refreshToken.value })
      }
    } catch (error) {
      console.error('Logout error:', error)
    } finally {
      user.value = null
      accessToken.value = null
      refreshToken.value = null
      tempPhone.value = null

      localStorage.removeItem('user')
      localStorage.removeItem('accessToken')
      localStorage.removeItem('refreshToken')

      api.setAuthToken(null)
    }
  }

  // Refresh token
  const refresh = async () => {
    try {
      const response = await api.post('/auth/refresh', {
        refresh_token: refreshToken.value
      })

      const { accessToken: newToken, refreshToken: newRefresh } = response.data.data

      accessToken.value = newToken
      refreshToken.value = newRefresh

      localStorage.setItem('accessToken', newToken)
      localStorage.setItem('refreshToken', newRefresh)

      api.setAuthToken(newToken)

      return response.data
    } catch (error) {
      await logout()
      throw error
    }
  }

  // Change PIN
  const changePin = async (oldPin, newPin) => {
    try {
      const response = await api.post('/auth/change-pin', {
        old_pin: oldPin,
        new_pin: newPin
      })
      return response.data
    } catch (error) {
      throw error
    }
  }

  return {
    user,
    accessToken,
    refreshToken,
    tempPhone,
    isAuthenticated,
    initAuth,
    requestLogin,
    login,
    logout,
    refresh,
    changePin
  }
})
