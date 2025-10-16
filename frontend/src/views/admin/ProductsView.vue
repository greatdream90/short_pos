<template>
  <AdminLayout>
    <div class="p-6">
      <!-- Header -->
      <div class="mb-6 flex items-center justify-between">
        <h1 class="text-2xl font-bold text-gray-800">จัดการสินค้า</h1>
        <button @click="router.push({ name: 'admin-product-create' })" class="btn btn-primary">
          <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/>
          </svg>
          เพิ่มสินค้าใหม่
        </button>
      </div>

      <!-- Stats -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <div class="card bg-gradient-to-br from-blue-500 to-blue-600 text-white">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-blue-100 text-sm">สินค้าทั้งหมด</p>
              <p class="text-3xl font-bold mt-1">{{ stats.total }}</p>
            </div>
            <div class="bg-white/20 p-3 rounded-xl">
              <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/>
              </svg>
            </div>
          </div>
        </div>

        <div class="card bg-gradient-to-br from-green-500 to-green-600 text-white">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-green-100 text-sm">สินค้าพร้อมขาย</p>
              <p class="text-3xl font-bold mt-1">{{ stats.active }}</p>
            </div>
            <div class="bg-white/20 p-3 rounded-xl">
              <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
            </div>
          </div>
        </div>

        <div class="card bg-gradient-to-br from-orange-500 to-orange-600 text-white">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-orange-100 text-sm">สินค้าใกล้หมด</p>
              <p class="text-3xl font-bold mt-1">{{ stats.lowStock }}</p>
            </div>
            <div class="bg-white/20 p-3 rounded-xl">
              <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>
              </svg>
            </div>
          </div>
        </div>

        <div class="card bg-gradient-to-br from-red-500 to-red-600 text-white">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-red-100 text-sm">สินค้าหมด</p>
              <p class="text-3xl font-bold mt-1">{{ stats.outOfStock }}</p>
            </div>
            <div class="bg-white/20 p-3 rounded-xl">
              <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
              </svg>
            </div>
          </div>
        </div>
      </div>

      <!-- Filters -->
      <div class="card mb-6">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">ค้นหา</label>
            <input 
              v-model="filters.search" 
              type="text" 
              placeholder="ชื่อสินค้า, SKU..." 
              class="input"
            >
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">หมวดหมู่</label>
            <select v-model="filters.category" class="input">
              <option value="">ทั้งหมด</option>
              <option v-for="cat in categories" :key="cat.id" :value="cat.id">{{ cat.name }}</option>
            </select>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">สถานะสินค้า</label>
            <select v-model="filters.status" class="input">
              <option value="">ทั้งหมด</option>
              <option value="active">พร้อมขาย</option>
              <option value="inactive">ไม่พร้อมขาย</option>
            </select>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">สต็อก</label>
            <select v-model="filters.stock" class="input">
              <option value="">ทั้งหมด</option>
              <option value="in-stock">มีสินค้า</option>
              <option value="low-stock">ใกล้หมด</option>
              <option value="out-of-stock">หมดสต็อก</option>
            </select>
          </div>
        </div>
      </div>

      <!-- Products Table -->
      <div class="card">
        <div v-if="loading" class="flex items-center justify-center py-12">
          <svg class="animate-spin h-12 w-12 text-blue-600" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
        </div>

        <div v-else-if="products.length === 0" class="text-center py-12">
          <svg class="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/>
          </svg>
          <p class="text-gray-500">ไม่พบข้อมูลสินค้า</p>
        </div>

        <div v-else class="overflow-x-auto">
          <table class="w-full">
            <thead>
              <tr class="border-b border-gray-200">
                <th class="text-left py-3 px-4 font-semibold text-gray-700">รูปภาพ</th>
                <th class="text-left py-3 px-4 font-semibold text-gray-700">SKU</th>
                <th class="text-left py-3 px-4 font-semibold text-gray-700">ชื่อสินค้า</th>
                <th class="text-left py-3 px-4 font-semibold text-gray-700">หมวดหมู่</th>
                <th class="text-left py-3 px-4 font-semibold text-gray-700">ราคา</th>
                <th class="text-left py-3 px-4 font-semibold text-gray-700">สต็อก</th>
                <th class="text-left py-3 px-4 font-semibold text-gray-700">สถานะ</th>
                <th class="text-left py-3 px-4 font-semibold text-gray-700">จัดการ</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="product in products" :key="product.id" class="border-b border-gray-100 hover:bg-gray-50">
                <td class="py-3 px-4">
                  <div class="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center overflow-hidden">
                    <img v-if="product.image_url" :src="product.image_url" :alt="product.name" class="w-full h-full object-cover">
                    <svg v-else class="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                    </svg>
                  </div>
                </td>
                <td class="py-3 px-4 text-gray-600">{{ product.sku }}</td>
                <td class="py-3 px-4">
                  <div class="font-medium text-gray-800">{{ product.name }}</div>
                  <div class="text-sm text-gray-500">{{ product.unit }}</div>
                </td>
                <td class="py-3 px-4 text-gray-600">{{ product.category_name || '-' }}</td>
                <td class="py-3 px-4 text-gray-800 font-medium">฿{{ formatNumber(product.price) }}</td>
                <td class="py-3 px-4">
                  <span :class="getStockClass(product.stock_qty, product.min_stock)">
                    {{ product.stock_qty }}
                  </span>
                </td>
                <td class="py-3 px-4">
                  <span :class="getStatusClass(product.status)">
                    {{ getStatusText(product.status) }}
                  </span>
                </td>
                <td class="py-3 px-4">
                  <div class="flex items-center gap-2">
                    <button @click="editProduct(product.id)" class="text-blue-600 hover:text-blue-800" title="แก้ไข">
                      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/>
                      </svg>
                    </button>
                    <button @click="toggleStatus(product)" :class="product.status === 'active' ? 'text-orange-600 hover:text-orange-800' : 'text-green-600 hover:text-green-800'" :title="product.status === 'active' ? 'ปิดการขาย' : 'เปิดการขาย'">
                      <svg v-if="product.status === 'active'" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 9v6m4-6v6m7-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                      </svg>
                      <svg v-else class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"/>
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                      </svg>
                    </button>
                    <button @click="deleteProduct(product)" class="text-red-600 hover:text-red-800" title="ลบ">
                      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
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
import { ref, computed, onMounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useToast } from 'vue-toastification'
import { useAlert } from '@/composables/useAlert'
import AdminLayout from '@/layouts/AdminLayout.vue'
import api from '@/services/api'

const router = useRouter()
const toast = useToast()
const { confirmDialog, successAlert } = useAlert()

const loading = ref(false)
const products = ref([])
const categories = ref([])
const filters = ref({
  search: '',
  category: '',
  status: '',
  stock: ''
})

const stats = computed(() => {
  const total = products.value.length
  const active = products.value.filter(p => p.status === 'active').length
  const lowStock = products.value.filter(p => p.stock_qty > 0 && p.stock_qty <= p.min_stock).length
  const outOfStock = products.value.filter(p => p.stock_qty === 0).length
  
  return { total, active, lowStock, outOfStock }
})

const formatNumber = (num) => {
  return new Intl.NumberFormat('th-TH', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(num)
}

const getStockClass = (stock, minStock) => {
  if (stock === 0) return 'text-red-600 font-medium'
  if (stock <= minStock) return 'text-orange-600 font-medium'
  return 'text-green-600 font-medium'
}

const getStatusClass = (status) => {
  return status === 'active' 
    ? 'px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700'
    : 'px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700'
}

const getStatusText = (status) => {
  return status === 'active' ? 'พร้อมขาย' : 'ไม่พร้อมขาย'
}

const loadProducts = async () => {
  try {
    loading.value = true
    const params = new URLSearchParams()
    if (filters.value.search) params.append('search', filters.value.search)
    if (filters.value.category) params.append('category', filters.value.category)
    if (filters.value.status) params.append('status', filters.value.status)
    if (filters.value.stock) params.append('stock', filters.value.stock)

    const response = await api.get(`/products?${params.toString()}`)
    if (response.data.success) {
      // Make sure products is always an array
      const data = response.data.data
      products.value = Array.isArray(data) ? data : (data.products || [])
    }
  } catch (error) {
    console.error('Load products error:', error)
    toast.error('เกิดข้อผิดพลาดในการโหลดข้อมูล')
    products.value = [] // Set empty array on error
  } finally {
    loading.value = false
  }
}

const loadCategories = async () => {
  try {
    const response = await api.get('/categories')
    if (response.data.success) {
      const data = response.data.data
      categories.value = Array.isArray(data) ? data : (data.categories || [])
    }
  } catch (error) {
    console.error('Load categories error:', error)
    categories.value = []
  }
}

const editProduct = (id) => {
  router.push({ name: 'admin-product-edit', params: { id } })
}

const toggleStatus = async (product) => {
  const newStatus = product.status === 'active' ? 'inactive' : 'active'
  const action = newStatus === 'active' ? 'เปิดการขาย' : 'ปิดการขาย'
  
  const result = await confirmDialog(
    `ยืนยัน${action}?`,
    `${action}สินค้า "${product.name}"`,
    'question'
  )

  if (result.isConfirmed) {
    try {
      const response = await api.patch(`/products/${product.id}/status`, { status: newStatus })
      if (response.data.success) {
        await successAlert('สำเร็จ!', `${action}เรียบร้อยแล้ว`)
        loadProducts()
      }
    } catch (error) {
      console.error('Toggle status error:', error)
      toast.error('เกิดข้อผิดพลาด')
    }
  }
}

const deleteProduct = async (product) => {
  const result = await confirmDialog(
    'ยืนยันการลบ?',
    `ลบสินค้า "${product.name}" ออกจากระบบ`,
    'warning'
  )

  if (result.isConfirmed) {
    try {
      const response = await api.delete(`/products/${product.id}`)
      if (response.data.success) {
        await successAlert('สำเร็จ!', 'ลบสินค้าเรียบร้อยแล้ว')
        loadProducts()
      }
    } catch (error) {
      console.error('Delete product error:', error)
      toast.error('เกิดข้อผิดพลาดในการลบสินค้า')
    }
  }
}

watch(filters, () => {
  loadProducts()
}, { deep: true })

onMounted(() => {
  loadProducts()
  loadCategories()
})
</script>
