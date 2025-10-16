<template>
  <AdminLayout>
    <div class="p-6">
      <!-- Header -->
      <div class="mb-6 flex items-center justify-between">
        <div>
          <button @click="router.back()" class="text-gray-600 hover:text-gray-800 mb-2 flex items-center">
            <svg class="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
            </svg>
            กลับ
          </button>
          <h1 class="text-2xl font-bold text-gray-800">รายละเอียดออเดอร์ #{{ order?.order_number }}</h1>
          <p class="text-gray-600">{{ formatDate(order?.created_at) }}</p>
        </div>
        <div v-if="order">
          <span :class="getStatusClass(order.status)">
            {{ getStatusText(order.status) }}
          </span>
        </div>
      </div>

      <div v-if="loading" class="flex items-center justify-center py-12">
        <svg class="animate-spin h-12 w-12 text-blue-600" fill="none" viewBox="0 0 24 24">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
      </div>

      <div v-else-if="!order" class="card text-center py-12">
        <p class="text-gray-500">ไม่พบข้อมูลออเดอร์</p>
      </div>

      <div v-else class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <!-- Left Column -->
        <div class="lg:col-span-2 space-y-6">
          <!-- Order Items -->
          <div class="card">
            <h2 class="text-lg font-semibold text-gray-800 mb-4">รายการสินค้า</h2>
            <div class="space-y-3">
              <div v-for="item in order.items" :key="item.id" class="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                <div class="w-16 h-16 bg-gray-200 rounded-lg flex-shrink-0"></div>
                <div class="flex-1 min-w-0">
                  <h3 class="font-medium text-gray-800 truncate">{{ item.product_name }}</h3>
                  <p class="text-sm text-gray-600">SKU: {{ item.product_sku }}</p>
                  <p class="text-sm text-gray-600">฿{{ formatNumber(item.unit_price) }} x {{ item.qty }} {{ item.unit }}</p>
                </div>
                <div class="text-right">
                  <p class="font-semibold text-gray-800">฿{{ formatNumber(item.unit_price * item.qty) }}</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Order Timeline -->
          <div class="card">
            <h2 class="text-lg font-semibold text-gray-800 mb-4">ประวัติการดำเนินการ</h2>
            <div class="space-y-4">
              <div class="flex items-start gap-3">
                <div class="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg class="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                  </svg>
                </div>
                <div class="flex-1">
                  <p class="font-medium text-gray-800">สร้างออเดอร์</p>
                  <p class="text-sm text-gray-600">{{ formatDate(order.created_at) }}</p>
                  <p class="text-xs text-gray-500">โดย {{ order.created_by_name }}</p>
                </div>
              </div>
              <div v-if="order.updated_at !== order.created_at" class="flex items-start gap-3">
                <div class="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg class="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>
                  </svg>
                </div>
                <div class="flex-1">
                  <p class="font-medium text-gray-800">อัปเดตล่าสุด</p>
                  <p class="text-sm text-gray-600">{{ formatDate(order.updated_at) }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Right Column -->
        <div class="space-y-6">
          <!-- Order Summary -->
          <div class="card">
            <h2 class="text-lg font-semibold text-gray-800 mb-4">สรุปออเดอร์</h2>
            <div class="space-y-3">
              <div class="flex justify-between text-gray-600">
                <span>ยอดรวมสินค้า</span>
                <span>฿{{ formatNumber(order.subtotal) }}</span>
              </div>
              <div class="flex justify-between text-gray-600">
                <span>ส่วนลด</span>
                <span class="text-red-600">-฿{{ formatNumber(order.discount || 0) }}</span>
              </div>
              <div class="flex justify-between text-gray-600">
                <span>ภาษี ({{ order.tax_rate }}%)</span>
                <span>฿{{ formatNumber(order.tax_amount || 0) }}</span>
              </div>
              <div class="border-t pt-3 flex justify-between text-lg font-bold text-gray-800">
                <span>ยอดรวมทั้งสิ้น</span>
                <span class="text-blue-600">฿{{ formatNumber(order.total_amount) }}</span>
              </div>
            </div>
          </div>

          <!-- Customer Info -->
          <div class="card">
            <h2 class="text-lg font-semibold text-gray-800 mb-4">ข้อมูลลูกค้า</h2>
            <div class="space-y-3">
              <div>
                <p class="text-sm text-gray-600">ชื่อลูกค้า</p>
                <p class="font-medium text-gray-800">{{ order.customer_name || '-' }}</p>
              </div>
              <div>
                <p class="text-sm text-gray-600">เบอร์โทรศัพท์</p>
                <p class="font-medium text-gray-800">{{ order.customer_phone || '-' }}</p>
              </div>
            </div>
          </div>

          <!-- Payment Info -->
          <div class="card">
            <h2 class="text-lg font-semibold text-gray-800 mb-4">การชำระเงิน</h2>
            <div class="space-y-3">
              <div>
                <p class="text-sm text-gray-600">วิธีการชำระเงิน</p>
                <p class="font-medium text-gray-800">{{ getPaymentMethodText(order.payment_method) }}</p>
              </div>
              <div>
                <p class="text-sm text-gray-600">สถานะการชำระ</p>
                <span class="inline-block px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">
                  {{ order.payment_status === 'paid' ? 'ชำระแล้ว' : 'ยังไม่ชำระ' }}
                </span>
              </div>
            </div>
          </div>

          <!-- Actions -->
          <div class="card">
            <h2 class="text-lg font-semibold text-gray-800 mb-4">จัดการออเดอร์</h2>
            <div class="space-y-2">
              <button v-if="order.status === 'pending'" @click="updateStatus('paid')" class="btn bg-green-600 text-white hover:bg-green-700 w-full">
                <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
                ยืนยันการชำระเงิน
              </button>
              <button v-if="order.status === 'paid'" @click="updateStatus('completed')" class="btn btn-primary w-full">
                <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                </svg>
                ยืนยันเสร็จสิ้น
              </button>
              <button v-if="order.status !== 'cancelled' && order.status !== 'completed'" @click="cancelOrder" class="btn bg-red-600 text-white hover:bg-red-700 w-full">
                <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                </svg>
                ยกเลิกออเดอร์
              </button>
              <button @click="printOrder" class="btn btn-secondary w-full">
                <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"/>
                </svg>
                พิมพ์ใบเสร็จ (58mm)
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </AdminLayout>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useToast } from 'vue-toastification'
import { useAlert } from '@/composables/useAlert'
import AdminLayout from '@/layouts/AdminLayout.vue'
import api from '@/services/api'

const route = useRoute()
const router = useRouter()
const toast = useToast()
const { confirmDialog, successAlert } = useAlert()

const loading = ref(false)
const order = ref(null)

const formatNumber = (num) => {
  return new Intl.NumberFormat('th-TH', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(num)
}

const formatDate = (date) => {
  if (!date) return '-'
  return new Date(date).toLocaleDateString('th-TH', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

const getStatusClass = (status) => {
  const classes = {
    pending: 'px-4 py-2 rounded-full text-sm font-medium bg-orange-100 text-orange-700',
    paid: 'px-4 py-2 rounded-full text-sm font-medium bg-blue-100 text-blue-700',
    completed: 'px-4 py-2 rounded-full text-sm font-medium bg-green-100 text-green-700',
    cancelled: 'px-4 py-2 rounded-full text-sm font-medium bg-red-100 text-red-700'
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

const getPaymentMethodText = (method) => {
  const methods = {
    cash: 'เงินสด',
    credit_card: 'บัตรเครดิต',
    debit_card: 'บัตรเดบิต',
    bank_transfer: 'โอนเงิน',
    qr_code: 'QR Code'
  }
  return methods[method] || method
}

const loadOrder = async () => {
  try {
    loading.value = true
    const response = await api.get(`/orders/${route.params.id}`)
    if (response.data.success) {
      order.value = response.data.data
    }
  } catch (error) {
    console.error('Load order error:', error)
    toast.error('เกิดข้อผิดพลาดในการโหลดข้อมูล')
  } finally {
    loading.value = false
  }
}

const updateStatus = async (status) => {
  const result = await confirmDialog(
    'ยืนยันการเปลี่ยนสถานะ?',
    `เปลี่ยนสถานะเป็น "${getStatusText(status)}"`,
    'question'
  )

  if (result.isConfirmed) {
    try {
      const response = await api.patch(`/orders/${route.params.id}/status`, { status })
      if (response.data.success) {
        await successAlert('สำเร็จ!', 'เปลี่ยนสถานะเรียบร้อยแล้ว')
        loadOrder()
      }
    } catch (error) {
      console.error('Update status error:', error)
      toast.error('เกิดข้อผิดพลาดในการเปลี่ยนสถานะ')
    }
  }
}

const cancelOrder = async () => {
  const result = await confirmDialog(
    'ยืนยันการยกเลิกออเดอร์?',
    'การยกเลิกไม่สามารถย้อนกลับได้',
    'warning'
  )

  if (result.isConfirmed) {
    try {
      const response = await api.patch(`/orders/${route.params.id}/status`, { status: 'cancelled' })
      if (response.data.success) {
        await successAlert('สำเร็จ!', 'ยกเลิกออเดอร์เรียบร้อยแล้ว')
        loadOrder()
      }
    } catch (error) {
      console.error('Cancel order error:', error)
      toast.error('เกิดข้อผิดพลาดในการยกเลิกออเดอร์')
    }
  }
}

const printOrder = async () => {
  const result = await confirmDialog(
    'ต้องการพิมพ์ใบเสร็จหรือไม่?',
    'จะพิมพ์ใบเสร็จขนาด 58mm'
  )

  if (result.isConfirmed) {
    const printWindow = window.open('', '_blank', 'width=300,height=600')
    
    const scriptTag = '<' + 'script>'
    const scriptEndTag = '<' + '/script>'
    
    const receiptHtml = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <title>ใบเสร็จ #${order.value.order_number}</title>
        <style>
          @page { size: 58mm auto; margin: 0; }
          * { margin: 0; padding: 0; box-sizing: border-box; }
          body {
            font-family: 'Courier New', monospace;
            font-size: 12px;
            width: 58mm;
            padding: 5mm;
            background: white;
          }
          .header {
            text-align: center;
            margin-bottom: 10px;
            border-bottom: 1px dashed #000;
            padding-bottom: 10px;
          }
          .shop-name { font-size: 16px; font-weight: bold; margin-bottom: 5px; }
          .order-info { margin: 10px 0; font-size: 11px; }
          .items {
            margin: 10px 0;
            border-top: 1px dashed #000;
            border-bottom: 1px dashed #000;
            padding: 10px 0;
          }
          .item { margin: 5px 0; }
          .item-name { font-weight: bold; }
          .item-detail {
            display: flex;
            justify-content: space-between;
            font-size: 11px;
          }
          .totals { margin: 10px 0; }
          .total-row {
            display: flex;
            justify-content: space-between;
            margin: 3px 0;
          }
          .grand-total {
            font-size: 14px;
            font-weight: bold;
            border-top: 1px dashed #000;
            padding-top: 5px;
            margin-top: 5px;
          }
          .footer {
            text-align: center;
            margin-top: 15px;
            font-size: 11px;
            border-top: 1px dashed #000;
            padding-top: 10px;
          }
          @media print { body { padding: 2mm; } }
        </style>
      </head>
      <body>
        <div class="header">
          <div class="shop-name">SHORT POS</div>
          <div>ใบเสร็จรับเงิน</div>
        </div>
        
        <div class="order-info">
          <div>เลขที่: ${order.value.order_number}</div>
          <div>วันที่: ${new Date(order.value.created_at).toLocaleString('th-TH')}</div>
          ${order.value.customer_name ? `<div>ลูกค้า: ${order.value.customer_name}</div>` : ''}
          ${order.value.customer_phone ? `<div>เบอร์: ${order.value.customer_phone}</div>` : ''}
        </div>
        
        <div class="items">
          ${order.value.items.map(item => `
            <div class="item">
              <div class="item-name">${item.product_name}</div>
              <div class="item-detail">
                <span>${item.qty} x ${parseFloat(item.unit_price).toFixed(2)}</span>
                <span>${(item.qty * parseFloat(item.unit_price)).toFixed(2)}</span>
              </div>
            </div>
          `).join('')}
        </div>
        
        <div class="totals">
          <div class="total-row">
            <span>รวมเงิน:</span>
            <span>${parseFloat(order.value.total_amount).toFixed(2)}</span>
          </div>
          <div class="total-row grand-total">
            <span>ยอดชำระ:</span>
            <span>${parseFloat(order.value.total_amount).toFixed(2)} บาท</span>
          </div>
        </div>
        
        <div class="footer">
          <div>ขอบคุณที่ใช้บริการ</div>
          <div>โปรดตรวจสอบสินค้าก่อนออกจากร้าน</div>
        </div>
        
        ${scriptTag}
          window.onload = function() {
            window.print();
            setTimeout(function() { window.close(); }, 100);
          }
        ${scriptEndTag}
      </body>
      </html>
    `
    
    printWindow.document.write(receiptHtml)
    printWindow.document.close()
  }
}

onMounted(() => {
  loadOrder()
})
</script>
