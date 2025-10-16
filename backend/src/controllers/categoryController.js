const categoryService = require('../services/categoryService');
const { apiResponse } = require('../utils/response');
const logger = require('../config/logger');

class CategoryController {
  /**
   * GET /categories
   * Get all categories
   */
  async getCategories(req, res, next) {
    try {
      const categories = await categoryService.getCategories();
      
      return apiResponse(res, 200, true, categories, 'Categories retrieved');
    } catch (error) {
      logger.error('Get categories error:', error);
      return apiResponse(res, 500, false, null, error.message);
    }
  }

  /**
   * GET /categories/:id
   * Get category by ID
   */
  async getCategoryById(req, res, next) {
    try {
      const category = await categoryService.getCategoryById(req.params.id);
      
      return apiResponse(res, 200, true, category, 'Category retrieved');
    } catch (error) {
      logger.error('Get category error:', error);
      const statusCode = error.message === 'Category not found' ? 404 : 500;
      return apiResponse(res, statusCode, false, null, error.message);
    }
  }

  /**
   * POST /categories
   * Create category
   */
  async createCategory(req, res, next) {
    try {
      const category = await categoryService.createCategory(req.body);
      
      return apiResponse(res, 201, true, category, 'Category created');
    } catch (error) {
      logger.error('Create category error:', error);
      return apiResponse(res, 400, false, null, error.message);
    }
  }

  /**
   * PUT /categories/:id
   * Update category
   */
  async updateCategory(req, res, next) {
    try {
      const category = await categoryService.updateCategory(req.params.id, req.body);
      
      return apiResponse(res, 200, true, category, 'Category updated');
    } catch (error) {
      logger.error('Update category error:', error);
      const statusCode = error.message === 'Category not found' ? 404 : 400;
      return apiResponse(res, statusCode, false, null, error.message);
    }
  }

  /**
   * DELETE /categories/:id
   * Delete category
   */
  async deleteCategory(req, res, next) {
    try {
      const result = await categoryService.deleteCategory(req.params.id);
      
      return apiResponse(res, 200, true, result, result.message);
    } catch (error) {
      logger.error('Delete category error:', error);
      const statusCode = error.message === 'Category not found' ? 404 : 400;
      return apiResponse(res, statusCode, false, null, error.message);
    }
  }
}

module.exports = new CategoryController();
