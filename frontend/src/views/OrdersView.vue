<template>
  <SalesLayout>
    <div class="bg-gray-50 min-h-screen">
      <!-- Page Header -->
      <div class="bg-white px-4 py-4 border-b">
        <h1 class="text-xl font-bold text-gray-800">ประวัติคำสั่งซื้อ</h1>
      </div>

    <!-- Filter Tabs -->
    <div class="bg-white shadow sticky top-14 z-5">
      <div class="flex overflow-x-auto">
        <button
          v-for="status in statusTabs"
          :key="status.value"
          @click="selectedStatus = status.value"
          :class="[
            'flex-shrink-0 px-6 py-3 font-medium transition-colors border-b-2',
            selectedStatus === status.value
              ? 'text-primary-600 border-primary-600'
              : 'text-gray-500 border-transparent'
          ]"
        >
          {{ status.label }}
          <span v-if="status.count > 0" class="ml-2 px-2 py-0.5 text-xs rounded-full bg-primary-100 text-primary-700">
            {{ status.count }}
          </span>
        </button>
      </div>
    </div>

    <!-- Loading -->
    <div v-if="loading" class="p-8 text-center">
      <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
      <p class="mt-4 text-gray-500">กำลังโหลด...</p>
    </div>

    <!-- Orders List -->
    <div v-else-if="filteredOrders.length > 0" class="p-4 space-y-3">
      <div
        v-for="order in filteredOrders"
        :key="order.id"
        @click="viewOrderDetail(order)"
        class="card hover:shadow-md transition-shadow cursor-pointer"
      >
        <div class="flex items-start justify-between mb-2">
          <div>
            <p class="font-semibold text-gray-800">#{{ order.order_no }}</p>
            <p class="text-xs text-gray-500">{{ formatDate(order.created_at) }}</p>
          </div>
          <span :class="getStatusClass(order.status)" class="px-3 py-1 text-xs font-medium rounded-full">
            {{ getStatusLabel(order.status) }}
          </span>
        </div>

        <div class="flex items-center justify-between mt-3 pt-3 border-t">
          <div class="text-sm text-gray-600">
            <svg class="w-4 h-4 inline mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/>
            </svg>
            {{ order.item_count || order.items?.length || 0 }} รายการ
          </div>
          <div class="text-right">
            <p class="text-xs text-gray-500">ยอดรวม</p>
            <p class="text-lg font-bold text-primary-600">฿{{ formatNumber(order.total_amount) }}</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Empty State -->
    <div v-else class="p-8 text-center">
      <svg class="w-20 h-20 mx-auto text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
      </svg>
      <p class="mt-4 text-gray-500">ไม่พบคำสั่งซื้อ</p>
    </div>
    </div>
  </SalesLayout>
</template>

<script setup>
import SalesLayout from '@/layouts/SalesLayout.vue'
import { ref, computed, onMounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useToast } from 'vue-toastification'
import api from '@/services/api'

const router = useRouter()
const toast = useToast()

const orders = ref([])
const loading = ref(false)
const selectedStatus = ref('')

const statusTabs = computed(() => [
  { value: '', label: 'ทั้งหมด', count: orders.value.length },
  { value: 'created', label: 'ใหม่', count: orders.value.filter(o => o.status === 'created').length },
  { value: 'accepted', label: 'รับแล้ว', count: orders.value.filter(o => o.status === 'accepted').length },
  { value: 'completed', label: 'สำเร็จ', count: orders.value.filter(o => o.status === 'completed').length },
  { value: 'cancelled', label: 'ยกเลิก', count: orders.value.filter(o => o.status === 'cancelled').length }
])

const filteredOrders = computed(() => {
  if (!selectedStatus.value) return orders.value
  return orders.value.filter(order => order.status === selectedStatus.value)
})

const formatNumber = (num) => {
  return new Intl.NumberFormat('th-TH', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(num)
}

const formatDate = (dateStr) => {
  const date = new Date(dateStr)
  return date.toLocaleDateString('th-TH', { 
    year: 'numeric', 
    month: 'short', 
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

const getStatusLabel = (status) => {
  const labels = {
    created: 'สร้างใหม่',
    accepted: 'รับออเดอร์',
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

const loadOrders = async () => {
  loading.value = true
  try {
    const response = await api.get('/orders')
    if (response.data.success) {
      orders.value = response.data.data.orders || []
    }
  } catch (error) {
    console.error('Failed to load orders:', error)
    toast.error('ไม่สามารถโหลดข้อมูลได้')
  } finally {
    loading.value = false
  }
}

const viewOrderDetail = (order) => {
  // TODO: Navigate to order detail page
  toast.info(`ดูรายละเอียด #${order.order_no}`)
}

onMounted(() => {
  loadOrders()
})
</script>

