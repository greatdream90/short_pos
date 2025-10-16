const express = require('express');
const { body, param } = require('express-validator');
const categoryController = require('../controllers/categoryController');
const { validate } = require('../middleware/validator');
const { authMiddleware, requireRole } = require('../middleware/auth');

const router = express.Router();

// Validation rules
const createCategoryValidation = [
  body('name')
    .trim()
    .notEmpty().withMessage('Category name is required')
    .isLength({ max: 255 }).withMessage('Name too long'),
  body('description')
    .optional()
    .trim()
    .isLength({ max: 500 }).withMessage('Description too long'),
  body('is_active')
    .optional()
    .isBoolean().withMessage('is_active must be boolean')
];

const updateCategoryValidation = [
  param('id')
    .isInt({ min: 1 }).withMessage('Invalid category ID'),
  ...createCategoryValidation
];

const categoryIdValidation = [
  param('id')
    .isInt({ min: 1 }).withMessage('Invalid category ID')
];

// Routes
router.get(
  '/',
  authMiddleware,
  categoryController.getCategories
);

router.get(
  '/:id',
  authMiddleware,
  categoryIdValidation,
  validate,
  categoryController.getCategoryById
);

router.post(
  '/',
  authMiddleware,
  requireRole('admin'),
  createCategoryValidation,
  validate,
  categoryController.createCategory
);

router.put(
  '/:id',
  authMiddleware,
  requireRole('admin'),
  updateCategoryValidation,
  validate,
  categoryController.updateCategory
);

router.delete(
  '/:id',
  authMiddleware,
  requireRole('admin'),
  categoryIdValidation,
  validate,
  categoryController.deleteCategory
);

module.exports = router;
