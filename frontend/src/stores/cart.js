import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useCartStore = defineStore('cart', () => {
  const items = ref([])

  const totalItems = computed(() => {
    return items.value.reduce((sum, item) => sum + item.qty, 0)
  })

  const totalAmount = computed(() => {
    return items.value.reduce((sum, item) => sum + (item.price * item.qty), 0)
  })

  const isEmpty = computed(() => items.value.length === 0)

  // Add product to cart
  const addToCart = (product, qty = 1) => {
    const existingItem = items.value.find(item => item.id === product.id)

    if (existingItem) {
      existingItem.qty += qty
    } else {
      items.value.push({
        id: product.id,
        sku: product.sku,
        name: product.name,
        price: product.price,
        unit: product.unit,
        qty: qty,
        image: product.primary_image || product.images?.[0]?.url
      })
    }

    saveToStorage()
  }

  // Update quantity
  const updateQuantity = (productId, qty) => {
    const item = items.value.find(item => item.id === productId)
    if (item) {
      item.qty = qty
      if (item.qty <= 0) {
        removeFromCart(productId)
      } else {
        saveToStorage()
      }
    }
  }

  // Increase quantity
  const increaseQuantity = (productId) => {
    const item = items.value.find(item => item.id === productId)
    if (item) {
      item.qty++
      saveToStorage()
    }
  }

  // Decrease quantity
  const decreaseQuantity = (productId) => {
    const item = items.value.find(item => item.id === productId)
    if (item && item.qty > 1) {
      item.qty--
      saveToStorage()
    }
  }

  // Remove from cart
  const removeFromCart = (productId) => {
    items.value = items.value.filter(item => item.id !== productId)
    saveToStorage()
  }

  // Clear cart
  const clearCart = () => {
    items.value = []
    saveToStorage()
  }

  // Save to localStorage
  const saveToStorage = () => {
    localStorage.setItem('cart', JSON.stringify(items.value))
  }

  // Load from localStorage
  const loadFromStorage = () => {
    const saved = localStorage.getItem('cart')
    if (saved) {
      items.value = JSON.parse(saved)
    }
  }

  // Get cart items for order
  const getOrderItems = () => {
    return items.value.map(item => ({
      product_id: item.id,
      qty: item.qty,
      unit_price: item.price
    }))
  }

  return {
    items,
    totalItems,
    totalAmount,
    isEmpty,
    addToCart,
    updateQuantity,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart,
    loadFromStorage,
    getOrderItems
  }
})
