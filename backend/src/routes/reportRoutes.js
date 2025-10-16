const express = require('express');
const { query } = require('express-validator');
const reportController = require('../controllers/reportController');
const { validate } = require('../middleware/validator');
const { authMiddleware, requireRole } = require('../middleware/auth');

const router = express.Router();

// Validation rules
const dateRangeValidation = [
  query('dateFrom')
    .optional()
    .isISO8601().withMessage('Invalid start date format'),
  query('dateTo')
    .optional()
    .isISO8601().withMessage('Invalid end date format')
];

// Routes - Admin only
router.get(
  '/',
  authMiddleware,
  requireRole('admin'),
  dateRangeValidation,
  validate,
  reportController.getReports
);

router.get(
  '/sales',
  authMiddleware,
  requireRole('admin'),
  dateRangeValidation,
  validate,
  reportController.getSalesSummary
);

router.get(
  '/products',
  authMiddleware,
  requireRole('admin'),
  dateRangeValidation,
  validate,
  reportController.getProductReport
);

module.exports = router;
