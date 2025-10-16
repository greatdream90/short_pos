const db = require('../config/database');
const { generateOrderNumber, paginate, paginationMeta } = require('../utils/helpers');
const productService = require('./productService');

class OrderService {
  /**
   * Get all orders with filters and pagination
   */
  async getOrders(filters = {}) {
    const { page, limit } = paginate(filters.page, filters.limit);
    
    let query = `
      SELECT o.*, u.name as created_by_name, u.phone as created_by_phone,
             COUNT(oi.id) as item_count
      FROM orders o
      LEFT JOIN users u ON o.created_by = u.id
      LEFT JOIN order_items oi ON o.id = oi.order_id
      WHERE 1=1
    `;
    
    const params = [];

    // Apply filters
    if (filters.status) {
      query += ' AND o.status = ?';
      params.push(filters.status);
    }

    if (filters.created_by) {
      query += ' AND o.created_by = ?';
      params.push(filters.created_by);
    }

    if (filters.branch_id) {
      query += ' AND o.branch_id = ?';
      params.push(filters.branch_id);
    }

    if (filters.date_from) {
      query += ' AND DATE(o.created_at) >= ?';
      params.push(filters.date_from);
    }

    if (filters.date_to) {
      query += ' AND DATE(o.created_at) <= ?';
      params.push(filters.date_to);
    }

    if (filters.order_no) {
      query += ' AND o.order_no LIKE ?';
      params.push(`%${filters.order_no}%`);
    }

    // Group by
    query += ' GROUP BY o.id';

    // Get total count
    const countQuery = `SELECT COUNT(*) as total FROM (${query}) as subquery`;
    const [countResult] = await db.query(countQuery, params);
    const total = countResult.total;

    // Add sorting and pagination
    query += ' ORDER BY o.created_at DESC LIMIT ? OFFSET ?';
    params.push(limit, (page - 1) * limit);

    const orders = await db.query(query, params);

    return {
      orders,
      pagination: paginationMeta(total, page, limit)
    };
  }

  /**
   * Get order by ID
   */
  async getOrderById(id, connection = null) {
    const dbConn = connection || db;
    
    const orders = await (connection 
      ? connection.execute(
          `SELECT o.*, u.name as created_by_name, u.phone as created_by_phone
           FROM orders o
           LEFT JOIN users u ON o.created_by = u.id
           WHERE o.id = ?`,
          [id]
        ).then(([rows]) => rows)
      : db.query(
          `SELECT o.*, u.name as created_by_name, u.phone as created_by_phone
           FROM orders o
           LEFT JOIN users u ON o.created_by = u.id
           WHERE o.id = ?`,
          [id]
        )
    );

    if (orders.length === 0) {
      throw new Error('Order not found');
    }

    const order = orders[0];

    // Get order items
    const items = await (connection
      ? connection.execute(
          `SELECT oi.*, p.name as product_name, p.unit
           FROM order_items oi
           LEFT JOIN products p ON oi.product_id = p.id
           WHERE oi.order_id = ?
           ORDER BY oi.id`,
          [id]
        ).then(([rows]) => rows)
      : db.query(
          `SELECT oi.*, p.name as product_name, p.unit
           FROM order_items oi
           LEFT JOIN products p ON oi.product_id = p.id
           WHERE oi.order_id = ?
           ORDER BY oi.id`,
          [id]
        )
    );

    order.items = items;

    return order;
  }

  /**
   * Create order
   */
  async createOrder(data, userId) {
    const { 
      items, 
      customer_name = null, 
      customer_phone = null, 
      branch_id = null, 
      notes = null 
    } = data;

    if (!items || items.length === 0) {
      throw new Error('Order must have at least one item');
    }

    return await db.transaction(async (connection) => {
      // Generate order number
      const orderNo = generateOrderNumber();

      // Calculate total
      let totalAmount = 0;
      const orderItems = [];

      for (const item of items) {
        // Get product info
        const [products] = await connection.execute(
          'SELECT id, sku, name, price, stock FROM products WHERE id = ? AND status = "active"',
          [item.product_id]
        );

        if (!products || products.length === 0) {
          throw new Error(`Product ${item.product_id} not found or inactive`);
        }

        const product = products[0];

        // Check stock
        if (product.stock < item.qty) {
          throw new Error(`Insufficient stock for ${product.name}. Available: ${product.stock}`);
        }

        const unitPrice = parseFloat(item.unit_price || product.price);
        const qty = parseInt(item.qty);
        const itemTotal = unitPrice * qty;
        totalAmount += itemTotal;

        orderItems.push({
          product_id: product.id,
          sku: product.sku,
          product_name: product.name,
          unit_price: unitPrice,
          qty: qty,
          total: itemTotal
        });
      }

      // Create order with status 'pending' (รอดำเนินการ)
      const [orderResult] = await connection.execute(
        `INSERT INTO orders (order_no, created_by, branch_id, customer_name, customer_phone, total_amount, notes, status)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [orderNo, userId, branch_id, customer_name, customer_phone, totalAmount, notes, 'pending']
      );

      const orderId = orderResult.insertId;

      // Create order items and update stock
      for (const item of orderItems) {
        // Insert order item
        await connection.execute(
          `INSERT INTO order_items (order_id, product_id, sku, product_name, unit_price, qty, total)
           VALUES (?, ?, ?, ?, ?, ?, ?)`,
          [orderId, item.product_id, item.sku, item.product_name, item.unit_price, item.qty, item.total]
        );

        // Update product stock
        await connection.execute(
          'UPDATE products SET stock = stock - ? WHERE id = ?',
          [item.qty, item.product_id]
        );

        // Record stock movement
        await connection.execute(
          `INSERT INTO stock_movements (product_id, type, qty, reference_type, reference_id, created_by, notes)
           VALUES (?, 'out', ?, 'order', ?, ?, ?)`,
          [item.product_id, item.qty, orderId, userId, null]
        );
      }

      return await this.getOrderById(orderId, connection);
    });
  }

  /**
   * Update order status
   */
  async updateOrderStatus(id, status, userId, notes = null) {
    // Validate status
    const validStatuses = ['pending', 'paid', 'completed', 'cancelled'];
    if (!validStatuses.includes(status)) {
      throw new Error('Invalid order status');
    }

    // Get current order
    const order = await this.getOrderById(id);

    // If cancelling, restore stock
    if (status === 'cancelled' && order.status !== 'cancelled') {
      await db.transaction(async (connection) => {
        // Update order status
        await connection.execute(
          'UPDATE orders SET status = ?, notes = ? WHERE id = ?',
          [status, notes || order.notes, id]
        );

        // Restore stock for each item
        for (const item of order.items) {
          await connection.execute(
            'UPDATE products SET stock = stock + ? WHERE id = ?',
            [item.qty, item.product_id]
          );

          // Record stock movement
          await connection.execute(
            `INSERT INTO stock_movements (product_id, type, qty, reference_type, reference_id, created_by, notes)
             VALUES (?, 'in', ?, 'order_cancel', ?, ?, ?)`,
            [item.product_id, item.qty, id, userId, 'Order cancelled - stock restored']
          );
        }
      });
    } else {
      // Just update status
      await db.query(
        'UPDATE orders SET status = ?, notes = ? WHERE id = ?',
        [status, notes || order.notes, id]
      );
    }

    return await this.getOrderById(id);
  }

  /**
   * Get order statistics
   */
  async getOrderStats(filters = {}) {
    let query = `
      SELECT 
        COUNT(*) as total_orders,
        SUM(CASE WHEN status = 'completed' THEN 1 ELSE 0 END) as completed_orders,
        SUM(CASE WHEN status = 'cancelled' THEN 1 ELSE 0 END) as cancelled_orders,
        SUM(CASE WHEN status = 'completed' THEN total_amount ELSE 0 END) as total_sales,
        AVG(CASE WHEN status = 'completed' THEN total_amount ELSE NULL END) as avg_order_value
      FROM orders
      WHERE 1=1
    `;

    const params = [];

    if (filters.date_from) {
      query += ' AND DATE(created_at) >= ?';
      params.push(filters.date_from);
    }

    if (filters.date_to) {
      query += ' AND DATE(created_at) <= ?';
      params.push(filters.date_to);
    }

    if (filters.created_by) {
      query += ' AND created_by = ?';
      params.push(filters.created_by);
    }

    const [stats] = await db.query(query, params);

    return stats;
  }
}

module.exports = new OrderService();
