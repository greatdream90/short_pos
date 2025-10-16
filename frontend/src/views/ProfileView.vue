<template>
  <SalesLayout>
    <div class="min-h-screen bg-white">
      <!-- Profile Header -->
      <div class="bg-gradient-to-br from-green-500 to-green-600 px-6 py-8">
        <div class="max-w-lg mx-auto text-center">
          <div class="w-24 h-24 mx-auto mb-4 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border-4 border-white/30">
            <svg class="w-14 h-14 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
            </svg>
          </div>
          <h2 class="text-2xl font-bold text-white">{{ authStore.user?.name }}</h2>
          <p class="text-green-100 mt-1">{{ authStore.user?.phone }}</p>
          <span class="inline-block mt-3 px-4 py-1.5 bg-white/90 backdrop-blur-sm text-green-700 rounded-full text-sm font-medium">
            {{ authStore.user?.role?.name }}
          </span>
        </div>
      </div>

      <!-- Profile Content -->
      <div class="max-w-lg mx-auto px-4 -mt-6">
        <!-- Info Card -->
        <div class="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 mb-4">
          <h3 class="text-lg font-semibold text-gray-800 mb-4 flex items-center">
            <svg class="w-5 h-5 mr-2 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
            </svg>
            ข้อมูลส่วนตัว
          </h3>
          <div class="space-y-3">
            <div class="flex justify-between items-center py-3 border-b border-gray-100">
              <span class="text-gray-600">ชื่อ-นามสกุล</span>
              <span class="font-medium text-gray-800">{{ authStore.user?.name }}</span>
            </div>
            <div class="flex justify-between items-center py-3 border-b border-gray-100">
              <span class="text-gray-600">เบอร์โทรศัพท์</span>
              <span class="font-medium text-gray-800">{{ authStore.user?.phone }}</span>
            </div>
            <div class="flex justify-between items-center py-3">
              <span class="text-gray-600">ตำแหน่ง</span>
              <span class="font-medium text-green-600">{{ authStore.user?.role?.name }}</span>
            </div>
          </div>
        </div>

        <!-- Actions -->
        <div class="space-y-3">
          <button class="w-full bg-white hover:bg-gray-50 border-2 border-gray-200 rounded-xl px-6 py-4 flex items-center justify-between transition-all active:scale-95">
            <span class="flex items-center text-gray-800 font-medium">
              <svg class="w-6 h-6 mr-3 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z"/>
              </svg>
              เปลี่ยนรหัส PIN
            </span>
            <svg class="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
            </svg>
          </button>

          <button @click="handleLogout" class="w-full bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white rounded-xl px-6 py-4 flex items-center justify-between transition-all active:scale-95 shadow-lg">
            <span class="flex items-center font-medium">
              <svg class="w-6 h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/>
              </svg>
              ออกจากระบบ
            </span>
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  </SalesLayout>
</template>

<script setup>
import SalesLayout from '@/layouts/SalesLayout.vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useAlert } from '@/composables/useAlert'
import socketService from '@/services/socket'

const router = useRouter()
const authStore = useAuthStore()
const { confirmDialog } = useAlert()

const handleLogout = async () => {
  const result = await confirmDialog(
    'ต้องการออกจากระบบ?',
    'คุณจะต้อง Login ใหม่อีกครั้ง',
    'warning'
  )

  if (result.isConfirmed) {
    socketService.disconnect()
    await authStore.logout()
    router.push({ name: 'login' })
  }
}
</script>
