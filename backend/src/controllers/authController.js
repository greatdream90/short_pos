const authService = require('../services/authService');
const { apiResponse } = require('../utils/response');
const logger = require('../config/logger');

class AuthController {
  /**
   * POST /auth/request-login
   * Request login with phone number
   */
  async requestLogin(req, res, next) {
    try {
      const { phone } = req.body;

      const result = await authService.requestLogin(phone);
      
      return apiResponse(res, 200, true, result, 'Phone verified');
    } catch (error) {
      logger.error('Request login error:', error);
      return apiResponse(res, 400, false, null, error.message);
    }
  }

  /**
   * POST /auth/login
   * Login with phone and PIN
   */
  async login(req, res, next) {
    try {
      const { phone, pin } = req.body;

      const result = await authService.login(phone, pin);
      
      return apiResponse(res, 200, true, result, 'Login successful');
    } catch (error) {
      logger.error('Login error:', error);
      return apiResponse(res, 401, false, null, error.message);
    }
  }

  /**
   * POST /auth/refresh
   * Refresh access token
   */
  async refreshToken(req, res, next) {
    try {
      const { refresh_token } = req.body;

      const result = await authService.refreshToken(refresh_token);
      
      return apiResponse(res, 200, true, result, 'Token refreshed');
    } catch (error) {
      logger.error('Refresh token error:', error);
      return apiResponse(res, 401, false, null, error.message);
    }
  }

  /**
   * POST /auth/logout
   * Logout user
   */
  async logout(req, res, next) {
    try {
      const { refresh_token } = req.body;

      const result = await authService.logout(refresh_token);
      
      return apiResponse(res, 200, true, result, 'Logout successful');
    } catch (error) {
      logger.error('Logout error:', error);
      return apiResponse(res, 400, false, null, error.message);
    }
  }

  /**
   * POST /auth/change-pin
   * Change user PIN
   */
  async changePin(req, res, next) {
    try {
      const { old_pin, new_pin } = req.body;
      const userId = req.user.id;

      const result = await authService.changePin(userId, old_pin, new_pin);
      
      return apiResponse(res, 200, true, result, 'PIN changed successfully');
    } catch (error) {
      logger.error('Change PIN error:', error);
      return apiResponse(res, 400, false, null, error.message);
    }
  }

  /**
   * GET /auth/me
   * Get current user info
   */
  async getMe(req, res, next) {
    try {
      return apiResponse(res, 200, true, req.user, 'User info retrieved');
    } catch (error) {
      logger.error('Get me error:', error);
      return apiResponse(res, 400, false, null, error.message);
    }
  }
}

module.exports = new AuthController();
