const roleService = require('../services/roleService');
const { apiResponse } = require('../utils/response');
const logger = require('../config/logger');

class RoleController {
  /**
   * GET /roles
   * Get all roles
   */
  async getRoles(req, res, next) {
    try {
      const roles = await roleService.getRoles();
      
      return apiResponse(res, 200, true, roles, 'Roles retrieved');
    } catch (error) {
      logger.error('Get roles error:', error);
      return apiResponse(res, 500, false, null, error.message);
    }
  }
}

module.exports = new RoleController();
