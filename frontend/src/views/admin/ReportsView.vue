<template>
  <AdminLayout>
    <div class="p-6">
      <!-- Header -->
      <div class="mb-6 flex items-center justify-between">
        <h1 class="text-2xl font-bold text-gray-800">รายงานและสถิติ</h1>
        <div class="flex items-center gap-2">
          <button @click="exportPDF" class="btn btn-secondary">
            <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"/>
            </svg>
            Export PDF
          </button>
          <button @click="exportExcel" class="btn bg-green-600 text-white hover:bg-green-700">
            <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
            </svg>
            Export Excel
          </button>
        </div>
      </div>

      <!-- Date Range Filter -->
      <div class="card mb-6">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">ช่วงเวลา</label>
            <select v-model="filters.period" @change="handlePeriodChange" class="input">
              <option value="today">วันนี้</option>
              <option value="yesterday">เมื่อวาน</option>
              <option value="this_week">สัปดาห์นี้</option>
              <option value="last_week">สัปดาห์ที่แล้ว</option>
              <option value="this_month">เดือนนี้</option>
              <option value="last_month">เดือนที่แล้ว</option>
              <option value="custom">กำหนดเอง</option>
            </select>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">วันที่เริ่มต้น</label>
            <input 
              v-model="filters.dateFrom" 
              type="date" 
              :disabled="filters.period !== 'custom'"
              class="input"
            >
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">วันที่สิ้นสุด</label>
            <input 
              v-model="filters.dateTo" 
              type="date" 
              :disabled="filters.period !== 'custom'"
              class="input"
            >
          </div>
        </div>
      </div>

      <!-- Summary Stats -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <div class="card bg-gradient-to-br from-blue-500 to-blue-600 text-white">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-blue-100 text-sm">ยอดขายรวม</p>
              <p class="text-3xl font-bold mt-1">฿{{ formatNumber(stats.totalSales) }}</p>
              <p class="text-sm text-blue-100 mt-1">{{ stats.totalOrders }} รายการ</p>
            </div>
            <div class="bg-white/20 p-3 rounded-xl">
              <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
            </div>
          </div>
        </div>

        <div class="card bg-gradient-to-br from-green-500 to-green-600 text-white">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-green-100 text-sm">กำไรสุทธิ</p>
              <p class="text-3xl font-bold mt-1">฿{{ formatNumber(stats.profit) }}</p>
              <p class="text-sm text-green-100 mt-1">{{ stats.profitMargin }}% margin</p>
            </div>
            <div class="bg-white/20 p-3 rounded-xl">
              <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/>
              </svg>
            </div>
          </div>
        </div>

        <div class="card bg-gradient-to-br from-purple-500 to-purple-600 text-white">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-purple-100 text-sm">ค่าเฉลี่ยต่อบิล</p>
              <p class="text-3xl font-bold mt-1">฿{{ formatNumber(stats.avgOrderValue) }}</p>
              <p class="text-sm text-purple-100 mt-1">{{ stats.itemsPerOrder }} ชิ้น/บิล</p>
            </div>
            <div class="bg-white/20 p-3 rounded-xl">
              <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"/>
              </svg>
            </div>
          </div>
        </div>

        <div class="card bg-gradient-to-br from-orange-500 to-orange-600 text-white">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-orange-100 text-sm">สินค้าขายดี</p>
              <p class="text-3xl font-bold mt-1">{{ stats.topProducts }}</p>
              <p class="text-sm text-orange-100 mt-1">รายการ</p>
            </div>
            <div class="bg-white/20 p-3 rounded-xl">
              <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"/>
              </svg>
            </div>
          </div>
        </div>
      </div>

      <!-- Charts Row -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <!-- Sales Chart -->
        <div class="card">
          <h2 class="text-lg font-semibold text-gray-800 mb-4">ยอดขายรายวัน</h2>
          <div class="h-64 flex items-end justify-between gap-2">
            <div v-for="(day, index) in salesChart" :key="index" class="flex-1 flex flex-col items-center">
              <div class="w-full bg-blue-100 rounded-t-lg relative" :style="{ height: day.height }">
                <div class="absolute -top-6 left-0 right-0 text-center text-xs font-medium text-gray-700">
                  ฿{{ formatShort(day.amount) }}
                </div>
              </div>
              <p class="text-xs text-gray-600 mt-2">{{ day.label }}</p>
            </div>
          </div>
        </div>

        <!-- Top Products -->
        <div class="card">
          <h2 class="text-lg font-semibold text-gray-800 mb-4">สินค้าขายดี Top 5</h2>
          <div class="space-y-3">
            <div v-for="(product, index) in topProductsList" :key="product.id" class="flex items-center gap-3">
              <div :class="getRankColor(index)" class="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm">
                {{ index + 1 }}
              </div>
              <div class="flex-1 min-w-0">
                <p class="font-medium text-gray-800 truncate">{{ product.name }}</p>
                <p class="text-sm text-gray-500">{{ product.qty }} ชิ้น</p>
              </div>
              <div class="text-right">
                <p class="font-semibold text-gray-800">฿{{ formatNumber(product.revenue) }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Payment Methods & Categories -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <!-- Payment Methods -->
        <div class="card">
          <h2 class="text-lg font-semibold text-gray-800 mb-4">ช่องทางการชำระเงิน</h2>
          <div class="space-y-3">
            <div v-for="method in paymentMethods" :key="method.method" class="flex items-center justify-between">
              <div class="flex items-center gap-3 flex-1">
                <div :class="method.color" class="w-10 h-10 rounded-lg flex items-center justify-center">
                  <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                </div>
                <div class="flex-1">
                  <p class="font-medium text-gray-800">{{ method.label }}</p>
                  <div class="w-full bg-gray-200 rounded-full h-2 mt-1">
                    <div :class="method.color" class="h-2 rounded-full" :style="{ width: method.percentage + '%' }"></div>
                  </div>
                </div>
              </div>
              <div class="text-right ml-4">
                <p class="font-semibold text-gray-800">฿{{ formatNumber(method.amount) }}</p>
                <p class="text-sm text-gray-500">{{ method.percentage }}%</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Sales by Category -->
        <div class="card">
          <h2 class="text-lg font-semibold text-gray-800 mb-4">ยอดขายแยกตามหมวดหมู่</h2>
          <div class="space-y-3">
            <div v-for="category in salesByCategory" :key="category.id" class="flex items-center justify-between">
              <div class="flex items-center gap-3 flex-1">
                <div :class="category.color" class="w-10 h-10 rounded-lg flex items-center justify-center">
                  <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"/>
                  </svg>
                </div>
                <div class="flex-1">
                  <p class="font-medium text-gray-800">{{ category.name }}</p>
                  <div class="w-full bg-gray-200 rounded-full h-2 mt-1">
                    <div :class="category.color" class="h-2 rounded-full" :style="{ width: category.percentage + '%' }"></div>
                  </div>
                </div>
              </div>
              <div class="text-right ml-4">
                <p class="font-semibold text-gray-800">฿{{ formatNumber(category.revenue) }}</p>
                <p class="text-sm text-gray-500">{{ category.percentage }}%</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Recent Transactions -->
      <div class="card">
        <h2 class="text-lg font-semibold text-gray-800 mb-4">รายการขายล่าสุด</h2>
        <div class="overflow-x-auto">
          <table class="w-full">
            <thead>
              <tr class="border-b border-gray-200">
                <th class="text-left py-3 px-4 font-semibold text-gray-700">เลขที่</th>
                <th class="text-left py-3 px-4 font-semibold text-gray-700">วันที่-เวลา</th>
                <th class="text-left py-3 px-4 font-semibold text-gray-700">ลูกค้า</th>
                <th class="text-left py-3 px-4 font-semibold text-gray-700">รายการ</th>
                <th class="text-left py-3 px-4 font-semibold text-gray-700">ช่องทางชำระ</th>
                <th class="text-right py-3 px-4 font-semibold text-gray-700">ยอดรวม</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="order in recentOrders" :key="order.id" class="border-b border-gray-100 hover:bg-gray-50">
                <td class="py-3 px-4 text-gray-800 font-medium">#{{ order.order_number }}</td>
                <td class="py-3 px-4 text-gray-600 text-sm">{{ formatDateTime(order.created_at) }}</td>
                <td class="py-3 px-4 text-gray-600">{{ order.customer_name || 'ลูกค้าทั่วไป' }}</td>
                <td class="py-3 px-4 text-gray-600">{{ order.items_count }} รายการ</td>
                <td class="py-3 px-4">
                  <span class="px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700">
                    {{ getPaymentMethodLabel(order.payment_method) }}
                  </span>
                </td>
                <td class="py-3 px-4 text-right font-semibold text-gray-800">฿{{ formatNumber(order.total_amount) }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </AdminLayout>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useToast } from 'vue-toastification'
import AdminLayout from '@/layouts/AdminLayout.vue'
import api from '@/services/api'

const toast = useToast()

const loading = ref(false)
const stats = ref({
  totalSales: 0,
  totalOrders: 0,
  profit: 0,
  profitMargin: 0,
  avgOrderValue: 0,
  itemsPerOrder: 0,
  topProducts: 0
})

const filters = ref({
  period: 'this_month',
  dateFrom: '',
  dateTo: ''
})

const salesChart = ref([])
const topProductsList = ref([])
const paymentMethods = ref([])
const salesByCategory = ref([])
const recentOrders = ref([])

const formatNumber = (num) => {
  return new Intl.NumberFormat('th-TH', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(num)
}

const formatShort = (num) => {
  if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M'
  if (num >= 1000) return (num / 1000).toFixed(1) + 'K'
  return num.toFixed(0)
}

const formatDateTime = (date) => {
  return new Date(date).toLocaleDateString('th-TH', {
    day: '2-digit',
    month: 'short',
    year: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  })
}

const getPaymentMethodLabel = (method) => {
  const labels = {
    cash: 'เงินสด',
    credit_card: 'บัตรเครดิต',
    debit_card: 'บัตรเดบิต',
    bank_transfer: 'โอนเงิน',
    qr_code: 'QR Code'
  }
  return labels[method] || method
}

const getRankColor = (index) => {
  const colors = [
    'bg-gradient-to-br from-yellow-400 to-yellow-500',
    'bg-gradient-to-br from-gray-300 to-gray-400',
    'bg-gradient-to-br from-orange-400 to-orange-500',
    'bg-gradient-to-br from-blue-400 to-blue-500',
    'bg-gradient-to-br from-purple-400 to-purple-500'
  ]
  return colors[index] || 'bg-gray-400'
}

const handlePeriodChange = () => {
  if (filters.value.period !== 'custom') {
    const today = new Date()
    let from, to = new Date()

    switch (filters.value.period) {
      case 'today':
        from = new Date()
        break
      case 'yesterday':
        from = new Date(today.setDate(today.getDate() - 1))
        to = new Date(from)
        break
      case 'this_week':
        from = new Date(today.setDate(today.getDate() - today.getDay()))
        break
      case 'last_week':
        from = new Date(today.setDate(today.getDate() - today.getDay() - 7))
        to = new Date(today.setDate(today.getDate() + 6))
        break
      case 'this_month':
        from = new Date(today.getFullYear(), today.getMonth(), 1)
        break
      case 'last_month':
        from = new Date(today.getFullYear(), today.getMonth() - 1, 1)
        to = new Date(today.getFullYear(), today.getMonth(), 0)
        break
    }

    filters.value.dateFrom = from.toISOString().split('T')[0]
    filters.value.dateTo = to.toISOString().split('T')[0]
  }
  loadReports()
}

const loadReports = async () => {
  try {
    loading.value = true
    const params = new URLSearchParams({
      dateFrom: filters.value.dateFrom,
      dateTo: filters.value.dateTo
    })

    const response = await api.get(`/reports?${params.toString()}`)
    if (response.data.success) {
      const data = response.data.data
      stats.value = data.stats
      salesChart.value = data.salesChart
      topProductsList.value = data.topProducts
      paymentMethods.value = data.paymentMethods
      salesByCategory.value = data.salesByCategory
      recentOrders.value = data.recentOrders
    }
  } catch (error) {
    console.error('Load reports error:', error)
    toast.error('เกิดข้อผิดพลาดในการโหลดข้อมูล')
  } finally {
    loading.value = false
  }
}

const exportPDF = () => {
  toast.info('กำลังพัฒนาฟีเจอร์ Export PDF')
}

const exportExcel = () => {
  toast.info('กำลังพัฒนาฟีเจอร์ Export Excel')
}

onMounted(() => {
  handlePeriodChange()
})
</script>

