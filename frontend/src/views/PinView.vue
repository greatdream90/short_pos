<template>
  <div class="min-h-screen flex items-center justify-center px-4 bg-gradient-to-br from-primary-500 via-primary-600 to-primary-700">
    <div class="w-full max-w-md">
      <!-- Header -->
      <div class="text-center mb-8 fade-in">
        <button
          @click="router.push({ name: 'login' })"
          class="inline-flex items-center text-white mb-4 hover:text-primary-100 bg-white/20 px-4 py-2 rounded-lg transition-colors"
        >
          <svg class="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
          </svg>
          กลับ
        </button>
        <h1 class="text-2xl font-bold text-white mb-2">ใส่รหัส PIN</h1>
        <p class="text-primary-100 text-lg">{{ authStore.tempPhone }}</p>
      </div>

      <!-- PIN Form -->
      <div class="bg-white rounded-2xl shadow-2xl p-8 slide-up backdrop-blur-sm bg-white/95">
        <div class="mb-8">
          <p class="text-center text-gray-700 mb-6">กรุณากรอกรหัส PIN 6 หลัก</p>
          
          <!-- PIN Display -->
          <div class="flex justify-center gap-3 mb-8">
            <div
              v-for="i in 6"
              :key="i"
              class="w-12 h-12 rounded-lg border-2 flex items-center justify-center transition-all"
              :class="pin.length >= i ? 'border-primary-500 bg-primary-50' : 'border-gray-300'"
            >
              <div
                v-if="pin.length >= i"
                class="w-3 h-3 rounded-full bg-primary-600"
              ></div>
            </div>
          </div>

          <!-- Virtual Numpad -->
          <div class="grid grid-cols-3 gap-3">
            <button
              v-for="num in [1,2,3,4,5,6,7,8,9]"
              :key="num"
              @click="addDigit(num)"
              class="h-16 bg-gray-100 hover:bg-gray-200 active:bg-gray-300 rounded-lg text-2xl font-semibold transition-colors"
              :disabled="pin.length >= 6"
            >
              {{ num }}
            </button>
            
            <button
              @click="clearPin"
              class="h-16 bg-gray-100 hover:bg-gray-200 active:bg-gray-300 rounded-lg text-sm font-medium transition-colors"
            >
              ล้าง
            </button>
            
            <button
              @click="addDigit(0)"
              class="h-16 bg-gray-100 hover:bg-gray-200 active:bg-gray-300 rounded-lg text-2xl font-semibold transition-colors"
              :disabled="pin.length >= 6"
            >
              0
            </button>
            
            <button
              @click="removeDigit"
              class="h-16 bg-gray-100 hover:bg-gray-200 active:bg-gray-300 rounded-lg transition-colors flex items-center justify-center"
            >
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2M3 12l6.414 6.414a2 2 0 001.414.586H19a2 2 0 002-2V7a2 2 0 00-2-2h-8.172a2 2 0 00-1.414.586L3 12z"/>
              </svg>
            </button>
          </div>
        </div>

        <p v-if="error" class="text-sm text-red-600 text-center mb-4">{{ error }}</p>

        <button
          @click="handleLogin"
          class="btn btn-primary btn-lg w-full"
          :disabled="loading || pin.length !== 6"
        >
          <span v-if="!loading">เข้าสู่ระบบ</span>
          <span v-else class="flex items-center justify-center">
            <svg class="animate-spin h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            กำลังเข้าสู่ระบบ...
          </span>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useToast } from 'vue-toastification'
import { useAuthStore } from '@/stores/auth'
import socketService from '@/services/socket'

const router = useRouter()
const toast = useToast()
const authStore = useAuthStore()

const pin = ref('')
const loading = ref(false)
const error = ref('')

// Redirect if no phone
if (!authStore.tempPhone) {
  router.push({ name: 'login' })
}

const addDigit = (digit) => {
  if (pin.value.length < 6) {
    pin.value += digit.toString()
  }
}

const removeDigit = () => {
  pin.value = pin.value.slice(0, -1)
}

const clearPin = () => {
  pin.value = ''
}

// Auto-submit when 6 digits entered
watch(() => pin.value, (newPin) => {
  if (newPin.length === 6) {
    setTimeout(() => {
      handleLogin()
    }, 200)
  }
})

const handleLogin = async () => {
  if (pin.value.length !== 6) {
    error.value = 'กรุณากรอกรหัส PIN 6 หลัก'
    toast.warning('กรุณากรอกรหัส PIN 6 หลัก')
    return
  }

  loading.value = true
  error.value = ''

  try {
    await authStore.login(pin.value)
    
    // Connect WebSocket
    socketService.connect(authStore.user.id, authStore.user.role)
    
    toast.success(`ยินดีต้อนรับ ${authStore.user.name}!`)
    router.push({ name: 'home' })
  } catch (err) {
    error.value = err.response?.data?.message || 'รหัส PIN ไม่ถูกต้อง'
    toast.error(error.value)
    pin.value = ''
  } finally {
    loading.value = false
  }
}
</script>
