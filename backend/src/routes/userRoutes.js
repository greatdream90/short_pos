const express = require('express');
const { body, param } = require('express-validator');
const userController = require('../controllers/userController');
const { validate } = require('../middleware/validator');
const { authMiddleware, requireRole } = require('../middleware/auth');

const router = express.Router();

// Validation rules
const createUserValidation = [
  body('name')
    .trim()
    .notEmpty().withMessage('Name is required')
    .isLength({ max: 255 }).withMessage('Name too long'),
  body('email')
    .optional()
    .trim()
    .isEmail().withMessage('Invalid email')
    .normalizeEmail(),
  body('phone')
    .optional()
    .trim()
    .matches(/^[0-9]{9,10}$/).withMessage('Invalid phone number'),
  body('role_id')
    .isInt({ min: 1 }).withMessage('Role ID is required'),
  body('pin')
    .trim()
    .matches(/^[0-9]{4}$/).withMessage('PIN must be 4 digits'),
  body('is_active')
    .optional()
    .isBoolean().withMessage('is_active must be boolean')
];

const updateUserValidation = [
  param('id')
    .isInt({ min: 1 }).withMessage('Invalid user ID'),
  body('name')
    .optional()
    .trim()
    .notEmpty().withMessage('Name cannot be empty')
    .isLength({ max: 255 }).withMessage('Name too long'),
  body('email')
    .optional()
    .trim()
    .isEmail().withMessage('Invalid email')
    .normalizeEmail(),
  body('phone')
    .optional()
    .trim()
    .matches(/^[0-9]{9,10}$/).withMessage('Invalid phone number'),
  body('role_id')
    .optional()
    .isInt({ min: 1 }).withMessage('Invalid role ID'),
  body('pin')
    .optional()
    .trim()
    .matches(/^[0-9]{4}$/).withMessage('PIN must be 4 digits'),
  body('is_active')
    .optional()
    .isBoolean().withMessage('is_active must be boolean')
];

const userIdValidation = [
  param('id')
    .isInt({ min: 1 }).withMessage('Invalid user ID')
];

const updateStatusValidation = [
  param('id')
    .isInt({ min: 1 }).withMessage('Invalid user ID'),
  body('is_active')
    .isBoolean().withMessage('is_active is required and must be boolean')
];

// Routes - All require admin role
router.get(
  '/',
  authMiddleware,
  requireRole('admin'),
  userController.getUsers
);

router.get(
  '/:id',
  authMiddleware,
  requireRole('admin'),
  userIdValidation,
  validate,
  userController.getUserById
);

router.post(
  '/',
  authMiddleware,
  requireRole('admin'),
  createUserValidation,
  validate,
  userController.createUser
);

router.put(
  '/:id',
  authMiddleware,
  requireRole('admin'),
  updateUserValidation,
  validate,
  userController.updateUser
);

router.delete(
  '/:id',
  authMiddleware,
  requireRole('admin'),
  userIdValidation,
  validate,
  userController.deleteUser
);

router.patch(
  '/:id/status',
  authMiddleware,
  requireRole('admin'),
  updateStatusValidation,
  validate,
  userController.updateUserStatus
);

router.patch(
  '/:id/reset-pin',
  authMiddleware,
  requireRole('admin'),
  userIdValidation,
  validate,
  userController.resetUserPIN
);

module.exports = router;
