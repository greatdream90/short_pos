const bcrypt = require('bcryptjs');
const db = require('../config/database');
const config = require('../config');
const logger = require('../config/logger');

const seedData = async () => {
  try {
    logger.info('🌱 Starting database seeding...');

    // Seed roles
    const roles = [
      { name: 'admin', description: 'System Administrator' },
      { name: 'manager', description: 'Store Manager' },
      { name: 'sales', description: 'Sales Staff' },
      { name: 'stock', description: 'Stock Manager' }
    ];

    logger.info('📝 Seeding roles...');
    for (const role of roles) {
      await db.query(
        'INSERT IGNORE INTO roles (name, description) VALUES (?, ?)',
        [role.name, role.description]
      );
    }

    // Get admin role ID
    const [adminRole] = await db.query('SELECT id FROM roles WHERE slug = ?', ['admin']);
    const [salesRole] = await db.query('SELECT id FROM roles WHERE slug = ? OR name = ?', ['cashier', 'sales']);

    // Seed default admin user
    const adminPin = '123456'; // Default PIN
    const hashedPin = await bcrypt.hash(adminPin, config.security.bcryptRounds);

    logger.info('📝 Seeding default admin user...');
    await db.query(
      `INSERT IGNORE INTO users (phone, name, pin, role_id, is_active) 
       VALUES (?, ?, ?, ?, ?)`,
      ['0899999999', 'Admin User', hashedPin, adminRole.id, true]
    );

    // Seed sample sales user
    const salesPin = '111111';
    const hashedSalesPin = await bcrypt.hash(salesPin, config.security.bcryptRounds);

    await db.query(
      `INSERT IGNORE INTO users (phone, name, pin, role_id, is_active) 
       VALUES (?, ?, ?, ?, ?)`,
      ['0811111111', 'Sales User', hashedSalesPin, salesRole.id, true]
    );

    // Seed categories
    logger.info('📝 Seeding categories...');
    const categories = [
      { name: 'อาหารและเครื่องดื่ม', description: 'Food & Beverage' },
      { name: 'เครื่องใช้ไฟฟ้า', description: 'Electronics' },
      { name: 'เครื่องใช้ในบ้าน', description: 'Household Items' },
      { name: 'เสื้อผ้าแฟชั่น', description: 'Fashion & Clothing' },
      { name: 'ของใช้ส่วนตัว', description: 'Personal Care' }
    ];

    for (const category of categories) {
      await db.query(
        'INSERT IGNORE INTO categories (name, description) VALUES (?, ?)',
        [category.name, category.description]
      );
    }

    // Seed sample products
    logger.info('📝 Seeding sample products...');
    const [foodCategory] = await db.query('SELECT id FROM categories WHERE name LIKE ?', ['%อาหาร%']);
    
    if (foodCategory) {
      const products = [
        {
          sku: 'PRD001',
          name: 'น้ำดื่ม 600ml',
          description: 'น้ำดื่มบริสุทธิ์ขนาด 600ml',
          category_id: foodCategory.id,
          price: 10.00,
          cost: 7.00,
          unit: 'ขวด',
          stock: 100
        },
        {
          sku: 'PRD002',
          name: 'มาม่า รสหมูสับ',
          description: 'บะหมี่กึ่งสำเร็จรูป รสหมูสับ',
          category_id: foodCategory.id,
          price: 7.00,
          cost: 5.00,
          unit: 'ซอง',
          stock: 200
        },
        {
          sku: 'PRD003',
          name: 'ข้าวสาร 5kg',
          description: 'ข้าวหอมมะลิคุณภาพดี',
          category_id: foodCategory.id,
          price: 180.00,
          cost: 150.00,
          unit: 'ถุง',
          stock: 50
        }
      ];

      for (const product of products) {
        await db.query(
          `INSERT IGNORE INTO products 
           (sku, name, description, category_id, price, cost, unit, stock, status) 
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            product.sku,
            product.name,
            product.description,
            product.category_id,
            product.price,
            product.cost,
            product.unit,
            product.stock,
            'active'
          ]
        );
      }
    }

    logger.info('✨ Database seeding completed successfully!');
    logger.info('');
    logger.info('📋 Default Credentials:');
    logger.info('   Admin - Phone: 0899999999, PIN: 123456');
    logger.info('   Sales - Phone: 0811111111, PIN: 111111');

  } catch (error) {
    logger.error('❌ Seeding failed:', error);
    throw error;
  }
};

// Run seeding if this file is executed directly
if (require.main === module) {
  seedData()
    .then(() => process.exit(0))
    .catch(() => process.exit(1));
}

module.exports = { seedData };
