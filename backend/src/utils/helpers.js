/**
 * Generate unique order number
 * Format: ORD-YYYYMMDD-XXXXXX
 */
const generateOrderNumber = () => {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const random = Math.floor(Math.random() * 1000000).toString().padStart(6, '0');
  
  return `ORD-${year}${month}${day}-${random}`;
};

/**
 * Generate unique SKU
 * Format: PRD-XXXXXX
 */
const generateSKU = () => {
  const random = Math.floor(Math.random() * 1000000).toString().padStart(6, '0');
  return `PRD-${random}`;
};

/**
 * Format phone number
 */
const formatPhone = (phone) => {
  // Remove all non-numeric characters
  const cleaned = phone.replace(/\D/g, '');
  
  // Add country code if not present
  if (cleaned.length === 10 && cleaned.startsWith('0')) {
    return cleaned;
  }
  
  if (cleaned.length === 9) {
    return '0' + cleaned;
  }
  
  return cleaned;
};

/**
 * Validate Thai phone number
 */
const isValidThaiPhone = (phone) => {
  const cleaned = phone.replace(/\D/g, '');
  return /^0[0-9]{9}$/.test(cleaned);
};

/**
 * Validate PIN (6 digits)
 */
const isValidPIN = (pin) => {
  return /^[0-9]{6}$/.test(pin);
};

/**
 * Paginate results
 */
const paginate = (page = 1, limit = 20) => {
  const pageNum = parseInt(page) || 1;
  const limitNum = parseInt(limit) || 20;
  const offset = (pageNum - 1) * limitNum;
  
  return {
    limit: limitNum,
    offset,
    page: pageNum
  };
};

/**
 * Calculate pagination metadata
 */
const paginationMeta = (total, page, limit) => {
  const totalPages = Math.ceil(total / limit);
  
  return {
    total,
    page,
    limit,
    totalPages,
    hasNext: page < totalPages,
    hasPrev: page > 1
  };
};

/**
 * Sleep/delay function
 */
const sleep = (ms) => {
  return new Promise(resolve => setTimeout(resolve, ms));
};

/**
 * Format currency (Thai Baht)
 */
const formatCurrency = (amount) => {
  return new Intl.NumberFormat('th-TH', {
    style: 'currency',
    currency: 'THB'
  }).format(amount);
};

/**
 * Calculate percentage
 */
const calculatePercentage = (value, total) => {
  if (total === 0) return 0;
  return ((value / total) * 100).toFixed(2);
};

/**
 * Deep clone object
 */
const deepClone = (obj) => {
  return JSON.parse(JSON.stringify(obj));
};

module.exports = {
  generateOrderNumber,
  generateSKU,
  formatPhone,
  isValidThaiPhone,
  isValidPIN,
  paginate,
  paginationMeta,
  sleep,
  formatCurrency,
  calculatePercentage,
  deepClone
};
