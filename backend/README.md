# Short POS Backend

Wholesale-Retail Management System Backend API

## Features

- 🔐 Two-step authentication (Phone + PIN)
- 👥 Role-based access control (Admin, Manager, Sales, Stock)
- 📦 Product management with categories
- 🛒 Order management with real-time updates
- 📊 Sales reports and analytics
- 🖨️ Print order slips
- 🔄 Real-time notifications via WebSocket
- 🔒 Security: JWT, bcrypt, rate limiting, helmet

## Tech Stack

- Node.js + Express
- MySQL
- Socket.IO (WebSocket)
- Redis (optional for caching)
- JWT for authentication
- Bcrypt for password hashing

## Setup

1. Install dependencies:
```bash
npm install
```

2. Copy `.env.example` to `.env` and configure:
```bash
cp .env.example .env
```

3. Create MySQL database:
```sql
CREATE DATABASE short_pos CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

4. Run migrations:
```bash
npm run migrate
```

5. Seed initial data (optional):
```bash
npm run seed
```

6. Start development server:
```bash
npm run dev
```

## API Documentation

### Authentication
- `POST /api/v1/auth/request-login` - Request login with phone number
- `POST /api/v1/auth/login` - Login with phone + PIN
- `POST /api/v1/auth/refresh` - Refresh access token
- `POST /api/v1/auth/logout` - Logout

### Users (Admin only)
- `GET /api/v1/admin/users` - List all users
- `POST /api/v1/admin/users` - Create user
- `GET /api/v1/admin/users/:id` - Get user details
- `PUT /api/v1/admin/users/:id` - Update user
- `DELETE /api/v1/admin/users/:id` - Delete user

### Products
- `GET /api/v1/products` - List products (with filters)
- `GET /api/v1/products/:id` - Get product details
- `POST /api/v1/admin/products` - Create product (Admin)
- `PUT /api/v1/admin/products/:id` - Update product (Admin)
- `DELETE /api/v1/admin/products/:id` - Delete product (Admin)

### Orders
- `POST /api/v1/orders` - Create order
- `GET /api/v1/orders` - List orders
- `GET /api/v1/orders/:id` - Get order details
- `PUT /api/v1/orders/:id/status` - Update order status
- `GET /api/v1/orders/:id/print` - Print order slip (PDF)

### Reports
- `GET /api/v1/reports/sales` - Sales report
- `GET /api/v1/reports/top-products` - Top selling products

## Project Structure

```
backend/
├── src/
│   ├── config/         # Configuration files
│   ├── controllers/    # Route controllers
│   ├── middleware/     # Express middleware
│   ├── models/         # Database models
│   ├── routes/         # API routes
│   ├── services/       # Business logic
│   ├── utils/          # Utility functions
│   ├── database/       # Database migrations & seeds
│   └── server.js       # Entry point
├── uploads/            # Uploaded files
├── .env                # Environment variables
└── package.json
```

## License

MIT
