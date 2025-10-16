const bcrypt = require('bcryptjs');
const db = require('../config/database');
const config = require('../config');
const logger = require('../config/logger');
const { generateTokens, verifyToken } = require('../utils/jwt');
const { formatPhone } = require('../utils/helpers');

class AuthService {
  /**
   * Request login - verify phone exists
   */
  async requestLogin(phone) {
    const formattedPhone = formatPhone(phone);

    // Check if user exists
    const users = await db.query(
      'SELECT id, phone, name, is_active, locked_until FROM users WHERE phone = ?',
      [formattedPhone]
    );

    if (users.length === 0) {
      throw new Error('Phone number not registered');
    }

    const user = users[0];

    // Check if account is active
    if (!user.is_active) {
      throw new Error('Account is inactive');
    }

    // Check if account is locked
    if (user.locked_until && new Date(user.locked_until) > new Date()) {
      const remainingTime = Math.ceil((new Date(user.locked_until) - new Date()) / 60000);
      throw new Error(`Account is locked. Try again in ${remainingTime} minutes`);
    }

    return {
      phone: user.phone,
      message: 'Please enter your PIN'
    };
  }

  /**
   * Login with phone and PIN
   */
  async login(phone, pin) {
    const formattedPhone = formatPhone(phone);

    // Get user with role information
    const users = await db.query(
      `SELECT u.*, r.id as role_id, r.name as role_name, r.slug as role_slug 
       FROM users u 
       JOIN roles r ON u.role_id = r.id 
       WHERE u.phone = ?`,
      [formattedPhone]
    );

    if (users.length === 0) {
      throw new Error('Invalid credentials');
    }

    const user = users[0];

    // Check if account is active
    if (!user.is_active) {
      throw new Error('Account is inactive');
    }

    // Check if account is locked
    if (user.locked_until && new Date(user.locked_until) > new Date()) {
      const remainingTime = Math.ceil((new Date(user.locked_until) - new Date()) / 60000);
      throw new Error(`Account is locked. Try again in ${remainingTime} minutes`);
    }

    // Verify PIN
    const isPinValid = await bcrypt.compare(pin, user.pin_hash);

    if (!isPinValid) {
      // Increment login attempts
      const attempts = user.login_attempts + 1;
      
      if (attempts >= config.security.maxLoginAttempts) {
        // Lock account
        const lockUntil = new Date(Date.now() + config.security.lockTime * 60 * 1000);
        await db.query(
          'UPDATE users SET login_attempts = ?, locked_until = ? WHERE id = ?',
          [attempts, lockUntil, user.id]
        );
        
        throw new Error(`Too many failed attempts. Account locked for ${config.security.lockTime} minutes`);
      } else {
        await db.query(
          'UPDATE users SET login_attempts = ? WHERE id = ?',
          [attempts, user.id]
        );
        
        throw new Error(`Invalid credentials. ${config.security.maxLoginAttempts - attempts} attempts remaining`);
      }
    }

    // Reset login attempts on successful login
    await db.query(
      'UPDATE users SET login_attempts = 0, locked_until = NULL WHERE id = ?',
      [user.id]
    );

    // Generate tokens
    const tokens = generateTokens({
      id: user.id,
      phone: user.phone,
      role: user.role_slug,
      name: user.name
    });

    // Save refresh token
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7 days
    await db.query(
      'INSERT INTO refresh_tokens (user_id, token, expires_at) VALUES (?, ?, ?)',
      [user.id, tokens.refreshToken, expiresAt]
    );

    // Log successful login
    logger.info(`User logged in: ${user.phone} (${user.name})`);

    return {
      user: {
        id: user.id,
        phone: user.phone,
        name: user.name,
        role: {
          id: user.role_id,
          name: user.role_name,
          slug: user.role_slug
        }
      },
      accessToken: tokens.accessToken,
      refreshToken: tokens.refreshToken,
      expiresIn: config.jwt.accessExpiry
    };
  }

  /**
   * Refresh access token
   */
  async refreshToken(refreshToken) {
    try {
      // Verify refresh token
      const decoded = verifyToken(refreshToken);

      if (decoded.type !== 'refresh') {
        throw new Error('Invalid token type');
      }

      // Check if refresh token exists in database
      const tokens = await db.query(
        'SELECT * FROM refresh_tokens WHERE token = ? AND user_id = ? AND expires_at > NOW()',
        [refreshToken, decoded.id]
      );

      if (tokens.length === 0) {
        throw new Error('Invalid or expired refresh token');
      }

      // Get user info
      const users = await db.query(
        `SELECT u.*, r.id as role_id, r.name as role_name, r.slug as role_slug 
         FROM users u 
         JOIN roles r ON u.role_id = r.id 
         WHERE u.id = ? AND u.is_active = true`,
        [decoded.id]
      );

      if (users.length === 0) {
        throw new Error('User not found or inactive');
      }

      const user = users[0];

      // Generate new tokens
      const newTokens = generateTokens({
        id: user.id,
        phone: user.phone,
        role: user.role_slug,
        name: user.name
      });

      // Delete old refresh token and save new one
      await db.query('DELETE FROM refresh_tokens WHERE token = ?', [refreshToken]);
      
      const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
      await db.query(
        'INSERT INTO refresh_tokens (user_id, token, expires_at) VALUES (?, ?, ?)',
        [user.id, newTokens.refreshToken, expiresAt]
      );

      return {
        accessToken: newTokens.accessToken,
        refreshToken: newTokens.refreshToken,
        expiresIn: config.jwt.accessExpiry
      };
    } catch (error) {
      throw new Error('Token refresh failed');
    }
  }

  /**
   * Logout
   */
  async logout(refreshToken) {
    try {
      await db.query('DELETE FROM refresh_tokens WHERE token = ?', [refreshToken]);
      
      // Clean up expired tokens
      await db.query('DELETE FROM refresh_tokens WHERE expires_at < NOW()');
      
      return { message: 'Logged out successfully' };
    } catch (error) {
      throw new Error('Logout failed');
    }
  }

  /**
   * Change PIN
   */
  async changePin(userId, oldPin, newPin) {
    // Get user
    const users = await db.query('SELECT pin_hash FROM users WHERE id = ?', [userId]);

    if (users.length === 0) {
      throw new Error('User not found');
    }

    const user = users[0];

    // Verify old PIN
    const isOldPinValid = await bcrypt.compare(oldPin, user.pin_hash);

    if (!isOldPinValid) {
      throw new Error('Current PIN is incorrect');
    }

    // Hash new PIN
    const hashedPin = await bcrypt.hash(newPin, config.security.bcryptRounds);

    // Update PIN
    await db.query('UPDATE users SET pin_hash = ? WHERE id = ?', [hashedPin, userId]);

    logger.info(`User ${userId} changed PIN`);

    return { message: 'PIN changed successfully' };
  }
}

module.exports = new AuthService();
