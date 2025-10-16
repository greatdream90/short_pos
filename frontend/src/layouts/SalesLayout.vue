<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Top Bar -->
    <header class="bg-gradient-to-r from-green-600 to-green-700 text-white sticky top-0 z-50 shadow-lg">
      <div class="px-4 py-4">
        <div class="flex items-center justify-between">
          <div class="flex items-center space-x-3">
            <router-link :to="{ name: 'home' }" class="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center hover:bg-white/30 transition-colors">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/>
              </svg>
            </router-link>
            <div>
              <router-link :to="{ name: 'home' }" class="hover:opacity-80 transition-opacity">
                <h1 class="text-lg font-bold">ระบบขายหน้าร้าน</h1>
              </router-link>
              <p class="text-xs text-green-100">{{ authStore.user?.name }}</p>
            </div>
          </div>
          
          <!-- Cart Badge & Profile -->
          <div class="flex items-center space-x-2">
            <router-link 
              :to="{ name: 'cart' }" 
              class="relative w-10 h-10 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition-colors"
            >
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/>
              </svg>
              <span 
                v-if="cartStore.totalItems > 0" 
                class="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center"
              >
                {{ cartStore.totalItems }}
              </span>
            </router-link>
            
            <button 
              @click="router.push({ name: 'profile' })" 
              class="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition-colors"
            >
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </header>

    <!-- Main Content -->
    <main class="pb-20">
      <slot />
    </main>

    <!-- Bottom Navigation -->
    <nav class="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-50">
      <div class="grid grid-cols-4 h-16">
        <router-link 
          :to="{ name: 'home' }" 
          class="flex flex-col items-center justify-center space-y-1 transition-colors"
          :class="route.name === 'home' ? 'text-green-600 bg-green-50' : 'text-gray-600 hover:text-green-600'"
        >
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>
          </svg>
          <span class="text-xs font-medium">หน้าหลัก</span>
        </router-link>

        <router-link 
          :to="{ name: 'products' }" 
          class="flex flex-col items-center justify-center space-y-1 transition-colors"
          :class="route.name === 'products' ? 'text-green-600 bg-green-50' : 'text-gray-600 hover:text-green-600'"
        >
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/>
          </svg>
          <span class="text-xs font-medium">สินค้า</span>
        </router-link>

        <router-link 
          :to="{ name: 'cart' }" 
          class="flex flex-col items-center justify-center space-y-1 transition-colors relative"
          :class="route.name === 'cart' ? 'text-green-600 bg-green-50' : 'text-gray-600 hover:text-green-600'"
        >
          <div class="relative">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/>
            </svg>
            <span 
              v-if="cartStore.totalItems > 0" 
              class="absolute -top-2 -right-2 w-5 h-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center"
            >
              {{ cartStore.totalItems }}
            </span>
          </div>
          <span class="text-xs font-medium">ตะกร้า</span>
        </router-link>

        <router-link 
          :to="{ name: 'orders' }" 
          class="flex flex-col items-center justify-center space-y-1 transition-colors"
          :class="route.name === 'orders' || route.name === 'order-detail' ? 'text-green-600 bg-green-50' : 'text-gray-600 hover:text-green-600'"
        >
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
          </svg>
          <span class="text-xs font-medium">ออเดอร์</span>
        </router-link>
      </div>
    </nav>
  </div>
</template>

<script setup>
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useCartStore } from '@/stores/cart'

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()
const cartStore = useCartStore()
</script>

<style scoped>
/* Add smooth transitions */
.router-link-active {
  transition: all 0.3s ease;
}
</style>
