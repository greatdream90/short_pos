const orderService = require('../../src/services/orderService')
const db = require('../../src/config/database')

describe('OrderService', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  describe('getAllOrders', () => {
    it('should return paginated orders', async () => {
      const mockOrders = [
        {
          id: 1,
          order_number: 'ORD20251016001',
          total_amount: 100.00,
          status: 'completed',
          created_by_name: 'Admin User'
        }
      ]

      const mockCount = [{ total: 1 }]

      db.query
        .mockResolvedValueOnce([mockOrders])
        .mockResolvedValueOnce([mockCount])

      const result = await orderService.getAllOrders({
        page: 1,
        limit: 20
      })

      expect(result).toHaveProperty('data')
      expect(result).toHaveProperty('meta')
      expect(result.data).toHaveLength(1)
    })

    it('should filter orders by status', async () => {
      db.query.mockResolvedValueOnce([[]]).mockResolvedValueOnce([[{ total: 0 }]])

      await orderService.getAllOrders({
        page: 1,
        limit: 20,
        status: 'completed'
      })

      expect(db.query).toHaveBeenCalledWith(
        expect.stringContaining('status = ?'),
        expect.any(Array)
      )
    })

    it('should filter by date range', async () => {
      db.query.mockResolvedValueOnce([[]]).mockResolvedValueOnce([[{ total: 0 }]])

      await orderService.getAllOrders({
        page: 1,
        limit: 20,
        from: '2025-10-01',
        to: '2025-10-16'
      })

      expect(db.query).toHaveBeenCalledWith(
        expect.stringContaining('DATE(o.created_at) BETWEEN'),
        expect.any(Array)
      )
    })

    it('should filter by customer phone', async () => {
      db.query.mockResolvedValueOnce([[]]).mockResolvedValueOnce([[{ total: 0 }]])

      await orderService.getAllOrders({
        page: 1,
        limit: 20,
        customer_phone: '0812345678'
      })

      expect(db.query).toHaveBeenCalledWith(
        expect.stringContaining('customer_phone = ?'),
        expect.any(Array)
      )
    })
  })

  describe('getOrderById', () => {
    it('should return order with items', async () => {
      const mockOrder = {
        id: 1,
        order_number: 'ORD20251016001',
        total_amount: 100.00
      }

      const mockItems = [
        {
          id: 1,
          product_id: 1,
          product_name: 'น้ำดื่ม 600ml',
          quantity: 10,
          unit_price: 10.00,
          subtotal: 100.00
        }
      ]

      db.query
        .mockResolvedValueOnce([[mockOrder]])
        .mockResolvedValueOnce([mockItems])

      const result = await orderService.getOrderById(1)

      expect(result).toHaveProperty('id', 1)
      expect(result).toHaveProperty('items')
      expect(result.items).toHaveLength(1)
    })

    it('should throw error if order not found', async () => {
      db.query.mockResolvedValue([[]])

      await expect(orderService.getOrderById(999))
        .rejects.toThrow('Order not found')
    })
  })

  describe('createOrder', () => {
    it('should create order successfully', async () => {
      const orderData = {
        customer_name: 'John Doe',
        customer_phone: '0812345678',
        items: [
          { product_id: 1, quantity: 10 }
        ],
        payment_method: 'cash',
        discount: 0
      }

      const mockProduct = {
        id: 1,
        name: 'น้ำดื่ม 600ml',
        price: 10.00,
        stock: 100,
        status: 'active'
      }

      const mockConnection = {
        beginTransaction: jest.fn(),
        execute: jest.fn()
          .mockResolvedValueOnce([{ insertId: 1 }]) // order insert
          .mockResolvedValueOnce([{ affectedRows: 1 }]) // order_items insert
          .mockResolvedValueOnce([{ affectedRows: 1 }]) // stock update
          .mockResolvedValueOnce([{ insertId: 1 }]), // stock_movements insert
        commit: jest.fn(),
        rollback: jest.fn(),
        release: jest.fn()
      }

      db.query.mockResolvedValue([[mockProduct]])
      db.getConnection.mockResolvedValue(mockConnection)

      const result = await orderService.createOrder(orderData, 1)

      expect(result).toHaveProperty('id', 1)
      expect(mockConnection.beginTransaction).toHaveBeenCalled()
      expect(mockConnection.commit).toHaveBeenCalled()
      expect(mockConnection.release).toHaveBeenCalled()
    })

    it('should throw error if product not found', async () => {
      const orderData = {
        items: [{ product_id: 999, quantity: 10 }],
        payment_method: 'cash'
      }

      db.query.mockResolvedValue([[]])

      await expect(orderService.createOrder(orderData, 1))
        .rejects.toThrow('Product not found')
    })

    it('should throw error if product is inactive', async () => {
      const orderData = {
        items: [{ product_id: 1, quantity: 10 }],
        payment_method: 'cash'
      }

      const mockProduct = {
        id: 1,
        status: 'inactive',
        stock: 100
      }

      db.query.mockResolvedValue([[mockProduct]])

      await expect(orderService.createOrder(orderData, 1))
        .rejects.toThrow('Product is not available')
    })

    it('should throw error if insufficient stock', async () => {
      const orderData = {
        items: [{ product_id: 1, quantity: 200 }],
        payment_method: 'cash'
      }

      const mockProduct = {
        id: 1,
        name: 'น้ำดื่ม',
        price: 10,
        stock: 100,
        status: 'active'
      }

      db.query.mockResolvedValue([[mockProduct]])

      await expect(orderService.createOrder(orderData, 1))
        .rejects.toThrow('Insufficient stock')
    })

    it('should rollback on error', async () => {
      const orderData = {
        items: [{ product_id: 1, quantity: 10 }],
        payment_method: 'cash'
      }

      const mockProduct = {
        id: 1,
        price: 10,
        stock: 100,
        status: 'active'
      }

      const mockConnection = {
        beginTransaction: jest.fn(),
        execute: jest.fn().mockRejectedValue(new Error('Database error')),
        rollback: jest.fn(),
        release: jest.fn()
      }

      db.query.mockResolvedValue([[mockProduct]])
      db.getConnection.mockResolvedValue(mockConnection)

      await expect(orderService.createOrder(orderData, 1))
        .rejects.toThrow('Database error')

      expect(mockConnection.rollback).toHaveBeenCalled()
      expect(mockConnection.release).toHaveBeenCalled()
    })

    it('should auto-generate order number', async () => {
      const orderData = {
        items: [{ product_id: 1, quantity: 10 }],
        payment_method: 'cash'
      }

      const mockProduct = {
        id: 1,
        price: 10,
        stock: 100,
        status: 'active'
      }

      const mockConnection = {
        beginTransaction: jest.fn(),
        execute: jest.fn()
          .mockResolvedValueOnce([{ insertId: 5 }])
          .mockResolvedValue([{ affectedRows: 1 }]),
        commit: jest.fn(),
        rollback: jest.fn(),
        release: jest.fn()
      }

      db.query.mockResolvedValue([[mockProduct]])
      db.getConnection.mockResolvedValue(mockConnection)

      const result = await orderService.createOrder(orderData, 1)

      expect(result.order_number).toMatch(/^ORD\d{11}$/)
    })
  })

  describe('updateOrderStatus', () => {
    it('should update order status', async () => {
      const mockOrder = {
        id: 1,
        status: 'pending'
      }

      db.query.mockResolvedValue([[mockOrder]])
      db.execute.mockResolvedValue([{ affectedRows: 1 }])

      const result = await orderService.updateOrderStatus(1, 'completed')

      expect(result).toHaveProperty('status', 'completed')
      expect(db.execute).toHaveBeenCalledWith(
        expect.stringContaining('UPDATE orders SET status'),
        ['completed', 1]
      )
    })

    it('should throw error if order not found', async () => {
      db.query.mockResolvedValue([[]])

      await expect(orderService.updateOrderStatus(999, 'completed'))
        .rejects.toThrow('Order not found')
    })

    it('should throw error if order already completed', async () => {
      const mockOrder = {
        id: 1,
        status: 'completed'
      }

      db.query.mockResolvedValue([[mockOrder]])

      await expect(orderService.updateOrderStatus(1, 'cancelled'))
        .rejects.toThrow('Cannot modify completed order')
    })
  })

  describe('cancelOrder', () => {
    it('should cancel order and restore stock', async () => {
      const mockOrder = {
        id: 1,
        status: 'pending'
      }

      const mockItems = [
        { product_id: 1, quantity: 10 }
      ]

      const mockConnection = {
        beginTransaction: jest.fn(),
        execute: jest.fn().mockResolvedValue([{ affectedRows: 1 }]),
        query: jest.fn().mockResolvedValue([mockItems]),
        commit: jest.fn(),
        rollback: jest.fn(),
        release: jest.fn()
      }

      db.query.mockResolvedValue([[mockOrder]])
      db.getConnection.mockResolvedValue(mockConnection)

      await orderService.cancelOrder(1)

      expect(mockConnection.beginTransaction).toHaveBeenCalled()
      expect(mockConnection.commit).toHaveBeenCalled()
      expect(mockConnection.execute).toHaveBeenCalledWith(
        expect.stringContaining('UPDATE orders SET status = ?'),
        expect.any(Array)
      )
    })

    it('should throw error if order not found', async () => {
      db.query.mockResolvedValue([[]])

      await expect(orderService.cancelOrder(999))
        .rejects.toThrow('Order not found')
    })

    it('should throw error if order already completed', async () => {
      const mockOrder = {
        id: 1,
        status: 'completed'
      }

      db.query.mockResolvedValue([[mockOrder]])

      await expect(orderService.cancelOrder(1))
        .rejects.toThrow('Cannot cancel completed order')
    })
  })

  describe('getOrderStats', () => {
    it('should return order statistics', async () => {
      const mockStats = {
        total_orders: 10,
        completed_orders: 8,
        pending_orders: 1,
        cancelled_orders: 1,
        total_amount: 5000.00
      }

      db.query.mockResolvedValue([[mockStats]])

      const result = await orderService.getOrderStats({
        date_from: '2025-10-01',
        date_to: '2025-10-16'
      })

      expect(result).toHaveProperty('total_orders', 10)
      expect(result).toHaveProperty('total_amount', 5000.00)
    })
  })
})
