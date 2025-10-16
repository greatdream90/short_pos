<template>
  <div class="min-h-screen flex items-center justify-center px-4 bg-gradient-to-br from-primary-500 to-primary-700">
    <div class="w-full max-w-md">
      <!-- Logo/Header -->
      <div class="text-center mb-8 fade-in">
        <div class="w-20 h-20 mx-auto mb-4 bg-white rounded-full flex items-center justify-center shadow-lg">
          <svg class="w-12 h-12 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/>
          </svg>
        </div>
        <h1 class="text-3xl font-bold text-white mb-2">Short POS</h1>
        <p class="text-primary-100">ระบบขายหน้าร้าน</p>
      </div>

      <!-- Login Form -->
      <div class="bg-white rounded-2xl shadow-2xl p-8 slide-up">
        <h2 class="text-2xl font-semibold text-gray-800 mb-6 text-center">เข้าสู่ระบบ</h2>

        <form @submit.prevent="handleSubmit">
          <div class="mb-6">
            <label class="block text-sm font-medium text-gray-700 mb-2">
              หมายเลขโทรศัพท์
            </label>
            <div class="relative">
              <input
                v-model="phone"
                type="tel"
                placeholder="08XXXXXXXX"
                maxlength="10"
                class="input text-lg"
                :class="{ 
                  'border-red-500 focus:ring-red-500': error || (phone && !isValidPhone),
                  'border-green-500 focus:ring-green-500': phone && isValidPhone
                }"
                @input="handlePhoneInput"
                @blur="validatePhone"
              />
              <!-- Success Icon -->
              <div v-if="phone && isValidPhone" class="absolute right-3 top-1/2 -translate-y-1/2">
                <svg class="w-6 h-6 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
              </div>
              <!-- Error Icon -->
              <div v-else-if="phone && !isValidPhone && phone.length >= 10" class="absolute right-3 top-1/2 -translate-y-1/2">
                <svg class="w-6 h-6 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
              </div>
            </div>
            <!-- Validation Messages -->
            <div class="mt-2 text-sm">
              <p v-if="!phone" class="text-gray-500">กรุณากรอกเบอร์โทรศัพท์ 10 หลัก ขึ้นต้นด้วย 0</p>
              <p v-else-if="phone.length < 10" class="text-yellow-600 flex items-center">
                <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>
                </svg>
                เบอร์ไม่ครบ ({{ phone.length }}/10)
              </p>
              <p v-else-if="!isValidPhone" class="text-red-600 flex items-center">
                <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                </svg>
                รูปแบบเบอร์โทรศัพท์ไม่ถูกต้อง
              </p>
              <p v-else class="text-green-600 flex items-center">
                <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                </svg>
                รูปแบบถูกต้อง
              </p>
            </div>
          </div>

          <button
            type="submit"
            class="btn btn-primary btn-lg w-full bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700"
            :disabled="loading || !isValidPhone"
          >
            <span v-if="!loading">ถัดไป</span>
            <span v-else class="flex items-center justify-center">
              <svg class="animate-spin h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              กำลังตรวจสอบ...
            </span>
          </button>

          <p v-if="error" class="mt-3 text-sm text-red-600 text-center bg-red-50 border border-red-200 rounded-lg py-2 px-3">
            {{ error }}
          </p>
        </form>

        <div class="mt-6 pt-6 border-t border-gray-200 text-center text-sm text-gray-600">
          <p>กรุณาติดต่อผู้ดูแลระบบเพื่อขอรหัสเข้าใช้งาน</p>
        </div>
      </div>

      <!-- Footer -->
      <div class="mt-8 text-center text-white text-sm opacity-75">
        <p>&copy; 2024 Short POS. All rights reserved.</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useToast } from 'vue-toastification'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const toast = useToast()
const authStore = useAuthStore()

const phone = ref('')
const loading = ref(false)
const error = ref('')

const isValidPhone = computed(() => {
  // ต้องขึ้นต้นด้วย 0 และตามด้วยตัวเลข 9 ตัว (รวม 10 หลัก)
  // เบอร์มือถือไทย: 06, 08, 09
  const phoneRegex = /^0[689][0-9]{8}$/
  return phoneRegex.test(phone.value)
})

const handlePhoneInput = (e) => {
  // อนุญาตเฉพาะตัวเลข
  phone.value = e.target.value.replace(/[^0-9]/g, '')
  error.value = ''
}

const validatePhone = () => {
  if (phone.value && !isValidPhone.value) {
    if (phone.value.length !== 10) {
      error.value = 'เบอร์โทรศัพท์ต้องมี 10 หลัก'
    } else if (!phone.value.startsWith('0')) {
      error.value = 'เบอร์โทรศัพท์ต้องขึ้นต้นด้วย 0'
    } else {
      error.value = 'รูปแบบเบอร์โทรศัพท์ไม่ถูกต้อง'
    }
  }
}

const handleSubmit = async () => {
  if (!phone.value) {
    error.value = 'กรุณากรอกหมายเลขโทรศัพท์'
    toast.warning('กรุณากรอกหมายเลขโทรศัพท์')
    return
  }

  if (!isValidPhone.value) {
    validatePhone()
    toast.warning(error.value || 'กรุณากรอกหมายเลขโทรศัพท์ให้ถูกต้อง')
    return
  }

  loading.value = true
  error.value = ''

  try {
    await authStore.requestLogin(phone.value)
    toast.success('กรุณากรอก PIN')
    router.push({ name: 'pin' })
  } catch (err) {
    error.value = err.response?.data?.message || 'ไม่พบผู้ใช้งานในระบบ กรุณาติดต่อผู้ดูแล'
    toast.error(error.value)
  } finally {
    loading.value = false
  }
}
</script>
