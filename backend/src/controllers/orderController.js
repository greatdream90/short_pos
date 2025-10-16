const orderService = require('../services/orderService');
const { apiResponse } = require('../utils/response');
const logger = require('../config/logger');

class OrderController {
  /**
   * GET /orders
   * Get all orders with filters
   */
  async getOrders(req, res, next) {
    try {
      const filters = {
        page: req.query.page,
        limit: req.query.limit,
        status: req.query.status,
        created_by: req.query.created_by,
        branch_id: req.query.branch_id,
        date_from: req.query.date_from,
        date_to: req.query.date_to,
        order_no: req.query.order_no
      };

      const result = await orderService.getOrders(filters);
      
      return apiResponse(res, 200, true, result, 'Orders retrieved');
    } catch (error) {
      logger.error('Get orders error:', error);
      return apiResponse(res, 500, false, null, error.message);
    }
  }

  /**
   * GET /orders/:id
   * Get order by ID
   */
  async getOrderById(req, res, next) {
    try {
      const order = await orderService.getOrderById(req.params.id);
      
      return apiResponse(res, 200, true, order, 'Order retrieved');
    } catch (error) {
      logger.error('Get order error:', error);
      const statusCode = error.message === 'Order not found' ? 404 : 500;
      return apiResponse(res, statusCode, false, null, error.message);
    }
  }

  /**
   * POST /orders
   * Create order
   */
  async createOrder(req, res, next) {
    try {
      const order = await orderService.createOrder(req.body, req.user.id);
      
      // TODO: Emit WebSocket event for new order
      // io.to('backoffice').emit('new_order', order);
      
      return apiResponse(res, 201, true, order, 'Order created');
    } catch (error) {
      logger.error('Create order error:', error);
      return apiResponse(res, 400, false, null, error.message);
    }
  }

  /**
   * PATCH /orders/:id/status
   * Update order status
   */
  async updateOrderStatus(req, res, next) {
    try {
      const { status, notes } = req.body;
      
      const order = await orderService.updateOrderStatus(
        req.params.id,
        status,
        req.user.id,
        notes
      );
      
      // TODO: Emit WebSocket event for order update
      // io.emit('order_updated', order);
      
      return apiResponse(res, 200, true, order, 'Order status updated');
    } catch (error) {
      logger.error('Update order status error:', error);
      const statusCode = error.message === 'Order not found' ? 404 : 400;
      return apiResponse(res, statusCode, false, null, error.message);
    }
  }

  /**
   * GET /orders/stats
   * Get order statistics
   */
  async getOrderStats(req, res, next) {
    try {
      const filters = {
        date_from: req.query.date_from,
        date_to: req.query.date_to,
        created_by: req.query.created_by
      };

      const stats = await orderService.getOrderStats(filters);
      
      return apiResponse(res, 200, true, stats, 'Order stats retrieved');
    } catch (error) {
      logger.error('Get order stats error:', error);
      return apiResponse(res, 500, false, null, error.message);
    }
  }

  /**
   * GET /orders/:id/print
   * Generate printable order slip
   */
  async printOrder(req, res, next) {
    try {
      const order = await orderService.getOrderById(req.params.id);
      
      // TODO: Generate PDF using puppeteer or pdfkit
      // For now, return order data
      
      return apiResponse(res, 200, true, order, 'Order slip generated');
    } catch (error) {
      logger.error('Print order error:', error);
      return apiResponse(res, 500, false, null, error.message);
    }
  }
}

module.exports = new OrderController();
