<template>
  <SalesLayout>
    <div class="p-4 bg-gradient-to-b from-gray-50 to-white min-h-screen">
      <!-- Cart Header -->
      <div class="mb-4 flex items-center justify-between">
        <h1 class="text-2xl font-bold text-gray-800">ตะกร้าสินค้า</h1>
        <button @click="clearCart" v-if="!cartStore.isEmpty" class="text-white text-sm bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg transition-colors">
          ล้างทั้งหมด
        </button>
      </div>
      <div v-if="cartStore.isEmpty" class="text-center py-12">
        <svg class="w-24 h-24 mx-auto text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/>
        </svg>
        <p class="text-gray-500">ตะกร้าว่างเปล่า</p>
        <button @click="router.push({ name: 'products' })" class="btn btn-primary mt-4">เลือกสินค้า</button>
      </div>

      <div v-else>
        <div class="space-y-3 mb-4">
          <div v-for="item in cartStore.items" :key="item.id" class="card flex gap-3">
            <div class="w-20 h-20 bg-gray-100 rounded-lg flex-shrink-0"></div>
            <div class="flex-1 min-w-0">
              <h3 class="font-medium text-sm mb-1 truncate">{{ item.name }}</h3>
              <p class="text-primary-600 font-bold">฿{{ item.price }}</p>
            </div>
            <div class="flex flex-col items-end justify-between">
              <button @click="cartStore.removeFromCart(item.id)" class="text-red-500 p-1">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                </svg>
              </button>
              <div class="flex items-center gap-2">
                <button @click="cartStore.decreaseQuantity(item.id)" class="w-7 h-7 bg-gray-200 rounded flex items-center justify-center">-</button>
                <span class="w-8 text-center font-medium">{{ item.qty }}</span>
                <button @click="cartStore.increaseQuantity(item.id)" class="w-7 h-7 bg-primary-600 text-white rounded flex items-center justify-center">+</button>
              </div>
            </div>
          </div>
        </div>

        <div class="card bg-gradient-to-br from-white to-gray-50 border-2 border-primary-200">
          <div class="flex justify-between mb-2 text-gray-700">
            <span>จำนวน</span>
            <span class="font-semibold">{{ cartStore.totalItems }} รายการ</span>
          </div>
          <div class="flex justify-between text-lg font-bold border-t pt-3 mt-2">
            <span>รวมทั้งหมด</span>
            <span class="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-primary-700">฿{{ formatNumber(cartStore.totalAmount) }}</span>
          </div>
        </div>

        <button 
          @click="checkout" 
          class="btn btn-lg w-full mt-4 bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white shadow-lg hover:shadow-xl transition-all transform hover:scale-105 active:scale-95" 
          :disabled="loading"
        >
          <span v-if="!loading" class="flex items-center justify-center">
            <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
            </svg>
            สั่งซื้อ
          </span>
          <span v-else class="flex items-center justify-center">
            <svg class="animate-spin h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            กำลังสร้างคำสั่งซื้อ...
          </span>
        </button>
      </div>
    </div>
  </SalesLayout>
</template>

<script setup>
import SalesLayout from '@/layouts/SalesLayout.vue'
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useToast } from 'vue-toastification'
import { useAlert } from '@/composables/useAlert'
import { useCartStore } from '@/stores/cart'
import api from '@/services/api'
import socketService from '@/services/socket'

const router = useRouter()
const toast = useToast()
const alert = useAlert()
const cartStore = useCartStore()
const loading = ref(false)

const formatNumber = (num) => new Intl.NumberFormat('th-TH').format(num)

const clearCart = async () => {
  const result = await alert.showConfirm('ต้องการล้างตะกร้าทั้งหมดใช่หรือไม่?', 'ยืนยันการล้างตะกร้า')
  if (result.isConfirmed) {
    cartStore.clearCart()
    toast.success('ล้างตะกร้าสำเร็จ')
  }
}

const checkout = async () => {
  const result = await alert.showConfirm(
    `ยอดรวม ฿${formatNumber(cartStore.totalPrice)} (${cartStore.totalItems} รายการ)`,
    'ยืนยันการสั่งซื้อ?'
  )
  
  if (!result.isConfirmed) return

  loading.value = true
  alert.showLoading('กำลังสร้างคำสั่งซื้อ...')
  
  try {
    const response = await api.post('/orders', {
      items: cartStore.getOrderItems()
    })
    
    if (response.data.success) {
      socketService.emitNewOrder(response.data.data)
      cartStore.clearCart()
      alert.closeLoading()
      await alert.showSuccess('สั่งซื้อสำเร็จ!')
      router.push({ name: 'home' })
    }
  } catch (error) {
    console.error('Checkout error:', error)
    alert.closeLoading()
    await alert.showError(error.response?.data?.message || 'เกิดข้อผิดพลาดในการสั่งซื้อ')
  } finally {
    loading.value = false
  }
}
</script>
