<template>
  <AdminLayout>
    <div class="p-6">
      <div class="mb-6">
        <h1 class="text-2xl font-bold text-gray-800">จัดการออเดอร์</h1>
        <p class="text-gray-600">ดูและจัดการคำสั่งซื้อทั้งหมด</p>
      </div>

      <!-- Filters -->
      <div class="card mb-6">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label class="label">สถานะ</label>
            <select v-model="filters.status" class="input">
              <option value="">ทั้งหมด</option>
              <option value="pending">รอดำเนินการ</option>
              <option value="processing">กำลังดำเนินการ</option>
              <option value="completed">สำเร็จ</option>
              <option value="cancelled">ยกเลิก</option>
            </select>
          </div>
          <div>
            <label class="label">วันที่เริ่มต้น</label>
            <input v-model="filters.dateFrom" type="date" class="input" />
          </div>
          <div>
            <label class="label">วันที่สิ้นสุด</label>
            <input v-model="filters.dateTo" type="date" class="input" />
          </div>
          <div class="flex items-end">
            <button @click="loadOrders" class="btn btn-primary w-full">
              <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
              </svg>
              ค้นหา
            </button>
          </div>
        </div>
      </div>

      <!-- Stats Summary -->
      <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <div class="card bg-gradient-to-br from-blue-500 to-blue-600 text-white">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm opacity-90">ออเดอร์ทั้งหมด</p>
              <p class="text-3xl font-bold mt-1">{{ stats.total }}</p>
            </div>
            <div class="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
              </svg>
            </div>
          </div>
        </div>

        <div class="card bg-gradient-to-br from-orange-500 to-orange-600 text-white">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm opacity-90">รอดำเนินการ</p>
              <p class="text-3xl font-bold mt-1">{{ stats.pending }}</p>
            </div>
            <div class="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
            </div>
          </div>
        </div>

        <div class="card bg-gradient-to-br from-green-500 to-green-600 text-white">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm opacity-90">สำเร็จ</p>
              <p class="text-3xl font-bold mt-1">{{ stats.completed }}</p>
            </div>
            <div class="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
            </div>
          </div>
        </div>

        <div class="card bg-gradient-to-br from-purple-500 to-purple-600 text-white">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm opacity-90">ยอดขายรวม</p>
              <p class="text-2xl font-bold mt-1">฿{{ formatNumber(stats.totalSales) }}</p>
            </div>
            <div class="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
            </div>
          </div>
        </div>
      </div>

      <!-- Orders Table -->
      <div class="card">
        <div class="overflow-x-auto">
          <table class="w-full">
            <thead>
              <tr class="border-b border-gray-200">
                <th class="text-left py-3 px-4">เลขที่ออเดอร์</th>
                <th class="text-left py-3 px-4">วันที่</th>
                <th class="text-left py-3 px-4">ลูกค้า</th>
                <th class="text-left py-3 px-4">รายการ</th>
                <th class="text-right py-3 px-4">ยอดรวม</th>
                <th class="text-center py-3 px-4">สถานะ</th>
                <th class="text-center py-3 px-4">การจัดการ</th>
              </tr>
            </thead>
            <tbody>
              <tr v-if="loading" class="border-b border-gray-100">
                <td colspan="7" class="text-center py-8 text-gray-500">
                  <div class="flex items-center justify-center">
                    <svg class="animate-spin h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24">
                      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span class="ml-3">กำลังโหลด...</span>
                  </div>
                </td>
              </tr>
              <tr v-else-if="orders.length === 0" class="border-b border-gray-100">
                <td colspan="7" class="text-center py-8 text-gray-500">
                  <svg class="w-16 h-16 mx-auto text-gray-300 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
                  </svg>
                  <p>ไม่พบข้อมูลออเดอร์</p>
                </td>
              </tr>
              <tr v-else v-for="order in orders" :key="order.id" class="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                <td class="py-3 px-4">
                  <div class="font-medium text-blue-600">#{{ order.order_number }}</div>
                  <div class="text-xs text-gray-500">ID: {{ order.id }}</div>
                </td>
                <td class="py-3 px-4 text-gray-600 text-sm">{{ formatDate(order.created_at) }}</td>
                <td class="py-3 px-4">
                  <div class="font-medium text-gray-800">{{ order.customer_name || '-' }}</div>
                  <div class="text-sm text-gray-500">{{ order.customer_phone || '-' }}</div>
                </td>
                <td class="py-3 px-4 text-gray-600">{{ order.items_count || 0 }} รายการ</td>
                <td class="py-3 px-4 text-right font-semibold text-gray-800">฿{{ formatNumber(order.total_amount) }}</td>
                <td class="py-3 px-4 text-center">
                  <span :class="getStatusClass(order.status)">
                    {{ getStatusText(order.status) }}
                  </span>
                </td>
                <td class="py-3 px-4">
                  <div class="flex items-center justify-center gap-2">
                    <button @click="viewDetail(order.id)" class="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="ดูรายละเอียด">
                      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
                      </svg>
                    </button>
                    <button v-if="order.status === 'pending'" @click="updateStatus(order.id, 'paid')" class="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors" title="ยืนยันการชำระเงิน">
                      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                      </svg>
                    </button>
                    <button v-if="order.status === 'paid'" @click="updateStatus(order.id, 'completed')" class="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="ยืนยันเสร็จสิ้น">
                      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                      </svg>
                    </button>
                    <button v-if="order.status !== 'cancelled' && order.status !== 'completed'" @click="cancelOrder(order.id)" class="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="ยกเลิก">
                      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                      </svg>
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </AdminLayout>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useToast } from 'vue-toastification'
import { useAlert } from '@/composables/useAlert'
import AdminLayout from '@/layouts/AdminLayout.vue'
import api from '@/services/api'

const router = useRouter()
const toast = useToast()
const { confirmDialog, successAlert } = useAlert()

const loading = ref(false)
const orders = ref([])
const filters = ref({
  status: '',
  dateFrom: new Date().toISOString().split('T')[0],
  dateTo: new Date().toISOString().split('T')[0]
})

const stats = computed(() => {
  return {
    total: orders.value.length,
    pending: orders.value.filter(o => o.status === 'pending').length,
    completed: orders.value.filter(o => o.status === 'completed').length,
    totalSales: orders.value.reduce((sum, o) => sum + parseFloat(o.total_amount || 0), 0)
  }
})

const formatNumber = (num) => {
  return new Intl.NumberFormat('th-TH', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(num)
}

const formatDate = (date) => {
  return new Date(date).toLocaleDateString('th-TH', { 
    year: 'numeric', 
    month: 'short', 
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

const getStatusClass = (status) => {
  const classes = {
    pending: 'px-3 py-1 rounded-full text-xs font-medium bg-orange-100 text-orange-700',
    paid: 'px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700',
    completed: 'px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700',
    cancelled: 'px-3 py-1 rounded-full text-xs font-medium bg-red-100 text-red-700'
  }
  return classes[status] || classes.pending
}

const getStatusText = (status) => {
  const texts = {
    pending: 'รอดำเนินการ',
    paid: 'ชำระเงินแล้ว',
    completed: 'สำเร็จ',
    cancelled: 'ยกเลิก'
  }
  return texts[status] || status
}

const loadOrders = async () => {
  try {
    loading.value = true
    const params = {
      ...(filters.value.status && { status: filters.value.status }),
      ...(filters.value.dateFrom && { date_from: filters.value.dateFrom }),
      ...(filters.value.dateTo && { date_to: filters.value.dateTo })
    }
    
    const response = await api.get('/orders', { params })
    if (response.data.success) {
      // Make sure orders is always an array
      const data = response.data.data
      orders.value = Array.isArray(data) ? data : (data.orders || [])
    }
  } catch (error) {
    console.error('Load orders error:', error)
    toast.error('เกิดข้อผิดพลาดในการโหลดข้อมูล')
    orders.value = [] // Set empty array on error
  } finally {
    loading.value = false
  }
}

const viewDetail = (id) => {
  router.push({ name: 'admin-order-detail', params: { id } })
}

const updateStatus = async (id, status) => {
  const result = await confirmDialog(
    'ยืนยันการเปลี่ยนสถานะ?',
    `เปลี่ยนสถานะเป็น "${getStatusText(status)}"`,
    'question'
  )

  if (result.isConfirmed) {
    try {
      const response = await api.patch(`/orders/${id}/status`, { status })
      if (response.data.success) {
        await successAlert('สำเร็จ!', 'เปลี่ยนสถานะเรียบร้อยแล้ว')
        loadOrders()
      }
    } catch (error) {
      console.error('Update status error:', error)
      toast.error('เกิดข้อผิดพลาดในการเปลี่ยนสถานะ')
    }
  }
}

const cancelOrder = async (id) => {
  const result = await confirmDialog(
    'ยืนยันการยกเลิกออเดอร์?',
    'การยกเลิกไม่สามารถย้อนกลับได้',
    'warning'
  )

  if (result.isConfirmed) {
    try {
      const response = await api.patch(`/orders/${id}/status`, { status: 'cancelled' })
      if (response.data.success) {
        await successAlert('สำเร็จ!', 'ยกเลิกออเดอร์เรียบร้อยแล้ว')
        loadOrders()
      }
    } catch (error) {
      console.error('Cancel order error:', error)
      toast.error('เกิดข้อผิดพลาดในการยกเลิกออเดอร์')
    }
  }
}

onMounted(() => {
  loadOrders()
})
</script>
