-- Update admin user PIN to 123456 (6 digits)
UPDATE users 
SET pin = '$2a$10$tbF5FRoqgC69luH.tArEUOgYA8YzIY4.a5ekjTbU0sm/b9A9ogO.O' 
WHERE phone = '0899999999';

SELECT id, name, phone, 'PIN updated to 123456' as status FROM users WHERE phone = '0899999999';
