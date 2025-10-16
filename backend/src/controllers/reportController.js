const reportService = require('../services/reportService');
const { apiResponse } = require('../utils/response');
const logger = require('../config/logger');

class ReportController {
  /**
   * GET /reports
   * Get comprehensive sales reports
   */
  async getReports(req, res, next) {
    try {
      const { dateFrom, dateTo } = req.query;

      const reports = await reportService.getReports(dateFrom, dateTo);
      
      return apiResponse(res, 200, true, reports, 'Reports retrieved');
    } catch (error) {
      logger.error('Get reports error:', error);
      return apiResponse(res, 500, false, null, error.message);
    }
  }

  /**
   * GET /reports/sales
   * Get sales summary
   */
  async getSalesSummary(req, res, next) {
    try {
      const { dateFrom, dateTo } = req.query;

      const summary = await reportService.getSalesSummary(dateFrom, dateTo);
      
      return apiResponse(res, 200, true, summary, 'Sales summary retrieved');
    } catch (error) {
      logger.error('Get sales summary error:', error);
      return apiResponse(res, 500, false, null, error.message);
    }
  }

  /**
   * GET /reports/products
   * Get product sales report
   */
  async getProductReport(req, res, next) {
    try {
      const { dateFrom, dateTo, limit } = req.query;

      const products = await reportService.getProductReport(dateFrom, dateTo, limit);
      
      return apiResponse(res, 200, true, products, 'Product report retrieved');
    } catch (error) {
      logger.error('Get product report error:', error);
      return apiResponse(res, 500, false, null, error.message);
    }
  }
}

module.exports = new ReportController();
