<template>
  <AdminLayout>
    <div class="p-6">
      <!-- Header -->
      <div class="mb-6 flex items-center justify-between">
        <h1 class="text-2xl font-bold text-gray-800">จัดการผู้ใช้งาน</h1>
        <button @click="router.push({ name: 'admin-user-create' })" class="btn btn-primary">
          <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/>
          </svg>
          เพิ่มผู้ใช้งาน
        </button>
      </div>

      <!-- Stats -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <div class="card bg-gradient-to-br from-blue-500 to-blue-600 text-white">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-blue-100 text-sm">ผู้ใช้ทั้งหมด</p>
              <p class="text-3xl font-bold mt-1">{{ stats.total }}</p>
            </div>
            <div class="bg-white/20 p-3 rounded-xl">
              <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"/>
              </svg>
            </div>
          </div>
        </div>

        <div class="card bg-gradient-to-br from-green-500 to-green-600 text-white">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-green-100 text-sm">ใช้งานอยู่</p>
              <p class="text-3xl font-bold mt-1">{{ stats.active }}</p>
            </div>
            <div class="bg-white/20 p-3 rounded-xl">
              <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
            </div>
          </div>
        </div>

        <div class="card bg-gradient-to-br from-purple-500 to-purple-600 text-white">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-purple-100 text-sm">Admin</p>
              <p class="text-3xl font-bold mt-1">{{ stats.admin }}</p>
            </div>
            <div class="bg-white/20 p-3 rounded-xl">
              <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
              </svg>
            </div>
          </div>
        </div>

        <div class="card bg-gradient-to-br from-orange-500 to-orange-600 text-white">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-orange-100 text-sm">พนักงาน</p>
              <p class="text-3xl font-bold mt-1">{{ stats.sales }}</p>
            </div>
            <div class="bg-white/20 p-3 rounded-xl">
              <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/>
              </svg>
            </div>
          </div>
        </div>
      </div>

      <!-- Filters -->
      <div class="card mb-6">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">ค้นหา</label>
            <input 
              v-model="filters.search" 
              type="text" 
              placeholder="ชื่อ, อีเมล, เบอร์โทร..." 
              class="input"
            >
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">ตำแหน่ง</label>
            <select v-model="filters.role" class="input">
              <option value="">ทั้งหมด</option>
              <option v-for="role in roles" :key="role.id" :value="role.id">{{ role.name }}</option>
            </select>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">สถานะ</label>
            <select v-model="filters.status" class="input">
              <option value="">ทั้งหมด</option>
              <option value="active">ใช้งาน</option>
              <option value="inactive">ปิดใช้งาน</option>
            </select>
          </div>
        </div>
      </div>

      <!-- Users Table -->
      <div class="card">
        <div v-if="loading" class="flex items-center justify-center py-12">
          <svg class="animate-spin h-12 w-12 text-blue-600" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
        </div>

        <div v-else-if="users.length === 0" class="text-center py-12">
          <svg class="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"/>
          </svg>
          <p class="text-gray-500">ไม่พบข้อมูลผู้ใช้งาน</p>
        </div>

        <div v-else class="overflow-x-auto">
          <table class="w-full">
            <thead>
              <tr class="border-b border-gray-200">
                <th class="text-left py-3 px-4 font-semibold text-gray-700">ชื่อ-นามสกุล</th>
                <th class="text-left py-3 px-4 font-semibold text-gray-700">อีเมล</th>
                <th class="text-left py-3 px-4 font-semibold text-gray-700">เบอร์โทร</th>
                <th class="text-left py-3 px-4 font-semibold text-gray-700">ตำแหน่ง</th>
                <th class="text-left py-3 px-4 font-semibold text-gray-700">สถานะ</th>
                <th class="text-left py-3 px-4 font-semibold text-gray-700">เข้าใช้ล่าสุด</th>
                <th class="text-left py-3 px-4 font-semibold text-gray-700">จัดการ</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="user in users" :key="user.id" class="border-b border-gray-100 hover:bg-gray-50">
                <td class="py-3 px-4">
                  <div class="flex items-center gap-3">
                    <div class="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white font-semibold">
                      {{ getInitials(user.name) }}
                    </div>
                    <div>
                      <div class="font-medium text-gray-800">{{ user.name }}</div>
                      <div class="text-sm text-gray-500">ID: {{ user.id }}</div>
                    </div>
                  </div>
                </td>
                <td class="py-3 px-4 text-gray-600">{{ user.email || '-' }}</td>
                <td class="py-3 px-4 text-gray-600">{{ user.phone || '-' }}</td>
                <td class="py-3 px-4">
                  <span :class="getRoleBadgeClass(user.role_slug)">
                    {{ user.role_name }}
                  </span>
                </td>
                <td class="py-3 px-4">
                  <span :class="user.is_active ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'" class="px-3 py-1 rounded-full text-xs font-medium">
                    {{ user.is_active ? 'ใช้งาน' : 'ปิดใช้งาน' }}
                  </span>
                </td>
                <td class="py-3 px-4 text-sm text-gray-600">{{ formatDate(user.last_login) }}</td>
                <td class="py-3 px-4">
                  <div class="flex items-center gap-2">
                    <button @click="editUser(user.id)" class="text-blue-600 hover:text-blue-800" title="แก้ไข">
                      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/>
                      </svg>
                    </button>
                    <button @click="resetPIN(user)" class="text-orange-600 hover:text-orange-800" title="รีเซ็ต PIN">
                      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z"/>
                      </svg>
                    </button>
                    <button @click="toggleStatus(user)" :class="user.is_active ? 'text-red-600 hover:text-red-800' : 'text-green-600 hover:text-green-800'" :title="user.is_active ? 'ปิดใช้งาน' : 'เปิดใช้งาน'">
                      <svg v-if="user.is_active" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636"/>
                      </svg>
                      <svg v-else class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                      </svg>
                    </button>
                    <button @click="deleteUser(user)" class="text-red-600 hover:text-red-800" title="ลบ">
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
const { confirmDialog, successAlert, promptDialog } = useAlert()

const loading = ref(false)
const users = ref([])
const roles = ref([])
const filters = ref({
  search: '',
  role: '',
  status: ''
})

const stats = computed(() => {
  const total = users.value.length
  const active = users.value.filter(u => u.is_active).length
  const admin = users.value.filter(u => u.role_slug === 'admin').length
  const sales = users.value.filter(u => u.role_slug === 'sales').length
  
  return { total, active, admin, sales }
})

const getInitials = (name) => {
  if (!name) return '?'
  const parts = name.split(' ')
  if (parts.length >= 2) {
    return (parts[0][0] + parts[1][0]).toUpperCase()
  }
  return name.substring(0, 2).toUpperCase()
}

const getRoleBadgeClass = (slug) => {
  const classes = {
    admin: 'px-3 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-700',
    manager: 'px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700',
    sales: 'px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700',
    stock: 'px-3 py-1 rounded-full text-xs font-medium bg-orange-100 text-orange-700'
  }
  return classes[slug] || 'px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700'
}

const formatDate = (date) => {
  if (!date) return 'ยังไม่เคยเข้าใช้'
  return new Date(date).toLocaleDateString('th-TH', { 
    year: 'numeric', 
    month: 'short', 
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

const loadUsers = async () => {
  try {
    loading.value = true
    const params = new URLSearchParams()
    if (filters.value.search) params.append('search', filters.value.search)
    if (filters.value.role) params.append('role', filters.value.role)
    if (filters.value.status) params.append('status', filters.value.status)

    const response = await api.get(`/users?${params.toString()}`)
    if (response.data.success) {
      // Make sure users is always an array
      const data = response.data.data
      users.value = Array.isArray(data) ? data : (data.users || [])
    }
  } catch (error) {
    console.error('Load users error:', error)
    toast.error('เกิดข้อผิดพลาดในการโหลดข้อมูล')
    users.value = [] // Set empty array on error
  } finally {
    loading.value = false
  }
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
  }
}

const editUser = (id) => {
  router.push({ name: 'admin-user-edit', params: { id } })
}

const resetPIN = async (user) => {
  const result = await confirmDialog(
    'รีเซ็ต PIN?',
    `รีเซ็ต PIN ของ "${user.name}" เป็น PIN เริ่มต้น (0000)`,
    'question'
  )

  if (result.isConfirmed) {
    try {
      const response = await api.patch(`/users/${user.id}/reset-pin`)
      if (response.data.success) {
        await successAlert('สำเร็จ!', 'รีเซ็ต PIN เรียบร้อยแล้ว')
      }
    } catch (error) {
      console.error('Reset PIN error:', error)
      toast.error('เกิดข้อผิดพลาด')
    }
  }
}

const toggleStatus = async (user) => {
  const newStatus = !user.is_active
  const action = newStatus ? 'เปิดใช้งาน' : 'ปิดใช้งาน'
  
  const result = await confirmDialog(
    `ยืนยัน${action}?`,
    `${action}บัญชีของ "${user.name}"`,
    'question'
  )

  if (result.isConfirmed) {
    try {
      const response = await api.patch(`/users/${user.id}/status`, { is_active: newStatus })
      if (response.data.success) {
        await successAlert('สำเร็จ!', `${action}เรียบร้อยแล้ว`)
        loadUsers()
      }
    } catch (error) {
      console.error('Toggle status error:', error)
      toast.error('เกิดข้อผิดพลาด')
    }
  }
}

const deleteUser = async (user) => {
  const result = await confirmDialog(
    'ยืนยันการลบ?',
    `ลบผู้ใช้งาน "${user.name}" ออกจากระบบ`,
    'warning'
  )

  if (result.isConfirmed) {
    try {
      const response = await api.delete(`/users/${user.id}`)
      if (response.data.success) {
        await successAlert('สำเร็จ!', 'ลบผู้ใช้งานเรียบร้อยแล้ว')
        loadUsers()
      }
    } catch (error) {
      console.error('Delete user error:', error)
      toast.error('เกิดข้อผิดพลาดในการลบผู้ใช้งาน')
    }
  }
}

watch(filters, () => {
  loadUsers()
}, { deep: true })

onMounted(() => {
  loadUsers()
  loadRoles()
})
</script>
