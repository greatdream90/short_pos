const db = require('../config/database');
const logger = require('../config/logger');

class CategoryService {
  /**
   * Get all categories with product count
   */
  async getCategories() {
    try {
      const [categories] = await db.execute(`
        SELECT 
          c.*,
          COUNT(p.id) as product_count
        FROM categories c
        LEFT JOIN products p ON c.id = p.category_id
        GROUP BY c.id
        ORDER BY c.name ASC
      `);

      return categories;
    } catch (error) {
      logger.error('Get categories error:', error);
      throw error;
    }
  }

  /**
   * Get category by ID
   */
  async getCategoryById(id) {
    try {
      const [categories] = await db.execute(
        `SELECT 
          c.*,
          COUNT(p.id) as product_count
        FROM categories c
        LEFT JOIN products p ON c.id = p.category_id
        WHERE c.id = ?
        GROUP BY c.id`,
        [id]
      );

      if (categories.length === 0) {
        throw new Error('Category not found');
      }

      return categories[0];
    } catch (error) {
      logger.error('Get category error:', error);
      throw error;
    }
  }

  /**
   * Create new category
   */
  async createCategory(data) {
    try {
      const { name, description, is_active = true } = data;

      const [result] = await db.execute(
        `INSERT INTO categories (name, description, is_active) 
         VALUES (?, ?, ?)`,
        [name, description || null, is_active]
      );

      return await this.getCategoryById(result.insertId);
    } catch (error) {
      logger.error('Create category error:', error);
      throw error;
    }
  }

  /**
   * Update category
   */
  async updateCategory(id, data) {
    try {
      const { name, description, is_active } = data;

      const [result] = await db.execute(
        `UPDATE categories 
         SET name = ?, description = ?, is_active = ?
         WHERE id = ?`,
        [name, description || null, is_active, id]
      );

      if (result.affectedRows === 0) {
        throw new Error('Category not found');
      }

      return await this.getCategoryById(id);
    } catch (error) {
      logger.error('Update category error:', error);
      throw error;
    }
  }

  /**
   * Delete category
   */
  async deleteCategory(id) {
    try {
      // Check if category has products
      const category = await this.getCategoryById(id);
      
      if (category.product_count > 0) {
        throw new Error('Cannot delete category with existing products');
      }

      const [result] = await db.execute(
        'DELETE FROM categories WHERE id = ?',
        [id]
      );

      if (result.affectedRows === 0) {
        throw new Error('Category not found');
      }

      return { message: 'Category deleted successfully' };
    } catch (error) {
      logger.error('Delete category error:', error);
      throw error;
    }
  }
}

module.exports = new CategoryService();
