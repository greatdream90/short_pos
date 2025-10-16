const db = require('../config/database');
const { paginate, paginationMeta } = require('../utils/helpers');

class ProductService {
  /**
   * Get all products with filters and pagination
   */
  async getProducts(filters = {}) {
    const { page, limit } = paginate(filters.page, filters.limit);
    
    let query = `
      SELECT p.*, c.name as category_name,
             (SELECT url FROM product_images WHERE product_id = p.id AND is_primary = true LIMIT 1) as primary_image
      FROM products p
      LEFT JOIN categories c ON p.category_id = c.id
      WHERE 1=1
    `;
    
    const params = [];

    // Apply filters
    if (filters.category_id) {
      query += ' AND p.category_id = ?';
      params.push(filters.category_id);
    }

    if (filters.status) {
      query += ' AND p.status = ?';
      params.push(filters.status);
    }

    if (filters.q) {
      query += ' AND (p.name LIKE ? OR p.sku LIKE ? OR p.description LIKE ?)';
      const searchTerm = `%${filters.q}%`;
      params.push(searchTerm, searchTerm, searchTerm);
    }

    // Get total count
    const countQuery = query.replace(/SELECT p\.\*.*?FROM/, 'SELECT COUNT(*) as total FROM');
    const [countResult] = await db.query(countQuery, params);
    const total = countResult.total;

    // Add sorting and pagination
    query += ' ORDER BY p.created_at DESC LIMIT ? OFFSET ?';
    params.push(limit, (page - 1) * limit);

    const products = await db.query(query, params);

    return {
      products,
      pagination: paginationMeta(total, page, limit)
    };
  }

  /**
   * Get product by ID
   */
  async getProductById(id) {
    const products = await db.query(
      `SELECT p.*, c.name as category_name
       FROM products p
       LEFT JOIN categories c ON p.category_id = c.id
       WHERE p.id = ?`,
      [id]
    );

    if (products.length === 0) {
      throw new Error('Product not found');
    }

    const product = products[0];

    // Get product images
    const images = await db.query(
      'SELECT id, url, is_primary FROM product_images WHERE product_id = ? ORDER BY is_primary DESC, id ASC',
      [id]
    );

    product.images = images;

    return product;
  }

  /**
   * Create product
   */
  async createProduct(data) {
    const { sku, name, description, category_id, price, cost, unit, stock, min_stock, status } = data;

    const result = await db.query(
      `INSERT INTO products (sku, name, description, category_id, price, cost, unit, stock, min_stock, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [sku, name, description, category_id, price, cost, unit, stock || 0, min_stock || 0, status || 'active']
    );

    return await this.getProductById(result.insertId);
  }

  /**
   * Update product
   */
  async updateProduct(id, data) {
    // Check if product exists
    await this.getProductById(id);

    const fields = [];
    const values = [];

    const allowedFields = ['sku', 'name', 'description', 'category_id', 'price', 'cost', 'unit', 'stock', 'min_stock', 'status'];

    allowedFields.forEach(field => {
      if (data[field] !== undefined) {
        fields.push(`${field} = ?`);
        values.push(data[field]);
      }
    });

    if (fields.length === 0) {
      throw new Error('No fields to update');
    }

    values.push(id);

    await db.query(
      `UPDATE products SET ${fields.join(', ')} WHERE id = ?`,
      values
    );

    return await this.getProductById(id);
  }

  /**
   * Delete product
   */
  async deleteProduct(id) {
    // Check if product exists
    await this.getProductById(id);

    // Check if product is used in any orders
    const orderItems = await db.query(
      'SELECT id FROM order_items WHERE product_id = ? LIMIT 1',
      [id]
    );

    if (orderItems.length > 0) {
      // Soft delete - set status to inactive
      await db.query('UPDATE products SET status = ? WHERE id = ?', ['inactive', id]);
      return { message: 'Product deactivated (has order history)' };
    }

    // Hard delete
    await db.query('DELETE FROM products WHERE id = ?', [id]);
    return { message: 'Product deleted successfully' };
  }

  /**
   * Update product status
   */
  async updateProductStatus(id, status) {
    // Check if product exists
    await this.getProductById(id);

    await db.query(
      'UPDATE products SET status = ? WHERE id = ?',
      [status, id]
    );

    return await this.getProductById(id);
  }

  /**
   * Update stock
   */
  async updateStock(productId, qty, type, reference = null, userId) {
    return await db.transaction(async (connection) => {
      // Lock product row for update
      const [product] = await connection.execute(
        'SELECT id, stock FROM products WHERE id = ? FOR UPDATE',
        [productId]
      );

      if (!product) {
        throw new Error('Product not found');
      }

      let newStock = product.stock;

      if (type === 'in' || type === 'adjustment') {
        newStock += qty;
      } else if (type === 'out') {
        newStock -= qty;
        if (newStock < 0) {
          throw new Error('Insufficient stock');
        }
      }

      // Update product stock
      await connection.execute(
        'UPDATE products SET stock = ? WHERE id = ?',
        [newStock, productId]
      );

      // Record stock movement
      await connection.execute(
        `INSERT INTO stock_movements (product_id, type, qty, reference_type, reference_id, created_by)
         VALUES (?, ?, ?, ?, ?, ?)`,
        [productId, type, qty, reference?.type, reference?.id, userId]
      );

      return { newStock };
    });
  }

  /**
   * Add product image
   */
  async addProductImage(productId, url, isPrimary = false) {
    // If this is primary, unset other primary images
    if (isPrimary) {
      await db.query(
        'UPDATE product_images SET is_primary = false WHERE product_id = ?',
        [productId]
      );
    }

    const result = await db.query(
      'INSERT INTO product_images (product_id, url, is_primary) VALUES (?, ?, ?)',
      [productId, url, isPrimary]
    );

    return {
      id: result.insertId,
      product_id: productId,
      url,
      is_primary: isPrimary
    };
  }

  /**
   * Delete product image
   */
  async deleteProductImage(imageId) {
    await db.query('DELETE FROM product_images WHERE id = ?', [imageId]);
    return { message: 'Image deleted successfully' };
  }
}

module.exports = new ProductService();
