const express = require('express');
const roleController = require('../controllers/roleController');
const { authMiddleware } = require('../middleware/auth');

const router = express.Router();

// Routes
router.get(
  '/',
  authMiddleware,
  roleController.getRoles
);

module.exports = router;
