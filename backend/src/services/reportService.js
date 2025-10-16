const db = require('../config/database');
const logger = require('../config/logger');

class ReportService {
  /**
   * Get comprehensive reports with all data
   */
  async getReports(dateFrom, dateTo) {
    try {
      // Default to last 30 days if no dates provided
      if (!dateFrom || !dateTo) {
        const today = new Date();
        const thirtyDaysAgo = new Date(today);
        thirtyDaysAgo.setDate(today.getDate() - 30);
        
        dateFrom = dateFrom || thirtyDaysAgo.toISOString().split('T')[0];
        dateTo = dateTo || today.toISOString().split('T')[0];
      }

      const [stats, salesChart, topProducts, paymentMethods, salesByCategory, recentOrders] = await Promise.all([
        this.getStats(dateFrom, dateTo),
        this.getSalesChart(dateFrom, dateTo),
        this.getTopProducts(dateFrom, dateTo, 5),
        this.getPaymentMethods(dateFrom, dateTo),
        this.getSalesByCategory(dateFrom, dateTo),
        this.getRecentOrders(10)
      ]);

      return {
        stats,
        salesChart,
        topProducts,
        paymentMethods,
        salesByCategory,
        recentOrders
      };
    } catch (error) {
      logger.error('Get reports error:', error);
      throw error;
    }
  }

  /**
   * Get sales statistics
   */
  async getStats(dateFrom, dateTo) {
    try {
      const [rows] = await db.execute(`
        SELECT 
          COUNT(DISTINCT o.id) as totalOrders,
          COALESCE(SUM(o.total_amount), 0) as totalSales,
          COALESCE(SUM(oi.qty * (oi.unit_price - COALESCE(p.cost, 0))), 0) as profit,
          COALESCE(AVG(o.total_amount), 0) as avgOrderValue,
          COALESCE(AVG(order_items), 0) as itemsPerOrder
        FROM orders o
        LEFT JOIN (
          SELECT order_id, SUM(qty) as order_items
          FROM order_items
          GROUP BY order_id
        ) oi_count ON o.id = oi_count.order_id
        LEFT JOIN order_items oi ON o.id = oi.order_id
        LEFT JOIN products p ON oi.product_id = p.id
        WHERE o.created_at BETWEEN ? AND ?
          AND o.status IN ('completed', 'processing')
      `, [dateFrom, dateTo]);

      const stats = rows[0];
      
      // Calculate profit margin
      const profitMargin = stats.totalSales > 0 
        ? ((stats.profit / stats.totalSales) * 100).toFixed(2)
        : 0;

      // Count top products
      const [topProductsCount] = await db.execute(`
        SELECT COUNT(DISTINCT product_id) as count
        FROM order_items oi
        JOIN orders o ON oi.order_id = o.id
        WHERE o.created_at BETWEEN ? AND ?
          AND o.status IN ('completed', 'processing')
      `, [dateFrom, dateTo]);

      return {
        totalSales: parseFloat(stats.totalSales),
        totalOrders: parseInt(stats.totalOrders),
        profit: parseFloat(stats.profit),
        profitMargin: parseFloat(profitMargin),
        avgOrderValue: parseFloat(stats.avgOrderValue),
        itemsPerOrder: parseFloat(stats.itemsPerOrder).toFixed(1),
        topProducts: topProductsCount[0].count
      };
    } catch (error) {
      logger.error('Get stats error:', error);
      throw error;
    }
  }

  /**
   * Get daily sales chart data
   */
  async getSalesChart(dateFrom, dateTo) {
    try {
      const [rows] = await db.execute(`
        SELECT 
          DATE(created_at) as date,
          COALESCE(SUM(total_amount), 0) as amount
        FROM orders
        WHERE created_at BETWEEN ? AND ?
          AND status IN ('completed', 'processing')
        GROUP BY DATE(created_at)
        ORDER BY date ASC
      `, [dateFrom, dateTo]);

      // Format data for chart
      const maxAmount = Math.max(...rows.map(r => r.amount), 1);
      
      return rows.map(row => ({
        label: new Date(row.date).toLocaleDateString('th-TH', { day: '2-digit', month: 'short' }),
        amount: parseFloat(row.amount),
        height: `${(row.amount / maxAmount * 100)}%`
      }));
    } catch (error) {
      logger.error('Get sales chart error:', error);
      throw error;
    }
  }

  /**
   * Get top selling products
   */
  async getTopProducts(dateFrom, dateTo, limit = 5) {
    try {
      const [rows] = await db.execute(`
        SELECT 
          p.id,
          p.name,
          SUM(oi.qty) as qty,
          SUM(oi.qty * oi.unit_price) as revenue
        FROM order_items oi
        JOIN orders o ON oi.order_id = o.id
        JOIN products p ON oi.product_id = p.id
        WHERE o.created_at BETWEEN ? AND ?
          AND o.status IN ('completed', 'processing')
        GROUP BY p.id, p.name
        ORDER BY revenue DESC
        LIMIT ?
      `, [dateFrom, dateTo, limit]);

      return rows.map(row => ({
        id: row.id,
        name: row.name,
        qty: parseInt(row.qty),
        revenue: parseFloat(row.revenue)
      }));
    } catch (error) {
      logger.error('Get top products error:', error);
      throw error;
    }
  }

  /**
   * Get payment methods breakdown
   */
  async getPaymentMethods(dateFrom, dateTo) {
    try {
      const [rows] = await db.execute(`
        SELECT 
          payment_method as method,
          COUNT(*) as count,
          SUM(total_amount) as amount
        FROM orders
        WHERE created_at BETWEEN ? AND ?
          AND status IN ('completed', 'processing')
        GROUP BY payment_method
      `, [dateFrom, dateTo]);

      const total = rows.reduce((sum, row) => sum + parseFloat(row.amount), 0);

      const methodColors = {
        cash: 'bg-green-500',
        credit_card: 'bg-blue-500',
        debit_card: 'bg-indigo-500',
        bank_transfer: 'bg-purple-500',
        qr_code: 'bg-pink-500'
      };

      const methodLabels = {
        cash: 'เงินสด',
        credit_card: 'บัตรเครดิต',
        debit_card: 'บัตรเดบิต',
        bank_transfer: 'โอนเงิน',
        qr_code: 'QR Code'
      };

      return rows.map(row => ({
        method: row.method,
        label: methodLabels[row.method] || row.method,
        amount: parseFloat(row.amount),
        percentage: total > 0 ? ((row.amount / total) * 100).toFixed(1) : 0,
        color: methodColors[row.method] || 'bg-gray-500'
      }));
    } catch (error) {
      logger.error('Get payment methods error:', error);
      throw error;
    }
  }

  /**
   * Get sales by category
   */
  async getSalesByCategory(dateFrom, dateTo) {
    try {
      const [rows] = await db.execute(`
        SELECT 
          c.id,
          c.name,
          SUM(oi.qty * oi.unit_price) as revenue
        FROM order_items oi
        JOIN orders o ON oi.order_id = o.id
        JOIN products p ON oi.product_id = p.id
        JOIN categories c ON p.category_id = c.id
        WHERE o.created_at BETWEEN ? AND ?
          AND o.status IN ('completed', 'processing')
        GROUP BY c.id, c.name
        ORDER BY revenue DESC
      `, [dateFrom, dateTo]);

      const total = rows.reduce((sum, row) => sum + parseFloat(row.revenue), 0);

      const colors = [
        'bg-blue-500',
        'bg-green-500',
        'bg-purple-500',
        'bg-orange-500',
        'bg-pink-500',
        'bg-indigo-500'
      ];

      return rows.map((row, index) => ({
        id: row.id,
        name: row.name,
        revenue: parseFloat(row.revenue),
        percentage: total > 0 ? ((row.revenue / total) * 100).toFixed(1) : 0,
        color: colors[index % colors.length]
      }));
    } catch (error) {
      logger.error('Get sales by category error:', error);
      throw error;
    }
  }

  /**
   * Get recent orders
   */
  async getRecentOrders(limit = 10) {
    try {
      const [rows] = await db.execute(`
        SELECT 
          o.id,
          o.order_number,
          o.customer_name,
          o.customer_phone,
          o.payment_method,
          o.total_amount,
          o.created_at,
          COUNT(oi.id) as items_count
        FROM orders o
        LEFT JOIN order_items oi ON o.id = oi.order_id
        WHERE o.status IN ('completed', 'processing')
        GROUP BY o.id
        ORDER BY o.created_at DESC
        LIMIT ?
      `, [limit]);

      return rows.map(row => ({
        id: row.id,
        order_number: row.order_number,
        customer_name: row.customer_name,
        customer_phone: row.customer_phone,
        payment_method: row.payment_method,
        total_amount: parseFloat(row.total_amount),
        items_count: parseInt(row.items_count),
        created_at: row.created_at
      }));
    } catch (error) {
      logger.error('Get recent orders error:', error);
      throw error;
    }
  }

  /**
   * Get sales summary
   */
  async getSalesSummary(dateFrom, dateTo) {
    try {
      return await this.getStats(dateFrom, dateTo);
    } catch (error) {
      logger.error('Get sales summary error:', error);
      throw error;
    }
  }

  /**
   * Get product report
   */
  async getProductReport(dateFrom, dateTo, limit = 20) {
    try {
      return await this.getTopProducts(dateFrom, dateTo, limit);
    } catch (error) {
      logger.error('Get product report error:', error);
      throw error;
    }
  }
}

module.exports = new ReportService();
