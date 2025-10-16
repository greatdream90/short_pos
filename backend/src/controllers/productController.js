const productService = require('../services/productService');
const { apiResponse } = require('../utils/response');
const logger = require('../config/logger');

class ProductController {
  /**
   * GET /products
   * Get all products with filters
   */
  async getProducts(req, res, next) {
    try {
      const filters = {
        page: req.query.page,
        limit: req.query.limit,
        category_id: req.query.category,
        status: req.query.status,
        q: req.query.q
      };

      const result = await productService.getProducts(filters);
      
      return apiResponse(res, 200, true, result, 'Products retrieved');
    } catch (error) {
      logger.error('Get products error:', error);
      return apiResponse(res, 500, false, null, error.message);
    }
  }

  /**
   * GET /products/:id
   * Get product by ID
   */
  async getProductById(req, res, next) {
    try {
      const product = await productService.getProductById(req.params.id);
      
      return apiResponse(res, 200, true, product, 'Product retrieved');
    } catch (error) {
      logger.error('Get product error:', error);
      const statusCode = error.message === 'Product not found' ? 404 : 500;
      return apiResponse(res, statusCode, false, null, error.message);
    }
  }

  /**
   * POST /admin/products
   * Create product
   */
  async createProduct(req, res, next) {
    try {
      const product = await productService.createProduct(req.body);
      
      return apiResponse(res, 201, true, product, 'Product created');
    } catch (error) {
      logger.error('Create product error:', error);
      return apiResponse(res, 400, false, null, error.message);
    }
  }

  /**
   * PUT /admin/products/:id
   * Update product
   */
  async updateProduct(req, res, next) {
    try {
      const product = await productService.updateProduct(req.params.id, req.body);
      
      return apiResponse(res, 200, true, product, 'Product updated');
    } catch (error) {
      logger.error('Update product error:', error);
      const statusCode = error.message === 'Product not found' ? 404 : 400;
      return apiResponse(res, statusCode, false, null, error.message);
    }
  }

  /**
   * DELETE /admin/products/:id
   * Delete product
   */
  async deleteProduct(req, res, next) {
    try {
      const result = await productService.deleteProduct(req.params.id);
      
      return apiResponse(res, 200, true, result, result.message);
    } catch (error) {
      logger.error('Delete product error:', error);
      const statusCode = error.message === 'Product not found' ? 404 : 400;
      return apiResponse(res, statusCode, false, null, error.message);
    }
  }

  /**
   * PATCH /admin/products/:id/status
   * Update product status
   */
  async updateProductStatus(req, res, next) {
    try {
      const { status } = req.body;
      const product = await productService.updateProductStatus(req.params.id, status);
      
      return apiResponse(res, 200, true, product, 'Product status updated');
    } catch (error) {
      logger.error('Update product status error:', error);
      const statusCode = error.message === 'Product not found' ? 404 : 400;
      return apiResponse(res, statusCode, false, null, error.message);
    }
  }

  /**
   * POST /admin/products/:id/images
   * Add product image
   */
  async addProductImage(req, res, next) {
    try {
      const { url, is_primary } = req.body;
      
      const image = await productService.addProductImage(
        req.params.id,
        url,
        is_primary
      );
      
      return apiResponse(res, 201, true, image, 'Image added');
    } catch (error) {
      logger.error('Add product image error:', error);
      return apiResponse(res, 400, false, null, error.message);
    }
  }

  /**
   * DELETE /admin/products/images/:id
   * Delete product image
   */
  async deleteProductImage(req, res, next) {
    try {
      const result = await productService.deleteProductImage(req.params.id);
      
      return apiResponse(res, 200, true, result, result.message);
    } catch (error) {
      logger.error('Delete product image error:', error);
      return apiResponse(res, 400, false, null, error.message);
    }
  }
}

module.exports = new ProductController();
