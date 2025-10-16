const express = require('express');
const { body, param } = require('express-validator');
const productController = require('../controllers/productController');
const { validate } = require('../middleware/validator');
const { authMiddleware, requireRole } = require('../middleware/auth');

const router = express.Router();

// Validation rules
const createProductValidation = [
  body('sku')
    .trim()
    .notEmpty().withMessage('SKU is required'),
  body('name')
    .trim()
    .notEmpty().withMessage('Product name is required')
    .isLength({ max: 255 }).withMessage('Name too long'),
  body('category_id')
    .optional()
    .isInt({ min: 1 }).withMessage('Invalid category ID'),
  body('price')
    .isFloat({ min: 0 }).withMessage('Price must be a positive number'),
  body('cost')
    .optional()
    .isFloat({ min: 0 }).withMessage('Cost must be a positive number'),
  body('unit')
    .optional()
    .trim()
    .isLength({ max: 50 }).withMessage('Unit too long'),
  body('stock')
    .optional()
    .isInt({ min: 0 }).withMessage('Stock must be a positive integer'),
  body('min_stock')
    .optional()
    .isInt({ min: 0 }).withMessage('Min stock must be a positive integer'),
  body('status')
    .optional()
    .isIn(['active', 'inactive']).withMessage('Invalid status')
];

const updateProductValidation = [
  param('id')
    .isInt({ min: 1 }).withMessage('Invalid product ID'),
  ...createProductValidation.map(rule => rule.optional())
];

const productIdValidation = [
  param('id')
    .isInt({ min: 1 }).withMessage('Invalid product ID')
];

const addImageValidation = [
  param('id')
    .isInt({ min: 1 }).withMessage('Invalid product ID'),
  body('url')
    .trim()
    .notEmpty().withMessage('Image URL is required')
    .isURL().withMessage('Invalid URL'),
  body('is_primary')
    .optional()
    .isBoolean().withMessage('is_primary must be boolean')
];

// Public routes (with auth but all roles)
router.get(
  '/',
  authMiddleware,
  productController.getProducts
);

router.get(
  '/:id',
  authMiddleware,
  productIdValidation,
  validate,
  productController.getProductById
);

// Admin only routes
router.post(
  '/',
  authMiddleware,
  requireRole('admin', 'manager'),
  createProductValidation,
  validate,
  productController.createProduct
);

router.put(
  '/:id',
  authMiddleware,
  requireRole('admin', 'manager'),
  updateProductValidation,
  validate,
  productController.updateProduct
);

router.delete(
  '/:id',
  authMiddleware,
  requireRole('admin', 'manager'),
  productIdValidation,
  validate,
  productController.deleteProduct
);

router.patch(
  '/:id/status',
  authMiddleware,
  requireRole('admin', 'manager'),
  param('id').isInt({ min: 1 }).withMessage('Invalid product ID'),
  body('status').isIn(['active', 'inactive']).withMessage('Invalid status'),
  validate,
  productController.updateProductStatus
);

router.post(
  '/:id/images',
  authMiddleware,
  requireRole('admin', 'manager'),
  addImageValidation,
  validate,
  productController.addProductImage
);

router.delete(
  '/images/:id',
  authMiddleware,
  requireRole('admin', 'manager'),
  param('id').isInt({ min: 1 }).withMessage('Invalid image ID'),
  validate,
  productController.deleteProductImage
);

module.exports = router;
