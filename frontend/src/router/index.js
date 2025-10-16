import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/login',
      name: 'login',
      component: () => import('@/views/LoginView.vue'),
      meta: { requiresAuth: false }
    },
    {
      path: '/pin',
      name: 'pin',
      component: () => import('@/views/PinView.vue'),
      meta: { requiresAuth: false }
    },
    // Front Office Routes (Sales)
    {
      path: '/',
      name: 'home',
      component: () => import('@/views/HomeView.vue'),
      meta: { requiresAuth: true, role: 'sales' }
    },
    {
      path: '/products',
      name: 'products',
      component: () => import('@/views/ProductsView.vue'),
      meta: { requiresAuth: true, role: 'sales' }
    },
    {
      path: '/cart',
      name: 'cart',
      component: () => import('@/views/CartView.vue'),
      meta: { requiresAuth: true, role: 'sales' }
    },
    {
      path: '/orders',
      name: 'orders',
      component: () => import('@/views/OrdersView.vue'),
      meta: { requiresAuth: true, role: 'sales' }
    },
    {
      path: '/orders/:id',
      name: 'order-detail',
      component: () => import('@/views/OrderDetailView.vue'),
      meta: { requiresAuth: true, role: 'sales' }
    },
    {
      path: '/profile',
      name: 'profile',
      component: () => import('@/views/ProfileView.vue'),
      meta: { requiresAuth: true }
    },
    
    // Back Office Routes (Admin/Manager)
    {
      path: '/admin',
      name: 'admin-dashboard',
      component: () => import('@/views/admin/DashboardView.vue'),
      meta: { requiresAuth: true, role: 'admin' }
    },
    {
      path: '/admin/orders',
      name: 'admin-orders',
      component: () => import('@/views/admin/OrdersView.vue'),
      meta: { requiresAuth: true, role: 'admin' }
    },
    {
      path: '/admin/orders/:id',
      name: 'admin-order-detail',
      component: () => import('@/views/admin/OrderDetailView.vue'),
      meta: { requiresAuth: true, role: 'admin' }
    },
    {
      path: '/admin/products',
      name: 'admin-products',
      component: () => import('@/views/admin/ProductsView.vue'),
      meta: { requiresAuth: true, role: 'admin' }
    },
    {
      path: '/admin/products/create',
      name: 'admin-product-create',
      component: () => import('@/views/admin/ProductFormView.vue'),
      meta: { requiresAuth: true, role: 'admin' }
    },
    {
      path: '/admin/products/:id/edit',
      name: 'admin-product-edit',
      component: () => import('@/views/admin/ProductFormView.vue'),
      meta: { requiresAuth: true, role: 'admin' }
    },
    {
      path: '/admin/categories',
      name: 'admin-categories',
      component: () => import('@/views/admin/CategoriesView.vue'),
      meta: { requiresAuth: true, role: 'admin' }
    },
    {
      path: '/admin/users',
      name: 'admin-users',
      component: () => import('@/views/admin/UsersView.vue'),
      meta: { requiresAuth: true, role: 'admin' }
    },
    {
      path: '/admin/users/create',
      name: 'admin-user-create',
      component: () => import('@/views/admin/UserFormView.vue'),
      meta: { requiresAuth: true, role: 'admin' }
    },
    {
      path: '/admin/users/:id/edit',
      name: 'admin-user-edit',
      component: () => import('@/views/admin/UserFormView.vue'),
      meta: { requiresAuth: true, role: 'admin' }
    },
    {
      path: '/admin/reports',
      name: 'admin-reports',
      component: () => import('@/views/admin/ReportsView.vue'),
      meta: { requiresAuth: true, role: 'admin' }
    },
    {
      path: '/admin/profile',
      name: 'admin-profile',
      component: () => import('@/views/admin/ProfileView.vue'),
      meta: { requiresAuth: true, role: 'admin' }
    }
  ]
})

// Navigation guard
router.beforeEach((to, from, next) => {
  const authStore = useAuthStore()
  const requiresAuth = to.matched.some(record => record.meta.requiresAuth)
  const requiredRole = to.meta.role

  console.log('🔍 Router Guard:', {
    to: to.name,
    from: from.name,
    userRole: authStore.user?.role?.slug,
    requiresAuth,
    requiredRole,
    isAuthenticated: authStore.isAuthenticated
  })

  // Not authenticated - redirect to login
  if (requiresAuth && !authStore.isAuthenticated) {
    if (to.name !== 'login') {
      console.log('❌ Not authenticated, redirect to login')
      next({ name: 'login' })
    } else {
      next()
    }
    return
  }

  // Already authenticated - prevent accessing login/pin pages
  if (!requiresAuth && authStore.isAuthenticated) {
    const userRole = authStore.user?.role?.slug
    const targetRoute = (userRole === 'admin' || userRole === 'manager') ? 'admin-dashboard' : 'home'
    
    console.log('✅ Already authenticated, redirect to:', targetRoute)
    
    if (to.name !== targetRoute) {
      next({ name: targetRoute })
    } else {
      next()
    }
    return
  }

  // Check role permission
  if (requiresAuth && requiredRole && authStore.isAuthenticated) {
    const userRole = authStore.user?.role?.slug
    
    // Admin/Manager trying to access admin routes
    if (requiredRole === 'admin' && (userRole === 'admin' || userRole === 'manager')) {
      console.log('✅ Admin/Manager accessing admin route')
      next()
      return
    }
    
    // Sales trying to access sales routes
    if (requiredRole === 'sales' && userRole === 'sales') {
      console.log('✅ Sales accessing sales route')
      next()
      return
    }
    
    // Wrong role - redirect to appropriate dashboard
    const targetRoute = (userRole === 'admin' || userRole === 'manager') ? 'admin-dashboard' : 'home'
    console.log('⚠️ Wrong role, redirect to:', targetRoute)
    
    if (to.name !== targetRoute) {
      next({ name: targetRoute })
    } else {
      next()
    }
    return
  }

  // Default - allow navigation
  console.log('✅ Default allow navigation')
  next()
})

export default router
