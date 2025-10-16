const productService = require('../../src/services/productService')
const db = require('../../src/config/database')

describe('ProductService', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  describe('getAllProducts', () => {
    it('should return paginated products', async () => {
      const mockProducts = [
        {
          id: 1,
          sku: 'PRD001',
          name: 'น้ำดื่ม 600ml',
          price: 10.00,
          stock: 100,
          category_id: 1,
          category_name: 'อาหาร'
        }
      ]

      const mockCount = [{ total: 1 }]

      db.query
        .mockResolvedValueOnce([[mockProducts[0]]])
        .mockResolvedValueOnce([mockCount])

      const result = await productService.getAllProducts({
        page: 1,
        limit: 20
      })

      expect(result).toHaveProperty('data')
      expect(result).toHaveProperty('meta')
      expect(result.data).toHaveLength(1)
      expect(result.meta.total).toBe(1)
    })

    it('should filter products by category', async () => {
      db.query.mockResolvedValueOnce([[]]).mockResolvedValueOnce([[{ total: 0 }]])

      const result = await productService.getAllProducts({
        page: 1,
        limit: 20,
        category_id: 1
      })

      expect(db.query).toHaveBeenCalledWith(
        expect.stringContaining('category_id = ?'),
        expect.any(Array)
      )
    })

    it('should search products by name or SKU', async () => {
      db.query.mockResolvedValueOnce([[]]).mockResolvedValueOnce([[{ total: 0 }]])

      await productService.getAllProducts({
        page: 1,
        limit: 20,
        search: 'น้ำ'
      })

      expect(db.query).toHaveBeenCalledWith(
        expect.stringContaining('LIKE ?'),
        expect.any(Array)
      )
    })

    it('should filter by status', async () => {
      db.query.mockResolvedValueOnce([[]]).mockResolvedValueOnce([[{ total: 0 }]])

      await productService.getAllProducts({
        page: 1,
        limit: 20,
        status: 'active'
      })

      expect(db.query).toHaveBeenCalledWith(
        expect.stringContaining('status = ?'),
        expect.any(Array)
      )
    })

    it('should filter low stock products', async () => {
      db.query.mockResolvedValueOnce([[]]).mockResolvedValueOnce([[{ total: 0 }]])

      await productService.getAllProducts({
        page: 1,
        limit: 20,
        low_stock: true
      })

      expect(db.query).toHaveBeenCalledWith(
        expect.stringContaining('stock < min_stock'),
        expect.any(Array)
      )
    })
  })

  describe('getProductById', () => {
    it('should return product by ID', async () => {
      const mockProduct = {
        id: 1,
        sku: 'PRD001',
        name: 'น้ำดื่ม 600ml',
        price: 10.00,
        stock: 100
      }

      db.query.mockResolvedValue([[mockProduct]])

      const result = await productService.getProductById(1)

      expect(result).toHaveProperty('id', 1)
      expect(result).toHaveProperty('sku', 'PRD001')
    })

    it('should throw error if product not found', async () => {
      db.query.mockResolvedValue([[]])

      await expect(productService.getProductById(999))
        .rejects.toThrow('Product not found')
    })
  })

  describe('createProduct', () => {
    it('should create product successfully', async () => {
      const newProduct = {
        sku: 'PRD004',
        name: 'โค้ก 325ml',
        category_id: 1,
        price: 12.00,
        cost: 8.00,
        stock: 50,
        min_stock: 10,
        unit: 'ขวด',
        status: 'active'
      }

      db.execute.mockResolvedValue([{ insertId: 4 }])
      db.query.mockResolvedValue([[{ ...newProduct, id: 4 }]])

      const result = await productService.createProduct(newProduct)

      expect(result).toHaveProperty('id', 4)
      expect(result).toHaveProperty('sku', 'PRD004')
      expect(db.execute).toHaveBeenCalledWith(
        expect.stringContaining('INSERT INTO products'),
        expect.any(Array)
      )
    })

    it('should throw error if SKU already exists', async () => {
      const newProduct = {
        sku: 'PRD001',
        name: 'Duplicate',
        price: 10
      }

      db.execute.mockRejectedValue({ code: 'ER_DUP_ENTRY' })

      await expect(productService.createProduct(newProduct))
        .rejects.toThrow()
    })

    it('should validate cost <= price', async () => {
      const invalidProduct = {
        sku: 'PRD005',
        name: 'Invalid',
        price: 10.00,
        cost: 15.00,
        stock: 10
      }

      await expect(productService.createProduct(invalidProduct))
        .rejects.toThrow()
    })
  })

  describe('updateProduct', () => {
    it('should update product successfully', async () => {
      const updates = {
        price: 15.00,
        stock: 75
      }

      db.query.mockResolvedValue([[{ id: 1, sku: 'PRD001' }]])
      db.execute.mockResolvedValue([{ affectedRows: 1 }])

      const result = await productService.updateProduct(1, updates)

      expect(result).toHaveProperty('id', 1)
      expect(db.execute).toHaveBeenCalledWith(
        expect.stringContaining('UPDATE products'),
        expect.any(Array)
      )
    })

    it('should throw error if product not found', async () => {
      db.query.mockResolvedValue([[]])

      await expect(productService.updateProduct(999, { price: 10 }))
        .rejects.toThrow('Product not found')
    })
  })

  describe('deleteProduct', () => {
    it('should delete product successfully', async () => {
      db.query.mockResolvedValue([[{ id: 1 }]])
      db.execute.mockResolvedValue([{ affectedRows: 1 }])

      await productService.deleteProduct(1)

      expect(db.execute).toHaveBeenCalledWith(
        expect.stringContaining('DELETE FROM products'),
        [1]
      )
    })

    it('should throw error if product not found', async () => {
      db.query.mockResolvedValue([[]])

      await expect(productService.deleteProduct(999))
        .rejects.toThrow('Product not found')
    })

    it('should throw error if product is used in orders', async () => {
      db.query.mockResolvedValue([[{ id: 1 }]])
      db.execute.mockRejectedValue({ code: 'ER_ROW_IS_REFERENCED_2' })

      await expect(productService.deleteProduct(1))
        .rejects.toThrow()
    })
  })

  describe('updateStock', () => {
    it('should increase stock', async () => {
      const mockProduct = { id: 1, stock: 100, min_stock: 10 }
      
      db.query.mockResolvedValue([[mockProduct]])
      db.getConnection.mockResolvedValue({
        beginTransaction: jest.fn(),
        execute: jest.fn().mockResolvedValue([{ affectedRows: 1 }]),
        commit: jest.fn(),
        rollback: jest.fn(),
        release: jest.fn()
      })

      const result = await productService.updateStock(1, {
        quantity: 50,
        type: 'in',
        notes: 'รับสินค้าเข้า'
      })

      expect(result).toHaveProperty('old_stock', 100)
      expect(result).toHaveProperty('new_stock', 150)
    })

    it('should decrease stock', async () => {
      const mockProduct = { id: 1, stock: 100, min_stock: 10 }
      
      db.query.mockResolvedValue([[mockProduct]])
      db.getConnection.mockResolvedValue({
        beginTransaction: jest.fn(),
        execute: jest.fn().mockResolvedValue([{ affectedRows: 1 }]),
        commit: jest.fn(),
        rollback: jest.fn(),
        release: jest.fn()
      })

      const result = await productService.updateStock(1, {
        quantity: 30,
        type: 'out'
      })

      expect(result).toHaveProperty('old_stock', 100)
      expect(result).toHaveProperty('new_stock', 70)
    })

    it('should throw error if insufficient stock', async () => {
      const mockProduct = { id: 1, stock: 10, min_stock: 10 }
      
      db.query.mockResolvedValue([[mockProduct]])

      await expect(productService.updateStock(1, {
        quantity: 50,
        type: 'out'
      })).rejects.toThrow('Insufficient stock')
    })

    it('should adjust stock', async () => {
      const mockProduct = { id: 1, stock: 100, min_stock: 10 }
      
      db.query.mockResolvedValue([[mockProduct]])
      db.getConnection.mockResolvedValue({
        beginTransaction: jest.fn(),
        execute: jest.fn().mockResolvedValue([{ affectedRows: 1 }]),
        commit: jest.fn(),
        rollback: jest.fn(),
        release: jest.fn()
      })

      await productService.updateStock(1, {
        quantity: 80,
        type: 'adjustment'
      })

      expect(db.getConnection).toHaveBeenCalled()
    })
  })
})
