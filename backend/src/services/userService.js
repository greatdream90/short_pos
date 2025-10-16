const db = require('../config/database');
const bcrypt = require('bcryptjs');
const logger = require('../config/logger');

class UserService {
  /**
   * Get all users with filters
   */
  async getUsers(filters = {}) {
    try {
      let query = `
        SELECT 
          u.id,
          u.name,
          u.email,
          u.phone,
          u.role_id,
          r.name as role_name,
          r.slug as role_slug,
          u.is_active,
          u.last_login,
          u.created_at,
          u.updated_at
        FROM users u
        LEFT JOIN roles r ON u.role_id = r.id
        WHERE 1=1
      `;
      
      const params = [];

      // Search filter
      if (filters.search) {
        query += ` AND (u.name LIKE ? OR u.email LIKE ? OR u.phone LIKE ?)`;
        const searchTerm = `%${filters.search}%`;
        params.push(searchTerm, searchTerm, searchTerm);
      }

      // Role filter
      if (filters.role) {
        query += ` AND u.role_id = ?`;
        params.push(filters.role);
      }

      // Status filter
      if (filters.status === 'active') {
        query += ` AND u.is_active = 1`;
      } else if (filters.status === 'inactive') {
        query += ` AND u.is_active = 0`;
      }

      query += ` ORDER BY u.created_at DESC`;

      const [users] = await db.execute(query, params);

      return users;
    } catch (error) {
      logger.error('Get users error:', error);
      throw error;
    }
  }

  /**
   * Get user by ID
   */
  async getUserById(id) {
    try {
      const [users] = await db.execute(
        `SELECT 
          u.id,
          u.name,
          u.email,
          u.phone,
          u.role_id,
          r.name as role_name,
          r.slug as role_slug,
          u.is_active,
          u.last_login,
          u.created_at,
          u.updated_at
        FROM users u
        LEFT JOIN roles r ON u.role_id = r.id
        WHERE u.id = ?`,
        [id]
      );

      if (users.length === 0) {
        throw new Error('User not found');
      }

      return users[0];
    } catch (error) {
      logger.error('Get user error:', error);
      throw error;
    }
  }

  /**
   * Create new user
   */
  async createUser(data) {
    try {
      const { name, email, phone, role_id, pin, is_active = true } = data;

      // Hash PIN
      const hashedPIN = await bcrypt.hash(pin || '0000', 10);

      const [result] = await db.execute(
        `INSERT INTO users (name, email, phone, role_id, pin_hash, is_active) 
         VALUES (?, ?, ?, ?, ?, ?)`,
        [name, email || null, phone || null, role_id, hashedPIN, is_active]
      );

      return await this.getUserById(result.insertId);
    } catch (error) {
      logger.error('Create user error:', error);
      if (error.code === 'ER_DUP_ENTRY') {
        throw new Error('Email or phone already exists');
      }
      throw error;
    }
  }

  /**
   * Update user
   */
  async updateUser(id, data) {
    try {
      const { name, email, phone, role_id, pin, is_active } = data;

      let query = 'UPDATE users SET name = ?, email = ?, phone = ?, role_id = ?, is_active = ?';
      let params = [name, email || null, phone || null, role_id, is_active];

      // Update PIN if provided
      if (pin) {
        const hashedPIN = await bcrypt.hash(pin, 10);
        query += ', pin_hash = ?';
        params.push(hashedPIN);
      }

      query += ' WHERE id = ?';
      params.push(id);

      const [result] = await db.execute(query, params);

      if (result.affectedRows === 0) {
        throw new Error('User not found');
      }

      return await this.getUserById(id);
    } catch (error) {
      logger.error('Update user error:', error);
      if (error.code === 'ER_DUP_ENTRY') {
        throw new Error('Email or phone already exists');
      }
      throw error;
    }
  }

  /**
   * Delete user
   */
  async deleteUser(id) {
    try {
      const [result] = await db.execute(
        'DELETE FROM users WHERE id = ?',
        [id]
      );

      if (result.affectedRows === 0) {
        throw new Error('User not found');
      }

      return { message: 'User deleted successfully' };
    } catch (error) {
      logger.error('Delete user error:', error);
      throw error;
    }
  }

  /**
   * Update user status
   */
  async updateUserStatus(id, is_active) {
    try {
      const [result] = await db.execute(
        'UPDATE users SET is_active = ? WHERE id = ?',
        [is_active, id]
      );

      if (result.affectedRows === 0) {
        throw new Error('User not found');
      }

      return await this.getUserById(id);
    } catch (error) {
      logger.error('Update user status error:', error);
      throw error;
    }
  }

  /**
   * Reset user PIN to default (0000)
   */
  async resetUserPIN(id) {
    try {
      const hashedPIN = await bcrypt.hash('0000', 10);
      
      const [result] = await db.execute(
        'UPDATE users SET pin_hash = ? WHERE id = ?',
        [hashedPIN, id]
      );

      if (result.affectedRows === 0) {
        throw new Error('User not found');
      }

      return { message: 'PIN reset to 0000 successfully' };
    } catch (error) {
      logger.error('Reset PIN error:', error);
      throw error;
    }
  }
}

module.exports = new UserService();
