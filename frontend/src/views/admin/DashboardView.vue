<template>
  <AdminLayout>
    <div class="p-6">
      <div class="mb-6">
        <h1 class="text-2xl font-bold text-gray-800">Dashboard</h1>
        <p class="text-gray-600">ภาพรวมระบบ</p>
      </div>

      <!-- Stats Cards -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <!-- Total Sales -->
        <div class="card bg-gradient-to-br from-blue-500 to-blue-600 text-white">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm opacity-90">ยอดขายวันนี้</p>
              <p class="text-3xl font-bold mt-1">฿{{ formatNumber(stats.todaySales) }}</p>
              <p class="text-xs opacity-75 mt-1">{{ stats.todayOrders }} รายการ</p>
            </div>
            <div class="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
              <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
            </div>
          </div>
        </div>

        <!-- New Orders -->
        <div class="card bg-gradient-to-br from-orange-500 to-orange-600 text-white">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm opacity-90">ออเดอร์ใหม่</p>
              <p class="text-3xl font-bold mt-1">{{ stats.newOrders }}</p>
              <p class="text-xs opacity-75 mt-1">รอดำเนินการ</p>
            </div>
            <div class="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
              <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
              </svg>
            </div>
          </div>
        </div>

        <!-- Total Products -->
        <div class="card bg-gradient-to-br from-green-500 to-green-600 text-white">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm opacity-90">สินค้าทั้งหมด</p>
              <p class="text-3xl font-bold mt-1">{{ stats.totalProducts }}</p>
              <p class="text-xs opacity-75 mt-1">รายการ</p>
            </div>
            <div class="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
              <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/>
              </svg>
            </div>
          </div>
        </div>

        <!-- Total Users -->
        <div class="card bg-gradient-to-br from-purple-500 to-purple-600 text-white">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm opacity-90">ผู้ใช้งาน</p>
              <p class="text-3xl font-bold mt-1">{{ stats.totalUsers }}</p>
              <p class="text-xs opacity-75 mt-1">บัญชี</p>
            </div>
            <div class="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
              <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"/>
              </svg>
            </div>
          </div>
        </div>
      </div>

      <!-- Quick Actions -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <!-- Recent Orders -->
        <div class="card">
          <div class="flex items-center justify-between mb-4">
            <h2 class="text-lg font-semibold text-gray-800">ออเดอร์ล่าสุด</h2>
            <button @click="router.push({ name: 'admin-orders' })" class="text-blue-600 text-sm hover:underline">
              ดูทั้งหมด →
            </button>
          </div>
          <div v-if="loading" class="text-center py-8 text-gray-500">กำลังโหลด...</div>
          <div v-else-if="recentOrders.length === 0" class="text-center py-8 text-gray-500">ไม่มีออเดอร์</div>
          <div v-else class="space-y-3">
            <div
              v-for="order in recentOrders"
              :key="order.id"
              class="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer transition-colors"
              @click="viewOrder(order.id)"
            >
              <div>
                <p class="font-medium text-gray-800">#{{ order.order_no }}</p>
                <p class="text-xs text-gray-500">{{ formatDate(order.created_at) }}</p>
              </div>
              <div class="text-right">
                <p class="font-bold text-blue-600">฿{{ formatNumber(order.total_amount) }}</p>
                <span :class="getStatusClass(order.status)" class="text-xs px-2 py-1 rounded-full">
                  {{ getStatusLabel(order.status) }}
                </span>
              </div>
            </div>
          </div>
        </div>

        <!-- Low Stock Products -->
        <div class="card">
          <div class="flex items-center justify-between mb-4">
            <h2 class="text-lg font-semibold text-gray-800">สินค้าใกล้หมด</h2>
            <button @click="router.push({ name: 'admin-products' })" class="text-blue-600 text-sm hover:underline">
              ดูทั้งหมด →
            </button>
          </div>
          <div v-if="lowStockProducts.length === 0" class="text-center py-8 text-gray-500">สินค้าทุกรายการมีเพียงพอ</div>
          <div v-else class="space-y-3">
            <div
              v-for="product in lowStockProducts"
              :key="product.id"
              class="flex items-center justify-between p-3 bg-red-50 rounded-lg"
            >
              <div>
                <p class="font-medium text-gray-800">{{ product.name }}</p>
                <p class="text-xs text-gray-500">{{ product.sku }}</p>
              </div>
              <div class="text-right">
                <p class="text-red-600 font-bold">{{ product.stock }} {{ product.unit }}</p>
                <p class="text-xs text-gray-500">เหลือน้อย</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </AdminLayout>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import AdminLayout from '@/layouts/AdminLayout.vue'
import api from '@/services/api'

const router = useRouter()
const authStore = useAuthStore()

const loading = ref(false)
const stats = ref({
  todaySales: 0,
  todayOrders: 0,
  newOrders: 0,
  totalProducts: 0,
  totalUsers: 0
})
const recentOrders = ref([])
const lowStockProducts = ref([])

const formatNumber = (num) => {
  return new Intl.NumberFormat('th-TH', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(num)
}

const formatDate = (dateStr) => {
  const date = new Date(dateStr)
  return date.toLocaleDateString('th-TH', { 
    month: 'short', 
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

const getStatusLabel = (status) => {
  const labels = {
    created: 'สร้างใหม่',
    accepted: 'รับแล้ว',
    picking: 'กำลังเตรียม',
    packed: 'แพ็คแล้ว',
    completed: 'เสร็จสิ้น',
    cancelled: 'ยกเลิก'
  }
  return labels[status] || status
}

const getStatusClass = (status) => {
  const classes = {
    created: 'bg-blue-100 text-blue-700',
    accepted: 'bg-yellow-100 text-yellow-700',
    picking: 'bg-purple-100 text-purple-700',
    packed: 'bg-indigo-100 text-indigo-700',
    completed: 'bg-green-100 text-green-700',
    cancelled: 'bg-red-100 text-red-700'
  }
  return classes[status] || 'bg-gray-100 text-gray-700'
}

const loadDashboard = async () => {
  loading.value = true
  try {
    // Load stats
    const today = new Date().toISOString().split('T')[0]
    const [statsRes, ordersRes, productsRes] = await Promise.all([
      api.get(`/orders/stats?date_from=${today}&date_to=${today}`),
      api.get('/orders?limit=5'),
      api.get('/products?limit=5&sort=stock&order=asc')
    ])

    if (statsRes.data.success) {
      const data = statsRes.data.data
      stats.value = {
        todaySales: data.total_sales || 0,
        todayOrders: data.total_orders || 0,
        newOrders: data.completed_orders || 0,
        totalProducts: 0,
        totalUsers: 0
      }
    }

    if (ordersRes.data.success) {
      recentOrders.value = ordersRes.data.data.orders || []
    }

    if (productsRes.data.success) {
      const products = productsRes.data.data.products || []
      lowStockProducts.value = products.filter(p => p.stock < 10)
      stats.value.totalProducts = productsRes.data.data.pagination?.total || 0
    }
  } catch (error) {
    console.error('Failed to load dashboard:', error)
  } finally {
    loading.value = false
  }
}

const viewOrder = (orderId) => {
  router.push({ name: 'admin-order-detail', params: { id: orderId } })
}

onMounted(() => {
  loadDashboard()
})
</script>
