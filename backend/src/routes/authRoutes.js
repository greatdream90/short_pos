const express = require('express');
const { body } = require('express-validator');
const authController = require('../controllers/authController');
const { validate } = require('../middleware/validator');
const { authMiddleware } = require('../middleware/auth');
const { authLimiter } = require('../middleware/rateLimiter');
const { isValidThaiPhone, isValidPIN } = require('../utils/helpers');

const router = express.Router();

// Validation rules
const requestLoginValidation = [
  body('phone')
    .trim()
    .notEmpty().withMessage('Phone is required')
    .custom(value => isValidThaiPhone(value)).withMessage('Invalid Thai phone number')
];

const loginValidation = [
  body('phone')
    .trim()
    .notEmpty().withMessage('Phone is required')
    .custom(value => isValidThaiPhone(value)).withMessage('Invalid Thai phone number'),
  body('pin')
    .trim()
    .notEmpty().withMessage('PIN is required')
    .custom(value => isValidPIN(value)).withMessage('PIN must be 6 digits')
];

const refreshTokenValidation = [
  body('refresh_token')
    .trim()
    .notEmpty().withMessage('Refresh token is required')
];

const changePinValidation = [
  body('old_pin')
    .trim()
    .notEmpty().withMessage('Old PIN is required')
    .custom(value => isValidPIN(value)).withMessage('Old PIN must be 6 digits'),
  body('new_pin')
    .trim()
    .notEmpty().withMessage('New PIN is required')
    .custom(value => isValidPIN(value)).withMessage('New PIN must be 6 digits')
    .custom((value, { req }) => value !== req.body.old_pin).withMessage('New PIN must be different from old PIN')
];

// Routes
router.post(
  '/request-login',
  authLimiter,
  requestLoginValidation,
  validate,
  authController.requestLogin
);

router.post(
  '/login',
  authLimiter,
  loginValidation,
  validate,
  authController.login
);

router.post(
  '/refresh',
  refreshTokenValidation,
  validate,
  authController.refreshToken
);

router.post(
  '/logout',
  refreshTokenValidation,
  validate,
  authController.logout
);

router.post(
  '/change-pin',
  authMiddleware,
  changePinValidation,
  validate,
  authController.changePin
);

router.get(
  '/me',
  authMiddleware,
  authController.getMe
);

module.exports = router;
