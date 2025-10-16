# Error Handling & Logging Guide

## 📚 Overview

Short POS ใช้ระบบ Error Handling และ Logging ที่ครบถ้วนเพื่อให้การ debug และ monitor ระบบทำได้ง่ายขึ้น

---

## 🔴 Error Handling

### AppError Class

ใช้สำหรับสร้าง custom errors ที่มี context เพิ่มเติม:

```javascript
const { AppError } = require('../middleware/errorHandler');

// Basic usage
throw new AppError('User not found', 404);

// With error code
throw new AppError('Invalid credentials', 401, 'AUTH_FAILED');

// With additional details
throw new AppError('Validation failed', 422, 'VALIDATION_ERROR', {
  field: 'email',
  reason: 'Invalid format'
});
```

### Async Handler

ใช้ wrap async functions เพื่อจับ errors อัตโนมัติ:

```javascript
const { asyncHandler } = require('../middleware/errorHandler');

// Before (manual try-catch)
exports.getUser = async (req, res, next) => {
  try {
    const user = await userService.getById(req.params.id);
    res.json({ success: true, data: user });
  } catch (error) {
    next(error);
  }
};

// After (with asyncHandler)
exports.getUser = asyncHandler(async (req, res) => {
  const user = await userService.getById(req.params.id);
  res.json({ success: true, data: user });
});
```

### Common Error Patterns

```javascript
const { AppError, asyncHandler } = require('../middleware/errorHandler');

// 1. Not Found
if (!product) {
  throw new AppError('Product not found', 404, 'PRODUCT_NOT_FOUND');
}

// 2. Unauthorized
if (!user) {
  throw new AppError('Authentication required', 401, 'UNAUTHORIZED');
}

// 3. Forbidden
if (user.role !== 'admin') {
  throw new AppError('Access denied', 403, 'FORBIDDEN');
}

// 4. Validation Error
if (!isValidPhone(phone)) {
  throw new AppError('Invalid phone number', 422, 'INVALID_PHONE', {
    field: 'phone',
    value: phone,
    expected: '10 digits'
  });
}

// 5. Business Logic Error
if (product.stock < quantity) {
  throw new AppError(
    `Insufficient stock. Available: ${product.stock}, Requested: ${quantity}`,
    400,
    'INSUFFICIENT_STOCK',
    { available: product.stock, requested: quantity }
  );
}

// 6. Duplicate Entry
if (existingUser) {
  throw new AppError(
    'Phone number already registered',
    409,
    'DUPLICATE_PHONE',
    { phone }
  );
}
```

### Database Error Handling

Errors จาก MySQL จะถูก transform อัตโนมัติ:

| MySQL Error Code | HTTP Status | Message |
|------------------|-------------|---------|
| ER_DUP_ENTRY | 409 | "Field already exists" |
| ER_NO_REFERENCED_ROW_2 | 400 | "Referenced record not found" |
| ER_ROW_IS_REFERENCED_2 | 400 | "Cannot delete referenced record" |
| ER_BAD_FIELD_ERROR | 400 | "Invalid database field" |
| ECONNREFUSED | 503 | "Database connection failed" |

---

## 📝 Logging

### Log Levels

```javascript
const logger = require('../config/logger');

// ERROR - ข้อผิดพลาดที่ต้องแก้ไข
logger.error('Payment processing failed', { orderId: 123, amount: 500 });

// WARN - สิ่งผิดปกติที่ควรระวัง
logger.warn('Low stock alert', { productId: 5, stock: 2, minStock: 10 });

// INFO - เหตุการณ์สำคัญทั่วไป
logger.info('Order created', { orderId: 123, userId: 1, total: 500 });

// DEBUG - ข้อมูลสำหรับ debug (development only)
logger.debug('Database query executed', { query: 'SELECT...', duration: 15 });
```

### Structured Logging

#### 1. HTTP Request/Response

```javascript
const logger = require('../config/logger');

// Log incoming request
app.use((req, res, next) => {
  const startTime = Date.now();
  
  logger.logRequest(req);
  
  res.on('finish', () => {
    const duration = Date.now() - startTime;
    logger.logResponse(req, res, duration);
  });
  
  next();
});
```

#### 2. Authentication Events

```javascript
const logger = require('../config/logger');

// Successful login
logger.logAuth('login', user.id, true, {
  phone: user.phone,
  role: user.role.name
});

// Failed login
logger.logAuth('login', null, false, {
  phone: req.body.phone,
  reason: 'Invalid PIN',
  attempts: loginAttempts
});

// PIN change
logger.logAuth('change_pin', user.id, true);

// Logout
logger.logAuth('logout', user.id, true);
```

#### 3. Business Events

```javascript
const logger = require('../config/logger');

// Order created
logger.logBusinessEvent('order_created', {
  orderId: order.id,
  orderNumber: order.order_number,
  userId: req.user.id,
  total: order.total_amount,
  itemsCount: order.items.length
});

// Product stock updated
logger.logBusinessEvent('stock_updated', {
  productId: product.id,
  sku: product.sku,
  oldStock: oldStock,
  newStock: newStock,
  type: 'in',
  quantity: 50
});

// Low stock alert
logger.logBusinessEvent('low_stock_alert', {
  productId: product.id,
  sku: product.sku,
  currentStock: product.stock,
  minStock: product.min_stock
});
```

#### 4. Database Queries (Debug)

```javascript
const logger = require('../config/logger');

// Log slow queries
const startTime = Date.now();
const result = await db.query(sql, params);
const duration = Date.now() - startTime;

if (duration > 1000) { // Slow query threshold
  logger.logDbQuery(sql, params, duration);
}
```

#### 5. Custom Error Logging

```javascript
const logger = require('../config/logger');

try {
  await paymentGateway.charge(amount);
} catch (error) {
  logger.logError(error, req, {
    action: 'payment_charge',
    orderId: order.id,
    amount: amount,
    gateway: 'stripe'
  });
  throw error;
}
```

---

## 📂 Log Files

### Location
```
backend/logs/
├── combined.log    # All logs (info, warn, error, debug)
├── error.log       # Error logs only
├── access.log      # HTTP access logs
└── debug.log       # Debug logs (development only)
```

### Log Rotation
- **Max File Size:** 5 MB
- **Max Files:** 5 (error/combined), 3 (debug)
- **Rotation:** Automatic when size limit reached

### Log Format

**Console (Development):**
```
2025-10-16 10:30:45 [INFO]: Order created
{
  "orderId": 123,
  "userId": 1,
  "total": 500
}
```

**File (JSON):**
```json
{
  "timestamp": "2025-10-16 10:30:45",
  "level": "info",
  "message": "Order created",
  "orderId": 123,
  "userId": 1,
  "total": 500,
  "service": "short-pos-backend",
  "environment": "production"
}
```

---

## 🎯 Best Practices

### DO ✅

```javascript
// 1. Use specific error messages
throw new AppError('Product SKU "ABC123" already exists', 409);

// 2. Include relevant context
logger.error('Payment failed', {
  orderId: order.id,
  amount: order.total,
  paymentMethod: order.payment_method,
  error: error.message
});

// 3. Log business-critical events
logger.logBusinessEvent('high_value_order', {
  orderId: order.id,
  total: order.total_amount
});

// 4. Use asyncHandler for route handlers
router.post('/orders', asyncHandler(async (req, res) => {
  // Your code here
}));
```

### DON'T ❌

```javascript
// 1. Don't use generic error messages
throw new Error('Error'); // ❌ Too vague

// 2. Don't log sensitive data
logger.info('User logged in', {
  password: user.password  // ❌ Never log passwords
});

// 3. Don't ignore errors silently
try {
  await someOperation();
} catch (error) {
  // ❌ Silent failure
}

// 4. Don't use console.log in production
console.log('Debug info'); // ❌ Use logger instead
```

---

## 🔍 Monitoring & Debugging

### Finding Errors

```bash
# Show recent errors
tail -f logs/error.log

# Search for specific error
grep "INSUFFICIENT_STOCK" logs/error.log

# Count errors by type
grep -o '"code":"[^"]*"' logs/error.log | sort | uniq -c

# Show errors from specific user
grep '"userId":1' logs/error.log | jq .
```

### Performance Monitoring

```bash
# Find slow queries
grep "Database Query" logs/debug.log | grep -E "duration.*[0-9]{4,}ms"

# API response times
grep "HTTP Response" logs/combined.log | grep -E "responseTime.*[0-9]{4,}ms"
```

### Security Audit

```bash
# Failed login attempts
grep '"action":"login"' logs/combined.log | grep '"success":false'

# Unauthorized access attempts
grep "UNAUTHORIZED\|FORBIDDEN" logs/error.log
```

---

## 📊 Example Service Implementation

```javascript
const { AppError, asyncHandler } = require('../middleware/errorHandler');
const logger = require('../config/logger');

class ProductService {
  async createProduct(productData, userId) {
    logger.debug('Creating product', { productData, userId });

    // Validate
    if (!productData.sku) {
      throw new AppError('SKU is required', 422, 'MISSING_SKU');
    }

    // Check duplicate
    const existing = await this.getBySku(productData.sku);
    if (existing) {
      logger.warn('Duplicate SKU attempt', { sku: productData.sku, userId });
      throw new AppError(
        `Product with SKU "${productData.sku}" already exists`,
        409,
        'DUPLICATE_SKU'
      );
    }

    try {
      const product = await db.query('INSERT INTO products...', [productData]);
      
      logger.logBusinessEvent('product_created', {
        productId: product.id,
        sku: product.sku,
        name: product.name,
        userId
      });

      return product;
    } catch (error) {
      logger.logError(error, null, {
        action: 'create_product',
        productData,
        userId
      });
      throw error;
    }
  }

  async updateStock(productId, quantity, type, userId) {
    const product = await this.getById(productId);
    
    if (!product) {
      throw new AppError('Product not found', 404, 'PRODUCT_NOT_FOUND');
    }

    const oldStock = product.stock;
    let newStock;

    if (type === 'in') {
      newStock = oldStock + quantity;
    } else if (type === 'out') {
      if (oldStock < quantity) {
        throw new AppError(
          `Insufficient stock. Available: ${oldStock}, Requested: ${quantity}`,
          400,
          'INSUFFICIENT_STOCK',
          { available: oldStock, requested: quantity }
        );
      }
      newStock = oldStock - quantity;
    }

    await db.query('UPDATE products SET stock = ? WHERE id = ?', [newStock, productId]);

    logger.logBusinessEvent('stock_updated', {
      productId,
      sku: product.sku,
      oldStock,
      newStock,
      quantity,
      type,
      userId
    });

    // Low stock alert
    if (newStock < product.min_stock) {
      logger.warn('Low stock detected', {
        productId,
        sku: product.sku,
        stock: newStock,
        minStock: product.min_stock
      });
    }

    return { oldStock, newStock };
  }
}

module.exports = new ProductService();
```

---

## 🚀 Environment Configuration

**.env**
```env
# Logging
LOG_LEVEL=debug          # debug | info | warn | error
NODE_ENV=development     # development | production | test
```

**Production Settings:**
- `LOG_LEVEL=info` (exclude debug logs)
- `NODE_ENV=production` (hide stack traces)
- Errors sanitized for security

---

## 📖 References

- [Winston Documentation](https://github.com/winstonjs/winston)
- [Express Error Handling](https://expressjs.com/en/guide/error-handling.html)
- [Error Handling Best Practices](https://www.joyent.com/node-js/production/design/errors)

---

**Last Updated:** October 16, 2025  
**Version:** 1.0.0
