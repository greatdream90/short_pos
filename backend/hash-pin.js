const bcrypt = require('bcryptjs');

// Hash PIN 123456 (6 digits)
const pin = '123456';
const hash = bcrypt.hashSync(pin, 10);

console.log('PIN:', pin);
console.log('Hash:', hash);
