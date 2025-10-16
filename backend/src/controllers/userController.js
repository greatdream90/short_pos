const userService = require('../services/userService');
const { apiResponse } = require('../utils/response');
const logger = require('../config/logger');

class UserController {
  /**
   * GET /users
   * Get all users with filters
   */
  async getUsers(req, res, next) {
    try {
      const filters = {
        search: req.query.search,
        role: req.query.role,
        status: req.query.status
      };

      const users = await userService.getUsers(filters);
      
      return apiResponse(res, 200, true, users, 'Users retrieved');
    } catch (error) {
      logger.error('Get users error:', error);
      return apiResponse(res, 500, false, null, error.message);
    }
  }

  /**
   * GET /users/:id
   * Get user by ID
   */
  async getUserById(req, res, next) {
    try {
      const user = await userService.getUserById(req.params.id);
      
      return apiResponse(res, 200, true, user, 'User retrieved');
    } catch (error) {
      logger.error('Get user error:', error);
      const statusCode = error.message === 'User not found' ? 404 : 500;
      return apiResponse(res, statusCode, false, null, error.message);
    }
  }

  /**
   * POST /users
   * Create user
   */
  async createUser(req, res, next) {
    try {
      const user = await userService.createUser(req.body);
      
      return apiResponse(res, 201, true, user, 'User created successfully');
    } catch (error) {
      logger.error('Create user error:', error);
      return apiResponse(res, 400, false, null, error.message);
    }
  }

  /**
   * PUT /users/:id
   * Update user
   */
  async updateUser(req, res, next) {
    try {
      const user = await userService.updateUser(req.params.id, req.body);
      
      return apiResponse(res, 200, true, user, 'User updated successfully');
    } catch (error) {
      logger.error('Update user error:', error);
      const statusCode = error.message === 'User not found' ? 404 : 400;
      return apiResponse(res, statusCode, false, null, error.message);
    }
  }

  /**
   * DELETE /users/:id
   * Delete user
   */
  async deleteUser(req, res, next) {
    try {
      const result = await userService.deleteUser(req.params.id);
      
      return apiResponse(res, 200, true, result, result.message);
    } catch (error) {
      logger.error('Delete user error:', error);
      const statusCode = error.message === 'User not found' ? 404 : 400;
      return apiResponse(res, statusCode, false, null, error.message);
    }
  }

  /**
   * PATCH /users/:id/status
   * Toggle user status
   */
  async updateUserStatus(req, res, next) {
    try {
      const { is_active } = req.body;
      const user = await userService.updateUserStatus(req.params.id, is_active);
      
      return apiResponse(res, 200, true, user, 'User status updated');
    } catch (error) {
      logger.error('Update user status error:', error);
      const statusCode = error.message === 'User not found' ? 404 : 400;
      return apiResponse(res, statusCode, false, null, error.message);
    }
  }

  /**
   * PATCH /users/:id/reset-pin
   * Reset user PIN to default
   */
  async resetUserPIN(req, res, next) {
    try {
      const result = await userService.resetUserPIN(req.params.id);
      
      return apiResponse(res, 200, true, result, 'PIN reset successfully');
    } catch (error) {
      logger.error('Reset PIN error:', error);
      const statusCode = error.message === 'User not found' ? 404 : 400;
      return apiResponse(res, statusCode, false, null, error.message);
    }
  }
}

module.exports = new UserController();
