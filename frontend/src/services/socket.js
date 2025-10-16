import { io } from 'socket.io-client'

class SocketService {
  constructor() {
    this.socket = null
    this.connected = false
  }

  connect(userId, role) {
    if (this.socket) {
      return
    }

    const url = import.meta.env.VITE_WS_URL || 'http://localhost:5000'

    this.socket = io(url, {
      transports: ['websocket', 'polling'],
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionAttempts: 5
    })

    this.socket.on('connect', () => {
      console.log('WebSocket connected')
      this.connected = true
      
      // Join room
      this.socket.emit('join', { userId, role })
    })

    this.socket.on('disconnect', () => {
      console.log('WebSocket disconnected')
      this.connected = false
    })

    this.socket.on('connect_error', (error) => {
      console.error('WebSocket connection error:', error)
    })
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect()
      this.socket = null
      this.connected = false
    }
  }

  // Listen for new orders
  onOrderCreated(callback) {
    if (this.socket) {
      this.socket.on('order_created', callback)
    }
  }

  // Listen for order updates
  onOrderUpdated(callback) {
    if (this.socket) {
      this.socket.on('order_status_changed', callback)
    }
  }

  // Emit new order
  emitNewOrder(order) {
    if (this.socket) {
      this.socket.emit('new_order', order)
    }
  }

  // Emit order update
  emitOrderUpdate(order) {
    if (this.socket) {
      this.socket.emit('order_updated', order)
    }
  }

  // Remove listeners
  off(event) {
    if (this.socket) {
      this.socket.off(event)
    }
  }
}

export default new SocketService()
