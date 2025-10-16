const { validationResult } = require('express-validator');
const { apiResponse } = require('../utils/response');

const validate = (req, res, next) => {
  const errors = validationResult(req);
  
  if (!errors.isEmpty()) {
    const errorMessages = errors.array().map(err => ({
      field: err.path || err.param,
      message: err.msg
    }));
    
    return apiResponse(res, 400, false, null, 'Validation failed', errorMessages);
  }
  
  next();
};

module.exports = { validate };
