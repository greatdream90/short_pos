<template>
  <AdminLayout>
    <div class="p-6">
      <!-- Header -->
      <div class="mb-6 flex items-center justify-between">
        <h1 class="text-2xl font-bold text-gray-800">จัดการหมวดหมู่สินค้า</h1>
        <button @click="openCreateModal" class="btn btn-primary">
          <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/>
          </svg>
          เพิ่มหมวดหมู่ใหม่
        </button>
      </div>

      <!-- Stats -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div class="card bg-gradient-to-br from-purple-500 to-purple-600 text-white">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-purple-100 text-sm">หมวดหมู่ทั้งหมด</p>
              <p class="text-3xl font-bold mt-1">{{ categories.length }}</p>
            </div>
            <div class="bg-white/20 p-3 rounded-xl">
              <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"/>
              </svg>
            </div>
          </div>
        </div>

        <div class="card bg-gradient-to-br from-indigo-500 to-indigo-600 text-white">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-indigo-100 text-sm">หมวดหมู่ที่ใช้งาน</p>
              <p class="text-3xl font-bold mt-1">{{ stats.active }}</p>
            </div>
            <div class="bg-white/20 p-3 rounded-xl">
              <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
            </div>
          </div>
        </div>

        <div class="card bg-gradient-to-br from-pink-500 to-pink-600 text-white">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-pink-100 text-sm">จำนวนสินค้า</p>
              <p class="text-3xl font-bold mt-1">{{ stats.totalProducts }}</p>
            </div>
            <div class="bg-white/20 p-3 rounded-xl">
              <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/>
              </svg>
            </div>
          </div>
        </div>
      </div>

      <!-- Categories Grid -->
      <div v-if="loading" class="flex items-center justify-center py-12">
        <svg class="animate-spin h-12 w-12 text-blue-600" fill="none" viewBox="0 0 24 24">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
      </div>

      <div v-else-if="categories.length === 0" class="card text-center py-12">
        <svg class="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"/>
        </svg>
        <p class="text-gray-500">ไม่พบข้อมูลหมวดหมู่</p>
      </div>

      <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        <div v-for="category in categories" :key="category.id" class="card hover:shadow-lg transition-shadow">
          <div class="flex items-start justify-between mb-4">
            <div class="flex-1">
              <h3 class="font-semibold text-gray-800 text-lg mb-1">{{ category.name }}</h3>
              <p class="text-sm text-gray-500">{{ category.description || 'ไม่มีรายละเอียด' }}</p>
            </div>
            <span :class="category.is_active ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'" class="px-2 py-1 rounded-full text-xs font-medium">
              {{ category.is_active ? 'ใช้งาน' : 'ปิดใช้งาน' }}
            </span>
          </div>

          <div class="flex items-center justify-between pt-4 border-t border-gray-100">
            <div class="text-sm text-gray-600">
              <svg class="w-4 h-4 inline mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/>
              </svg>
              {{ category.product_count || 0 }} สินค้า
            </div>
            <div class="flex items-center gap-2">
              <button @click="editCategory(category)" class="text-blue-600 hover:text-blue-800" title="แก้ไข">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/>
                </svg>
              </button>
              <button @click="deleteCategory(category)" class="text-red-600 hover:text-red-800" title="ลบ">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal -->
    <div v-if="showModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div class="bg-white rounded-2xl shadow-xl max-w-md w-full p-6">
        <div class="flex items-center justify-between mb-6">
          <h2 class="text-xl font-bold text-gray-800">{{ isEdit ? 'แก้ไขหมวดหมู่' : 'เพิ่มหมวดหมู่ใหม่' }}</h2>
          <button @click="closeModal" class="text-gray-400 hover:text-gray-600">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </button>
        </div>

        <form @submit.prevent="handleSubmit">
          <div class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">ชื่อหมวดหมู่ <span class="text-red-500">*</span></label>
              <input 
                v-model="form.name" 
                type="text" 
                required 
                placeholder="ระบุชื่อหมวดหมู่"
                class="input"
                autofocus
              >
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">รายละเอียด</label>
              <textarea 
                v-model="form.description" 
                rows="3" 
                placeholder="ระบุรายละเอียดหมวดหมู่ (ถ้ามี)"
                class="input"
              ></textarea>
            </div>

            <div>
              <label class="flex items-center gap-2 cursor-pointer">
                <input 
                  v-model="form.is_active" 
                  type="checkbox"
                  class="w-4 h-4 text-blue-600 rounded"
                >
                <span class="text-gray-700">เปิดใช้งาน</span>
              </label>
            </div>
          </div>

          <div class="flex items-center gap-3 mt-6">
            <button type="submit" :disabled="saving" class="btn btn-primary flex-1">
              <svg v-if="saving" class="animate-spin h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              {{ isEdit ? 'บันทึกการแก้ไข' : 'เพิ่มหมวดหมู่' }}
            </button>
            <button type="button" @click="closeModal" class="btn btn-secondary">
              ยกเลิก
            </button>
          </div>
        </form>
      </div>
    </div>
  </AdminLayout>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useToast } from 'vue-toastification'
import { useAlert } from '@/composables/useAlert'
import AdminLayout from '@/layouts/AdminLayout.vue'
import api from '@/services/api'

const toast = useToast()
const { confirmDialog, successAlert } = useAlert()

const loading = ref(false)
const saving = ref(false)
const showModal = ref(false)
const isEdit = ref(false)
const categories = ref([])
const editingId = ref(null)

const form = ref({
  name: '',
  description: '',
  is_active: true
})

const stats = computed(() => {
  const active = categories.value.filter(c => c.is_active).length
  const totalProducts = categories.value.reduce((sum, c) => sum + (c.product_count || 0), 0)
  return { active, totalProducts }
})

const loadCategories = async () => {
  try {
    loading.value = true
    const response = await api.get('/categories')
    if (response.data.success) {
      // Make sure categories is always an array
      const data = response.data.data
      categories.value = Array.isArray(data) ? data : (data.categories || [])
    }
  } catch (error) {
    console.error('Load categories error:', error)
    toast.error('เกิดข้อผิดพลาดในการโหลดข้อมูล')
    categories.value = [] // Set empty array on error
  } finally {
    loading.value = false
  }
}

const openCreateModal = () => {
  isEdit.value = false
  editingId.value = null
  form.value = {
    name: '',
    description: '',
    is_active: true
  }
  showModal.value = true
}

const editCategory = (category) => {
  isEdit.value = true
  editingId.value = category.id
  form.value = {
    name: category.name,
    description: category.description || '',
    is_active: category.is_active
  }
  showModal.value = true
}

const closeModal = () => {
  showModal.value = false
  form.value = {
    name: '',
    description: '',
    is_active: true
  }
  isEdit.value = false
  editingId.value = null
}

const handleSubmit = async () => {
  try {
    saving.value = true

    let response
    if (isEdit.value) {
      response = await api.put(`/categories/${editingId.value}`, form.value)
    } else {
      response = await api.post('/categories', form.value)
    }

    if (response.data.success) {
      await successAlert(
        'สำเร็จ!',
        isEdit.value ? 'แก้ไขหมวดหมู่เรียบร้อยแล้ว' : 'เพิ่มหมวดหมู่เรียบร้อยแล้ว'
      )
      closeModal()
      loadCategories()
    }
  } catch (error) {
    console.error('Submit error:', error)
    toast.error(error.response?.data?.message || 'เกิดข้อผิดพลาด')
  } finally {
    saving.value = false
  }
}

const deleteCategory = async (category) => {
  if (category.product_count > 0) {
    toast.error('ไม่สามารถลบหมวดหมู่ที่มีสินค้าอยู่ได้')
    return
  }

  const result = await confirmDialog(
    'ยืนยันการลบ?',
    `ลบหมวดหมู่ "${category.name}"`,
    'warning'
  )

  if (result.isConfirmed) {
    try {
      const response = await api.delete(`/categories/${category.id}`)
      if (response.data.success) {
        await successAlert('สำเร็จ!', 'ลบหมวดหมู่เรียบร้อยแล้ว')
        loadCategories()
      }
    } catch (error) {
      console.error('Delete error:', error)
      toast.error(error.response?.data?.message || 'เกิดข้อผิดพลาดในการลบหมวดหมู่')
    }
  }
}

onMounted(() => {
  loadCategories()
})
</script>
