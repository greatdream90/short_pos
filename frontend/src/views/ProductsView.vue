<template>
  <SalesLayout>
    <div class="p-4 bg-gradient-to-b from-gray-50 to-white min-h-screen">
      <!-- Search Bar -->
      <div class="mb-4">
        <input 
          v-model="search" 
          type="search" 
          placeholder="ค้นหาสินค้า..." 
          class="input w-full bg-white border-gray-300 text-gray-800 placeholder-gray-500" 
        />
      </div>
      <div v-if="loading" class="text-center py-12">กำลังโหลด...</div>
      <div v-else-if="products.length === 0" class="text-center py-12 text-gray-500">ไม่พบสินค้า</div>
      <div v-else class="grid grid-cols-2 gap-4">
        <div v-for="product in products" :key="product.id" class="card hover:shadow-lg transition-all border-2 border-transparent hover:border-primary-200">
          <div class="aspect-square bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg mb-3 overflow-hidden">
            <img v-if="product.primary_image" :src="product.primary_image" :alt="product.name" class="w-full h-full object-cover" />
            <div v-else class="w-full h-full flex items-center justify-center text-gray-400">
              <svg class="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/>
              </svg>
            </div>
          </div>
          <h3 class="font-medium text-sm mb-1 line-clamp-2">{{ product.name }}</h3>
          <p class="text-xs text-gray-500 mb-2">{{ product.sku }}</p>
          <p class="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-primary-700 font-bold mb-3">฿{{ product.price }}</p>
          <button 
            @click="addToCart(product)" 
            class="btn w-full py-2 text-sm bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white shadow-md hover:shadow-lg transition-all transform hover:scale-105 active:scale-95"
          >
            <svg class="w-4 h-4 inline mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/>
            </svg>
            ใส่ตะกร้า
          </button>
        </div>
      </div>
    </div>
  </SalesLayout>
</template>

<script setup>
import SalesLayout from '@/layouts/SalesLayout.vue'
import { ref, onMounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useToast } from 'vue-toastification'
import { useCartStore } from '@/stores/cart'
import api from '@/services/api'

const router = useRouter()
const toast = useToast()
const cartStore = useCartStore()

const products = ref([])
const loading = ref(false)
const search = ref('')
const lastError = ref(null)

const loadProducts = async () => {
  loading.value = true
  try {
    const response = await api.get(`/products?q=${search.value}&status=active`)
    products.value = response.data.data.products
    lastError.value = null // Reset error on success
  } catch (error) {
    console.error('Failed to load products:', error)
    // Only show toast if it's a different error or first time
    const errorMsg = 'ไม่สามารถโหลดสินค้าได้'
    if (lastError.value !== errorMsg) {
      toast.error(errorMsg)
      lastError.value = errorMsg
    }
  } finally {
    loading.value = false
  }
}

const addToCart = (product) => {
  cartStore.addToCart(product)
  toast.success(`เพิ่ม ${product.name} ลงตะกร้าแล้ว`, {
    timeout: 2000
  })
}

watch(search, () => {
  loadProducts()
}, { debounce: 300 })

onMounted(() => {
  loadProducts()
})
</script>
