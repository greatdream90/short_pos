<template>
  <AdminLayout>
    <div class="p-6">
      <div class="mb-6">
        <h1 class="text-2xl font-bold text-gray-800">โปรไฟล์</h1>
        <p class="text-gray-600">ข้อมูลส่วนตัวและการตั้งค่า</p>
      </div>

      <!-- Profile Card -->
      <div class="max-w-2xl">
        <div class="card mb-6">
          <div class="flex items-center space-x-6 mb-6 pb-6 border-b">
            <div class="w-24 h-24 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full flex items-center justify-center">
              <svg class="w-16 h-16 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
              </svg>
            </div>
            <div class="flex-1">
              <h2 class="text-2xl font-bold text-gray-800">{{ authStore.user?.name }}</h2>
              <p class="text-gray-600 mt-1">{{ authStore.user?.phone }}</p>
              <span class="inline-block mt-2 px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                {{ authStore.user?.role?.name }}
              </span>
            </div>
          </div>

          <!-- Profile Info -->
          <div class="space-y-4">
            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">ชื่อ-นามสกุล</label>
                <div class="p-3 bg-gray-50 rounded-lg text-gray-800">{{ authStore.user?.name }}</div>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">เบอร์โทรศัพท์</label>
                <div class="p-3 bg-gray-50 rounded-lg text-gray-800">{{ authStore.user?.phone }}</div>
              </div>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">ตำแหน่ง</label>
              <div class="p-3 bg-gray-50 rounded-lg text-gray-800">{{ authStore.user?.role?.name }}</div>
            </div>
          </div>
        </div>

        <!-- Actions -->
        <div class="card">
          <h3 class="text-lg font-semibold text-gray-800 mb-4">การจัดการบัญชี</h3>
          <div class="space-y-3">
            <button class="btn btn-secondary w-full justify-between">
              <span class="flex items-center">
                <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z"/>
                </svg>
                เปลี่ยนรหัส PIN
              </span>
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
              </svg>
            </button>

            <button @click="handleLogout" class="btn bg-red-500 text-white hover:bg-red-600 w-full justify-between">
              <span class="flex items-center">
                <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
    </div>
  </AdminLayout>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useAlert } from '@/composables/useAlert'
import AdminLayout from '@/layouts/AdminLayout.vue'

const router = useRouter()
const authStore = useAuthStore()
const alert = useAlert()

const handleLogout = async () => {
  const result = await alert.showConfirm(
    'คุณจะต้อง Login ใหม่อีกครั้ง',
    'ต้องการออกจากระบบ?'
  )

  if (result.isConfirmed) {
    await authStore.logout()
    router.push({ name: 'login' })
  }
}
</script>
