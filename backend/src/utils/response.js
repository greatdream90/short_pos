/**
 * Standard API response format
 */
const apiResponse = (res, statusCode, success, data = null, message = '', errors = null) => {
  const response = {
    success,
    message,
    data
  };

  if (errors) {
    response.errors = errors;
  }

  return res.status(statusCode).json(response);
};

module.exports = {
  apiResponse
};
