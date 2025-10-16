const authService = require('../../src/services/authService')
const db = require('../../src/config/database')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

// Mock dependencies
jest.mock('bcryptjs')
jest.mock('jsonwebtoken')

describe('AuthService', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  describe('requestLogin', () => {
    it('should verify phone number exists', async () => {
      const mockUser = {
        id: 1,
        phone: '0899999999',
        is_active: true,
        locked_until: null
      }

      db.query.mockResolvedValue([mockUser])

      const result = await authService.requestLogin('0899999999')

      expect(result).toHaveProperty('phone', '0899999999')
      expect(result).toHaveProperty('message')
      expect(db.query).toHaveBeenCalledWith(
        expect.stringContaining('SELECT'),
        ['0899999999']
      )
    })

    it('should throw error if phone not found', async () => {
      db.query.mockResolvedValue([])

      await expect(authService.requestLogin('0811111111'))
        .rejects.toThrow('Phone number not registered')
    })

    it('should throw error if account is locked', async () => {
      const mockUser = {
        id: 1,
        phone: '0899999999',
        is_active: true,
        locked_until: new Date(Date.now() + 3600000) // 1 hour from now
      }

      db.query.mockResolvedValue([mockUser])

      await expect(authService.requestLogin('0899999999'))
        .rejects.toThrow('Account is locked')
    })

    it('should throw error if account is inactive', async () => {
      const mockUser = {
        id: 1,
        phone: '0899999999',
        is_active: false,
        locked_until: null
      }

      db.query.mockResolvedValue([mockUser])

      await expect(authService.requestLogin('0899999999'))
        .rejects.toThrow('Account is inactive')
    })
  })

  describe('login', () => {
    it('should login successfully with correct credentials', async () => {
      const mockUser = {
        id: 1,
        name: 'Admin User',
        phone: '0899999999',
        pin_hash: '$2a$10$hashedpin',
        role_id: 1,
        role_name: 'ผู้ดูแลระบบ',
        role_slug: 'admin',
        is_active: true,
        login_attempts: 0,
        locked_until: null
      }

      db.query.mockResolvedValue([[mockUser]])
      bcrypt.compare.mockResolvedValue(true)
      jwt.sign.mockReturnValueOnce('access_token').mockReturnValueOnce('refresh_token')

      const result = await authService.login('0899999999', '123456')

      expect(result).toHaveProperty('user')
      expect(result).toHaveProperty('accessToken', 'access_token')
      expect(result).toHaveProperty('refreshToken', 'refresh_token')
      expect(result.user.phone).toBe('0899999999')
      expect(bcrypt.compare).toHaveBeenCalledWith('123456', '$2a$10$hashedpin')
      expect(jwt.sign).toHaveBeenCalledTimes(2)
    })

    it('should throw error with incorrect PIN', async () => {
      const mockUser = {
        id: 1,
        phone: '0899999999',
        pin_hash: '$2a$10$hashedpin',
        login_attempts: 0,
        is_active: true,
        locked_until: null
      }

      db.query.mockResolvedValue([[mockUser]])
      bcrypt.compare.mockResolvedValue(false)

      await expect(authService.login('0899999999', 'wrong_pin'))
        .rejects.toThrow('Invalid PIN')

      expect(db.execute).toHaveBeenCalledWith(
        expect.stringContaining('UPDATE users SET login_attempts'),
        expect.any(Array)
      )
    })

    it('should lock account after 5 failed attempts', async () => {
      const mockUser = {
        id: 1,
        phone: '0899999999',
        pin_hash: '$2a$10$hashedpin',
        login_attempts: 4,
        is_active: true,
        locked_until: null
      }

      db.query.mockResolvedValue([[mockUser]])
      bcrypt.compare.mockResolvedValue(false)

      await expect(authService.login('0899999999', 'wrong_pin'))
        .rejects.toThrow('Account locked')

      expect(db.execute).toHaveBeenCalledWith(
        expect.stringContaining('locked_until'),
        expect.any(Array)
      )
    })

    it('should reset login attempts on successful login', async () => {
      const mockUser = {
        id: 1,
        phone: '0899999999',
        pin_hash: '$2a$10$hashedpin',
        login_attempts: 2,
        is_active: true,
        locked_until: null,
        role_id: 1,
        role_name: 'Admin',
        role_slug: 'admin'
      }

      db.query.mockResolvedValue([[mockUser]])
      bcrypt.compare.mockResolvedValue(true)
      jwt.sign.mockReturnValue('token')

      await authService.login('0899999999', '123456')

      expect(db.execute).toHaveBeenCalledWith(
        expect.stringContaining('login_attempts = 0'),
        [1]
      )
    })
  })

  describe('refreshToken', () => {
    it('should refresh access token with valid refresh token', async () => {
      const mockPayload = { userId: 1, phone: '0899999999' }
      
      jwt.verify.mockReturnValue(mockPayload)
      jwt.sign.mockReturnValueOnce('new_access_token').mockReturnValueOnce('new_refresh_token')

      const result = await authService.refreshToken('valid_refresh_token')

      expect(result).toHaveProperty('accessToken', 'new_access_token')
      expect(result).toHaveProperty('refreshToken', 'new_refresh_token')
      expect(jwt.verify).toHaveBeenCalledWith(
        'valid_refresh_token',
        expect.any(String)
      )
    })

    it('should throw error with invalid refresh token', async () => {
      jwt.verify.mockImplementation(() => {
        throw new Error('Invalid token')
      })

      await expect(authService.refreshToken('invalid_token'))
        .rejects.toThrow('Invalid refresh token')
    })
  })

  describe('changePin', () => {
    it('should change PIN successfully', async () => {
      const mockUser = {
        id: 1,
        pin_hash: '$2a$10$oldhashedpin'
      }

      db.query.mockResolvedValue([[mockUser]])
      bcrypt.compare.mockResolvedValue(true)
      bcrypt.hash.mockResolvedValue('$2a$10$newhashedpin')

      await authService.changePin(1, '123456', '654321')

      expect(bcrypt.compare).toHaveBeenCalledWith('123456', '$2a$10$oldhashedpin')
      expect(bcrypt.hash).toHaveBeenCalledWith('654321', 10)
      expect(db.execute).toHaveBeenCalledWith(
        expect.stringContaining('UPDATE users SET pin_hash'),
        ['$2a$10$newhashedpin', 1]
      )
    })

    it('should throw error if old PIN is incorrect', async () => {
      const mockUser = {
        id: 1,
        pin_hash: '$2a$10$oldhashedpin'
      }

      db.query.mockResolvedValue([[mockUser]])
      bcrypt.compare.mockResolvedValue(false)

      await expect(authService.changePin(1, 'wrong_pin', '654321'))
        .rejects.toThrow('Current PIN is incorrect')
    })

    it('should throw error if user not found', async () => {
      db.query.mockResolvedValue([[]])

      await expect(authService.changePin(999, '123456', '654321'))
        .rejects.toThrow('User not found')
    })
  })

  describe('logout', () => {
    it('should logout successfully', async () => {
      const result = await authService.logout(1)

      expect(result).toEqual({ success: true })
    })
  })

  describe('getCurrentUser', () => {
    it('should get current user details', async () => {
      const mockUser = {
        id: 1,
        name: 'Admin User',
        phone: '0899999999',
        role_id: 1,
        role_name: 'ผู้ดูแลระบบ',
        role_slug: 'admin',
        is_active: true
      }

      db.query.mockResolvedValue([[mockUser]])

      const result = await authService.getCurrentUser(1)

      expect(result).toHaveProperty('id', 1)
      expect(result).toHaveProperty('phone', '0899999999')
      expect(result).toHaveProperty('role')
      expect(result.role.slug).toBe('admin')
    })

    it('should throw error if user not found', async () => {
      db.query.mockResolvedValue([[]])

      await expect(authService.getCurrentUser(999))
        .rejects.toThrow('User not found')
    })
  })
})
