const express = require('express');
const { body, param } = require('express-validator');
const orderController = require('../controllers/orderController');
const { validate } = require('../middleware/validator');
const { authMiddleware, requireRole } = require('../middleware/auth');

const router = express.Router();

// Validation rules
const createOrderValidation = [
  body('items')
    .isArray({ min: 1 }).withMessage('Order must have at least one item'),
  body('items.*.product_id')
    .isInt({ min: 1 }).withMessage('Invalid product ID'),
  body('items.*.qty')
    .isInt({ min: 1 }).withMessage('Quantity must be at least 1'),
  body('items.*.unit_price')
    .optional()
    .isFloat({ min: 0 }).withMessage('Unit price must be positive'),
  body('customer_name')
    .optional()
    .trim()
    .isLength({ max: 255 }).withMessage('Customer name too long'),
  body('customer_phone')
    .optional()
    .trim()
    .isLength({ max: 20 }).withMessage('Customer phone too long'),
  body('branch_id')
    .optional()
    .isInt({ min: 1 }).withMessage('Invalid branch ID'),
  body('notes')
    .optional()
    .trim()
];

const updateStatusValidation = [
  param('id')
    .isInt({ min: 1 }).withMessage('Invalid order ID'),
  body('status')
    .isIn(['pending', 'paid', 'completed', 'cancelled'])
    .withMessage('Invalid order status'),
  body('notes')
    .optional()
    .trim()
];

const orderIdValidation = [
  param('id')
    .isInt({ min: 1 }).withMessage('Invalid order ID')
];

// Routes
router.get(
  '/',
  authMiddleware,
  orderController.getOrders
);

router.get(
  '/stats',
  authMiddleware,
  orderController.getOrderStats
);

router.get(
  '/:id',
  authMiddleware,
  orderIdValidation,
  validate,
  orderController.getOrderById
);

router.post(
  '/',
  authMiddleware,
  createOrderValidation,
  validate,
  orderController.createOrder
);

router.patch(
  '/:id/status',
  authMiddleware,
  requireRole('admin', 'cashier'),
  updateStatusValidation,
  validate,
  orderController.updateOrderStatus
);

router.get(
  '/:id/print',
  authMiddleware,
  orderIdValidation,
  validate,
  orderController.printOrder
);

module.exports = router;
