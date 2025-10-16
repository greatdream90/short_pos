const logger = require('../config/logger');
const { apiResponse } = require('../utils/response');

/**
 * Custom Application Error class
 */
class AppError extends Error {
  constructor(message, statusCode = 500, code = null, details = null) {
    super(message);
    this.statusCode = statusCode;
    this.code = code;
    this.details = details;
    this.isOperational = true;
    Error.captureStackTrace(this, this.constructor);
  }
}

/**
 * 404 Not Found handler
 */
const notFound = (req, res, next) => {
  logger.warn('Route not found', {
    method: req.method,
    url: req.originalUrl,
    ip: req.ip,
    userAgent: req.get('user-agent')
  });

  apiResponse(res, 404, false, null, `Route ${req.originalUrl} not found`);
};

/**
 * Enhanced global error handler
 */
const errorHandler = (err, req, res, next) => {
  // Log error with full context
  logger.logError(err, req, {
    body: req.body,
    params: req.params,
    query: req.query
  });

  // Database errors
  if (err.code === 'ER_DUP_ENTRY') {
    const field = extractDuplicateField(err.message);
    return apiResponse(res, 409, false, null, `${field} already exists`, {
      code: 'DUPLICATE_ENTRY',
      field
    });
  }

  if (err.code === 'ER_NO_REFERENCED_ROW_2') {
    return apiResponse(res, 400, false, null, 'Referenced record not found', {
      code: 'FOREIGN_KEY_VIOLATION'
    });
  }

  if (err.code === 'ER_ROW_IS_REFERENCED_2') {
    return apiResponse(res, 400, false, null, 'Cannot delete record that is being referenced', {
      code: 'FOREIGN_KEY_CONSTRAINT'
    });
  }

  if (err.code === 'ER_BAD_FIELD_ERROR') {
    return apiResponse(res, 400, false, null, 'Invalid database field', {
      code: 'INVALID_FIELD'
    });
  }

  if (err.code === 'ER_PARSE_ERROR') {
    return apiResponse(res, 500, false, null, 'Database query syntax error', {
      code: 'QUERY_SYNTAX_ERROR'
    });
  }

  if (err.code === 'ECONNREFUSED') {
    logger.error('Database connection refused', { error: err.message });
    return apiResponse(res, 503, false, null, 'Database connection failed', {
      code: 'DB_CONNECTION_ERROR'
    });
  }

  // JWT errors
  if (err.name === 'JsonWebTokenError') {
    return apiResponse(res, 401, false, null, 'Invalid token', {
      code: 'INVALID_TOKEN'
    });
  }

  if (err.name === 'TokenExpiredError') {
    return apiResponse(res, 401, false, null, 'Token expired', {
      code: 'TOKEN_EXPIRED'
    });
  }

  // Validation errors (express-validator)
  if (err.name === 'ValidationError') {
    return apiResponse(res, 422, false, null, 'Validation failed', {
      code: 'VALIDATION_ERROR',
      errors: err.errors
    });
  }

  // Multer errors
  if (err.code === 'LIMIT_FILE_SIZE') {
    return apiResponse(res, 400, false, null, 'File size exceeds maximum allowed (5MB)', {
      code: 'FILE_TOO_LARGE'
    });
  }

  if (err.code === 'LIMIT_FILE_COUNT') {
    return apiResponse(res, 400, false, null, 'Too many files uploaded', {
      code: 'TOO_MANY_FILES'
    });
  }

  if (err.code === 'LIMIT_UNEXPECTED_FILE') {
    return apiResponse(res, 400, false, null, 'Unexpected file field', {
      code: 'UNEXPECTED_FILE'
    });
  }

  // Rate limit errors
  if (err.name === 'TooManyRequestsError') {
    return apiResponse(res, 429, false, null, 'Too many requests, please try again later', {
      code: 'RATE_LIMIT_EXCEEDED',
      retryAfter: err.retryAfter
    });
  }

  // Custom application errors
  if (err.isOperational) {
    return apiResponse(res, err.statusCode, false, null, err.message, {
      code: err.code,
      details: err.details
    });
  }

  // Default error response
  const statusCode = err.statusCode || 500;
  const message = process.env.NODE_ENV === 'production' && statusCode === 500
    ? 'An unexpected error occurred'
    : err.message || 'Internal server error';

  apiResponse(res, statusCode, false, null, message, {
    code: err.code || 'INTERNAL_ERROR',
    ...(process.env.NODE_ENV !== 'production' && { stack: err.stack })
  });
};

/**
 * Extract field name from duplicate entry error message
 */
function extractDuplicateField(errorMessage) {
  // Example: "Duplicate entry '0899999999' for key 'users.phone'"
  const match = errorMessage.match(/for key '.*\.(.+)'/);
  return match ? match[1].replace(/_/g, ' ') : 'Field';
}

/**
 * Async error wrapper
 */
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

/**
 * Handle unhandled promise rejections
 */
process.on('unhandledRejection', (reason, promise) => {
  logger.error('Unhandled Promise Rejection', {
    reason: reason instanceof Error ? reason.message : reason,
    stack: reason instanceof Error ? reason.stack : undefined,
    promise: promise.toString()
  });

  // Don't exit in production, but log critical error
  if (process.env.NODE_ENV !== 'production') {
    logger.warn('Consider handling this rejection explicitly');
  }
});

/**
 * Handle uncaught exceptions
 */
process.on('uncaughtException', (error) => {
  logger.error('Uncaught Exception - shutting down gracefully', {
    message: error.message,
    stack: error.stack
  });

  // Give logger time to write, then exit
  setTimeout(() => {
    process.exit(1);
  }, 1000);
});

module.exports = {
  AppError,
  notFound,
  errorHandler,
  asyncHandler
};
