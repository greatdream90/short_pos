<template>
  <AdminLayout>
    <div class="p-6 max-w-2xl mx-auto">
      <!-- Header -->
      <div class="mb-6">
        <button @click="router.back()" class="text-gray-600 hover:text-gray-800 mb-2 flex items-center">
          <svg class="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
          </svg>
          กลับ
        </button>
        <h1 class="text-2xl font-bold text-gray-800">{{ isEdit ? 'แก้ไขผู้ใช้งาน' : 'เพิ่มผู้ใช้งานใหม่' }}</h1>
      </div>

      <form @submit.prevent="handleSubmit">
        <div class="space-y-6">
          <!-- Personal Info -->
          <div class="card">
            <h2 class="text-lg font-semibold text-gray-800 mb-4">ข้อมูลส่วนตัว</h2>
            
            <div class="space-y-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">ชื่อ-นามสกุล <span class="text-red-500">*</span></label>
                <input 
                  v-model="form.name" 
                  type="text" 
                  required 
                  placeholder="ระบุชื่อ-นามสกุล"
                  class="input"
                >
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">อีเมล</label>
                <input 
                  v-model="form.email" 
                  type="email" 
                  placeholder="example@email.com"
                  class="input"
                >
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">เบอร์โทรศัพท์</label>
                <input 
                  v-model="form.phone" 
                  type="tel" 
                  placeholder="0xx-xxx-xxxx"
                  class="input"
                >
              </div>
            </div>
          </div>

          <!-- Role & Permissions -->
          <div class="card">
            <h2 class="text-lg font-semibold text-gray-800 mb-4">ตำแหน่งและสิทธิ์</h2>
            
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">ตำแหน่ง <span class="text-red-500">*</span></label>
              <select v-model="form.role_id" required class="input">
                <option value="">เลือกตำแหน่ง</option>
                <option v-for="role in roles" :key="role.id" :value="role.id">{{ role.name }}</option>
              </select>
              <p class="text-sm text-gray-500 mt-2">
                <span v-if="selectedRole">{{ getRoleDescription(selectedRole.slug) }}</span>
              </p>
            </div>
          </div>

          <!-- PIN Security -->
          <div class="card">
            <h2 class="text-lg font-semibold text-gray-800 mb-4">ความปลอดภัย</h2>
            
            <div class="space-y-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  {{ isEdit ? 'รหัส PIN (เว้นว่างหากไม่ต้องการเปลี่ยน)' : 'รหัส PIN (4 หลัก)' }}
                  <span v-if="!isEdit" class="text-red-500">*</span>
                </label>
                <input 
                  v-model="form.pin" 
                  type="password" 
                  maxlength="4"
                  pattern="[0-9]{4}"
                  :required="!isEdit"
                  placeholder="กรอกรหัส PIN 4 หลัก"
                  class="input"
                  @input="validatePIN"
                >
                <p class="text-sm text-gray-500 mt-1">ใช้ตัวเลข 4 หลักเท่านั้น</p>
              </div>

              <div v-if="form.pin">
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  ยืนยันรหัส PIN <span class="text-red-500">*</span>
                </label>
                <input 
                  v-model="form.pin_confirm" 
                  type="password" 
                  maxlength="4"
                  pattern="[0-9]{4}"
                  :required="!!form.pin"
                  placeholder="กรอกรหัส PIN อีกครั้ง"
                  class="input"
                  :class="{ 'border-red-500': form.pin && form.pin_confirm && form.pin !== form.pin_confirm }"
                >
                <p v-if="form.pin && form.pin_confirm && form.pin !== form.pin_confirm" class="text-sm text-red-500 mt-1">
                  รหัส PIN ไม่ตรงกัน
                </p>
              </div>
            </div>
          </div>

          <!-- Status -->
          <div class="card">
            <h2 class="text-lg font-semibold text-gray-800 mb-4">สถานะ</h2>
            
            <div class="flex items-center gap-4">
              <label class="flex items-center gap-2 cursor-pointer">
                <input 
                  v-model="form.is_active" 
                  type="radio" 
                  :value="true"
                  class="w-4 h-4 text-blue-600"
                >
                <span class="text-gray-700">ใช้งาน</span>
              </label>
              <label class="flex items-center gap-2 cursor-pointer">
                <input 
                  v-model="form.is_active" 
                  type="radio" 
                  :value="false"
                  class="w-4 h-4 text-blue-600"
                >
                <span class="text-gray-700">ปิดใช้งาน</span>
              </label>
            </div>
          </div>

          <!-- Actions -->
          <div class="flex items-center gap-3">
            <button type="submit" :disabled="loading || !isFormValid" class="btn btn-primary flex-1">
              <svg v-if="loading" class="animate-spin h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <svg v-else class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
              </svg>
              {{ isEdit ? 'บันทึกการแก้ไข' : 'เพิ่มผู้ใช้งาน' }}
            </button>
            <button type="button" @click="router.back()" class="btn btn-secondary">
              ยกเลิก
            </button>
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
const roles = ref([])

const isEdit = computed(() => !!route.params.id)

const form = ref({
  name: '',
  email: '',
  phone: '',
  role_id: '',
  pin: '',
  pin_confirm: '',
  is_active: true
})

const selectedRole = computed(() => {
  return roles.value.find(r => r.id === form.value.role_id)
})

const isFormValid = computed(() => {
  if (!form.value.name || !form.value.role_id) return false
  if (!isEdit.value && !form.value.pin) return false
  if (form.value.pin && form.value.pin !== form.value.pin_confirm) return false
  if (form.value.pin && !/^\d{4}$/.test(form.value.pin)) return false
  return true
})

const getRoleDescription = (slug) => {
  const descriptions = {
    admin: 'มีสิทธิ์เข้าถึงทุกฟีเจอร์ในระบบ สามารถจัดการผู้ใช้งาน สินค้า และรายงานได้ทั้งหมด',
    manager: 'มีสิทธิ์ดูรายงาน จัดการสินค้า และสต็อก ไม่สามารถจัดการผู้ใช้งานได้',
    sales: 'ใช้งานระบบขายหน้าร้านเท่านั้น ไม่สามารถเข้าถึงระบบหลังบ้านได้',
    stock: 'จัดการสต็อกสินค้า รับ-จ่ายสินค้า ตรวจนับสินค้า'
  }
  return descriptions[slug] || ''
}

const validatePIN = (e) => {
  e.target.value = e.target.value.replace(/\D/g, '')
  form.value.pin = e.target.value
}

const loadRoles = async () => {
  try {
    const response = await api.get('/roles')
    if (response.data.success) {
      const data = response.data.data
      roles.value = Array.isArray(data) ? data : (data.roles || [])
    }
  } catch (error) {
    console.error('Load roles error:', error)
    roles.value = []
  }
}

const loadUser = async () => {
  try {
    loading.value = true
    const response = await api.get(`/users/${route.params.id}`)
    if (response.data.success) {
      const user = response.data.data
      form.value = {
        name: user.name,
        email: user.email || '',
        phone: user.phone || '',
        role_id: user.role_id,
        pin: '',
        pin_confirm: '',
        is_active: user.is_active
      }
    }
  } catch (error) {
    console.error('Load user error:', error)
    toast.error('เกิดข้อผิดพลาดในการโหลดข้อมูล')
    router.back()
  } finally {
    loading.value = false
  }
}

const handleSubmit = async () => {
  if (!isFormValid.value) {
    toast.error('กรุณากรอกข้อมูลให้ครบถ้วน')
    return
  }

  try {
    loading.value = true

    const data = {
      name: form.value.name,
      email: form.value.email || null,
      phone: form.value.phone || null,
      role_id: form.value.role_id,
      is_active: form.value.is_active
    }

    // Include PIN only if provided
    if (form.value.pin) {
      data.pin = form.value.pin
    }

    let response
    if (isEdit.value) {
      response = await api.put(`/users/${route.params.id}`, data)
    } else {
      response = await api.post('/users', data)
    }

    if (response.data.success) {
      await successAlert(
        'สำเร็จ!',
        isEdit.value ? 'แก้ไขผู้ใช้งานเรียบร้อยแล้ว' : 'เพิ่มผู้ใช้งานเรียบร้อยแล้ว'
      )
      router.push({ name: 'admin-users' })
    }
  } catch (error) {
    console.error('Submit error:', error)
    toast.error(error.response?.data?.message || 'เกิดข้อผิดพลาด')
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  loadRoles()
  if (isEdit.value) {
    loadUser()
  }
})
</script>
