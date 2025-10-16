<template>
  <AdminLayout>
    <div class="p-6 max-w-4xl mx-auto">
      <!-- Header -->
      <div class="mb-6">
        <button @click="router.back()" class="text-gray-600 hover:text-gray-800 mb-2 flex items-center">
          <svg class="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
          </svg>
          กลับ
        </button>
        <h1 class="text-2xl font-bold text-gray-800">{{ isEdit ? 'แก้ไขสินค้า' : 'เพิ่มสินค้าใหม่' }}</h1>
      </div>

      <form @submit.prevent="handleSubmit">
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <!-- Left Column - Image -->
          <div class="lg:col-span-1">
            <div class="card">
              <h2 class="text-lg font-semibold text-gray-800 mb-4">รูปภาพสินค้า</h2>
              
              <div class="mb-4">
                <div class="w-full aspect-square bg-gray-100 rounded-lg flex items-center justify-center overflow-hidden">
                  <img v-if="imagePreview" :src="imagePreview" alt="Preview" class="w-full h-full object-cover">
                  <svg v-else class="w-20 h-20 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                  </svg>
                </div>
              </div>

              <input 
                ref="fileInput"
                type="file" 
                accept="image/*" 
                @change="handleImageChange"
                class="hidden"
              >
              
              <div class="space-y-2">
                <button type="button" @click="$refs.fileInput.click()" class="btn btn-secondary w-full">
                  <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"/>
                  </svg>
                  อัปโหลดรูปภาพ
                </button>
                <button v-if="imagePreview" type="button" @click="clearImage" class="btn bg-red-600 text-white hover:bg-red-700 w-full">
                  <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
                  </svg>
                  ลบรูปภาพ
                </button>
              </div>

              <p class="text-sm text-gray-500 mt-3">รองรับไฟล์: JPG, PNG, GIF (สูงสุด 5MB)</p>
            </div>
          </div>

          <!-- Right Column - Form -->
          <div class="lg:col-span-2 space-y-6">
            <!-- Basic Info -->
            <div class="card">
              <h2 class="text-lg font-semibold text-gray-800 mb-4">ข้อมูลพื้นฐาน</h2>
              
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div class="md:col-span-2">
                  <label class="block text-sm font-medium text-gray-700 mb-2">ชื่อสินค้า <span class="text-red-500">*</span></label>
                  <input 
                    v-model="form.name" 
                    type="text" 
                    required 
                    placeholder="ระบุชื่อสินค้า"
                    class="input"
                  >
                </div>

                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">รหัสสินค้า (SKU) <span class="text-red-500">*</span></label>
                  <input 
                    v-model="form.sku" 
                    type="text" 
                    required 
                    placeholder="เช่น PRD-001"
                    class="input"
                  >
                </div>

                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">บาร์โค้ด</label>
                  <input 
                    v-model="form.barcode" 
                    type="text" 
                    placeholder="ระบุบาร์โค้ด (ถ้ามี)"
                    class="input"
                  >
                </div>

                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">หมวดหมู่ <span class="text-red-500">*</span></label>
                  <select v-model="form.category_id" required class="input">
                    <option value="">เลือกหมวดหมู่</option>
                    <option v-for="cat in categories" :key="cat.id" :value="cat.id">{{ cat.name }}</option>
                  </select>
                </div>

                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">หน่วยนับ <span class="text-red-500">*</span></label>
                  <input 
                    v-model="form.unit" 
                    type="text" 
                    required 
                    placeholder="เช่น ชิ้น, กล่อง, แพ็ค"
                    class="input"
                  >
                </div>

                <div class="md:col-span-2">
                  <label class="block text-sm font-medium text-gray-700 mb-2">รายละเอียดสินค้า</label>
                  <textarea 
                    v-model="form.description" 
                    rows="3" 
                    placeholder="ระบุรายละเอียดสินค้า"
                    class="input"
                  ></textarea>
                </div>
              </div>
            </div>

            <!-- Pricing -->
            <div class="card">
              <h2 class="text-lg font-semibold text-gray-800 mb-4">ราคาและต้นทุน</h2>
              
              <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">ราคาทุน</label>
                  <input 
                    v-model.number="form.cost_price" 
                    type="number" 
                    step="0.01" 
                    min="0"
                    placeholder="0.00"
                    class="input"
                  >
                </div>

                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">ราคาขาย <span class="text-red-500">*</span></label>
                  <input 
                    v-model.number="form.price" 
                    type="number" 
                    step="0.01" 
                    min="0"
                    required
                    placeholder="0.00"
                    class="input"
                  >
                </div>

                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">กำไร</label>
                  <input 
                    :value="profit" 
                    type="text" 
                    disabled
                    class="input bg-gray-50"
                  >
                </div>
              </div>
            </div>

            <!-- Stock -->
            <div class="card">
              <h2 class="text-lg font-semibold text-gray-800 mb-4">สต็อกสินค้า</h2>
              
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">จำนวนในสต็อก <span class="text-red-500">*</span></label>
                  <input 
                    v-model.number="form.stock_qty" 
                    type="number" 
                    min="0"
                    required
                    placeholder="0"
                    class="input"
                  >
                </div>

                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">สต็อกขั้นต่ำ</label>
                  <input 
                    v-model.number="form.min_stock" 
                    type="number" 
                    min="0"
                    placeholder="0"
                    class="input"
                  >
                  <p class="text-xs text-gray-500 mt-1">แจ้งเตือนเมื่อสต็อกต่ำกว่าจำนวนนี้</p>
                </div>
              </div>
            </div>

            <!-- Status -->
            <div class="card">
              <h2 class="text-lg font-semibold text-gray-800 mb-4">สถานะ</h2>
              
              <div class="flex items-center gap-4">
                <label class="flex items-center gap-2 cursor-pointer">
                  <input 
                    v-model="form.status" 
                    type="radio" 
                    value="active"
                    class="w-4 h-4 text-blue-600"
                  >
                  <span class="text-gray-700">พร้อมขาย</span>
                </label>
                <label class="flex items-center gap-2 cursor-pointer">
                  <input 
                    v-model="form.status" 
                    type="radio" 
                    value="inactive"
                    class="w-4 h-4 text-blue-600"
                  >
                  <span class="text-gray-700">ไม่พร้อมขาย</span>
                </label>
              </div>
            </div>

            <!-- Actions -->
            <div class="flex items-center gap-3">
              <button type="submit" :disabled="loading" class="btn btn-primary flex-1">
                <svg v-if="loading" class="animate-spin h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <svg v-else class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                </svg>
                {{ isEdit ? 'บันทึกการแก้ไข' : 'เพิ่มสินค้า' }}
              </button>
              <button type="button" @click="router.back()" class="btn btn-secondary">
                ยกเลิก
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  </AdminLayout>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useToast } from 'vue-toastification'
import { useAlert } from '@/composables/useAlert'
import AdminLayout from '@/layouts/AdminLayout.vue'
import api from '@/services/api'

const route = useRoute()
const router = useRouter()
const toast = useToast()
const { successAlert } = useAlert()

const loading = ref(false)
const categories = ref([])
const imagePreview = ref(null)
const imageFile = ref(null)
const fileInput = ref(null)

const isEdit = computed(() => !!route.params.id)

const form = ref({
  name: '',
  sku: '',
  barcode: '',
  category_id: '',
  unit: 'ชิ้น',
  description: '',
  cost_price: 0,
  price: 0,
  stock_qty: 0,
  min_stock: 5,
  status: 'active'
})

const profit = computed(() => {
  const p = form.value.price - (form.value.cost_price || 0)
  return new Intl.NumberFormat('th-TH', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(p)
})

const handleImageChange = (event) => {
  const file = event.target.files[0]
  if (!file) return

  // Validate file type
  if (!file.type.startsWith('image/')) {
    toast.error('กรุณาเลือกไฟล์รูปภาพ')
    return
  }

  // Validate file size (5MB)
  if (file.size > 5 * 1024 * 1024) {
    toast.error('ไฟล์รูปภาพต้องมีขนาดไม่เกิน 5MB')
    return
  }

  imageFile.value = file

  // Create preview
  const reader = new FileReader()
  reader.onload = (e) => {
    imagePreview.value = e.target.result
  }
  reader.readAsDataURL(file)
}

const clearImage = () => {
  imagePreview.value = null
  imageFile.value = null
  if (fileInput.value) {
    fileInput.value.value = ''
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

const loadProduct = async () => {
  try {
    loading.value = true
    const response = await api.get(`/products/${route.params.id}`)
    if (response.data.success) {
      const product = response.data.data
      form.value = {
        name: product.name,
        sku: product.sku,
        barcode: product.barcode || '',
        category_id: product.category_id,
        unit: product.unit,
        description: product.description || '',
        cost_price: product.cost_price || 0,
        price: product.price,
        stock_qty: product.stock_qty,
        min_stock: product.min_stock || 5,
        status: product.status
      }
      if (product.image_url) {
        imagePreview.value = product.image_url
      }
    }
  } catch (error) {
    console.error('Load product error:', error)
    toast.error('เกิดข้อผิดพลาดในการโหลดข้อมูล')
    router.back()
  } finally {
    loading.value = false
  }
}

const handleSubmit = async () => {
  try {
    loading.value = true

    const formData = new FormData()
    Object.keys(form.value).forEach(key => {
      formData.append(key, form.value[key])
    })

    if (imageFile.value) {
      formData.append('image', imageFile.value)
    }

    let response
    if (isEdit.value) {
      response = await api.put(`/products/${route.params.id}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      })
    } else {
      response = await api.post('/products', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      })
    }

    if (response.data.success) {
      await successAlert(
        'สำเร็จ!', 
        isEdit.value ? 'แก้ไขสินค้าเรียบร้อยแล้ว' : 'เพิ่มสินค้าเรียบร้อยแล้ว'
      )
      router.push({ name: 'admin-products' })
    }
  } catch (error) {
    console.error('Submit error:', error)
    toast.error(error.response?.data?.message || 'เกิดข้อผิดพลาด')
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  loadCategories()
  if (isEdit.value) {
    loadProduct()
  }
})
</script>
