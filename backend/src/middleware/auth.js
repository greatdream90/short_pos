const jwt = require('jsonwebtoken');
const config = require('../config');
const { apiResponse } = require('../utils/response');

const authMiddleware = async (req, res, next) => {
  try {
    // Get token from header
    const authHeader = req.headers.authorization;
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return apiResponse(res, 401, false, null, 'No token provided');
    }

    const token = authHeader.substring(7); // Remove 'Bearer ' prefix

    // Verify token
    const decoded = jwt.verify(token, config.jwt.secret);
    
    // Attach user info to request
    req.user = {
      id: decoded.id,
      phone: decoded.phone,
      role: decoded.role,
      name: decoded.name
    };

    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return apiResponse(res, 401, false, null, 'Token expired');
    }
    if (error.name === 'JsonWebTokenError') {
      return apiResponse(res, 401, false, null, 'Invalid token');
    }
    return apiResponse(res, 401, false, null, 'Authentication failed');
  }
};

// Check if user has specific role
const requireRole = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      return apiResponse(res, 401, false, null, 'Unauthorized');
    }

    if (!allowedRoles.includes(req.user.role)) {
      return apiResponse(res, 403, false, null, 'Insufficient permissions');
    }

    next();
  };
};

// Optional auth - doesn't fail if no token
const optionalAuth = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    
    if (authHeader && authHeader.startsWith('Bearer ')) {
      const token = authHeader.substring(7);
      const decoded = jwt.verify(token, config.jwt.secret);
      req.user = {
        id: decoded.id,
        phone: decoded.phone,
        role: decoded.role,
        name: decoded.name
      };
    }
  } catch (error) {
    // Ignore errors for optional auth
  }
  
  next();
};

module.exports = {
  authMiddleware,
  requireRole,
  optionalAuth
};
