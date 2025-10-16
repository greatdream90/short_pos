<template>
  <SalesLayout>
    <!-- Quick Stats -->
    <div class="px-4 py-6 bg-gradient-to-b from-green-50 to-white">
      <div class="grid grid-cols-2 gap-4">
        <div class="card bg-gradient-to-br from-green-500 to-green-600 text-white shadow-lg transform hover:scale-105 transition-transform">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm opacity-90">ยอดขายวันนี้</p>
              <p class="text-2xl font-bold mt-1">฿{{ formatNumber(stats.todaySales) }}</p>
              <p class="text-xs opacity-75 mt-1">{{ stats.todayOrders }} รายการ</p>
            </div>
            <div class="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
            </div>
          </div>
        </div>
        <div class="card bg-gradient-to-br from-emerald-500 to-emerald-600 text-white shadow-lg transform hover:scale-105 transition-transform">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm opacity-90">ออเดอร์สำเร็จ</p>
              <p class="text-2xl font-bold mt-1">{{ stats.completedOrders }}</p>
              <p class="text-xs opacity-75 mt-1">จากทั้งหมด {{ stats.totalOrders }}</p>
            </div>
            <div class="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Quick Actions -->
    <div class="px-4 py-6">
      <h2 class="text-lg font-semibold text-gray-800 mb-4">เมนูหลัก</h2>
      <div class="grid grid-cols-2 gap-4">
        <button
          @click="router.push({ name: 'products' })"
          class="card hover:shadow-lg transition-all active:scale-95 p-6 border-2 border-transparent hover:border-green-300 bg-gradient-to-br from-white to-green-50"
        >
          <div class="w-14 h-14 mx-auto mb-3 bg-gradient-to-br from-green-100 to-green-200 rounded-2xl flex items-center justify-center shadow-sm">
            <svg class="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/>
            </svg>
          </div>
          <p class="text-center font-semibold text-gray-800 mb-1">สร้างคำสั่งซื้อ</p>
          <p class="text-center text-xs text-green-600">เลือกสินค้าและขาย</p>
        </button>

        <button
          @click="router.push({ name: 'orders' })"
          class="card hover:shadow-lg transition-all active:scale-95 p-6 border-2 border-transparent hover:border-emerald-300 bg-gradient-to-br from-white to-emerald-50"
        >
          <div class="w-14 h-14 mx-auto mb-3 bg-gradient-to-br from-emerald-100 to-emerald-200 rounded-2xl flex items-center justify-center shadow-sm">
            <svg class="w-8 h-8 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
            </svg>
          </div>
          <p class="text-center font-semibold text-gray-800 mb-1">ประวัติคำสั่งซื้อ</p>
          <p class="text-center text-xs text-emerald-600">ดูรายการขายทั้งหมด</p>
        </button>

        <button
          @click="router.push({ name: 'cart' })"
          class="card hover:shadow-lg transition-all active:scale-95 p-6 relative border-2 border-transparent hover:border-teal-300 bg-gradient-to-br from-white to-teal-50"
        >
          <div class="w-14 h-14 mx-auto mb-3 bg-gradient-to-br from-teal-100 to-teal-200 rounded-2xl flex items-center justify-center shadow-sm">
            <svg class="w-8 h-8 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/>
            </svg>
            <span v-if="cartStore.totalItems" class="absolute top-2 right-2 w-6 h-6 bg-gradient-to-br from-red-500 to-red-600 text-white text-xs rounded-full flex items-center justify-center font-bold shadow-lg">
              {{ cartStore.totalItems }}
            </span>
          </div>
          <p class="text-center font-semibold text-gray-800 mb-1">ตะกร้าสินค้า</p>
          <p class="text-center text-xs text-teal-600">สินค้าที่เลือกไว้</p>
        </button>

        <button
          @click="router.push({ name: 'profile' })"
          class="card hover:shadow-lg transition-all active:scale-95 p-6 border-2 border-transparent hover:border-gray-300 bg-gradient-to-br from-white to-gray-50"
        >
          <div class="w-14 h-14 mx-auto mb-3 bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl flex items-center justify-center shadow-sm">
            <svg class="w-8 h-8 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
            </svg>
          </div>
          <p class="text-center font-semibold text-gray-800 mb-1">ตั้งค่า</p>
          <p class="text-center text-xs text-gray-600">โปรไฟล์และการตั้งค่า</p>
        </button>
      </div>
    </div>
  </SalesLayout>
</template>

<script setup>
import SalesLayout from '@/layouts/SalesLayout.vue'
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useCartStore } from '@/stores/cart'
import api from '@/services/api'

const router = useRouter()
const authStore = useAuthStore()
const cartStore = useCartStore()

const stats = ref({
  todaySales: 0,
  todayOrders: 0,
  totalOrders: 0,
  completedOrders: 0
})

const formatNumber = (num) => {
  return new Intl.NumberFormat('th-TH', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(num)
}

const loadStats = async () => {
  try {
    const today = new Date().toISOString().split('T')[0]
    const response = await api.get(`/orders/stats?date_from=${today}&date_to=${today}`)
    if (response.data.success) {
      const data = response.data.data
      stats.value = {
        todaySales: data.total_sales || 0,
        todayOrders: data.total_orders || 0,
        totalOrders: data.total_orders || 0,
        completedOrders: data.completed_orders || 0
      }
    }
  } catch (error) {
    console.error('Failed to load stats:', error)
  }
}

onMounted(() => {
  cartStore.loadFromStorage()
  loadStats()
})
</script>
