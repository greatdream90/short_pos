const db = require('../config/database');
const logger = require('../config/logger');

class RoleService {
  /**
   * Get all roles
   */
  async getRoles() {
    try {
      const [roles] = await db.execute(`
        SELECT id, name, slug, description
        FROM roles
        ORDER BY id ASC
      `);

      return roles;
    } catch (error) {
      logger.error('Get roles error:', error);
      throw error;
    }
  }
}

module.exports = new RoleService();
