# 🏪 Short POS - Point of Sale System# 🚀 Short POS - Quick Start Guide# Short POS - Wholesale-Retail Management System



ระบบ POS (Point of Sale) แบบครบวงจรสำหรับธุรกิจค้าปลีกและค้าส่ง พัฒนาด้วย **Vue 3** และ **Node.js/Express**



---ระบบจัดการร้านค้า ขายส่ง-ปลีก (Wholesale-Retail POS System)ระบบจัดการร้านค้า ขายส่ง-ปลีก แบบ Cross-Platform Mobile-First (รวมทั้งหน้าบ้าน-หลังบ้านในที่เดียว)



## ⚡ Quick Start (Docker - แนะนำ)



```powershell---## 🎯 Features

# 1. Start all services

docker-compose up -d



# 2. เข้าใช้งาน## 📋 สารบัญเอกสาร### Front Office (Sales - Mobile First)

# Frontend: http://localhost:8080

# Backend API: http://localhost:5000- ✅ Two-step login (Phone + 6-digit PIN)

# phpMyAdmin: http://localhost:8888

- **README.md** (ไฟล์นี้) - คู่มือเริ่มต้นใช้งาน- 📱 Mobile-first responsive design

# 3. Login

# Admin: 0899999999 / PIN: 123456- **[QUICKSTART_DOCKER.md](QUICKSTART_DOCKER.md)** - วิธีเริ่มต้นด้วย Docker (แนะนำ)- 🛍️ Product browsing and search

# Sales: 0811111111 / PIN: 111111

```- **[DOCKER_SETUP.md](DOCKER_SETUP.md)** - คู่มือ Docker แบบละเอียด- 🛒 Shopping cart management



**รายละเอียดเพิ่มเติม:** [DOCKER.md](DOCKER.md)- **[INSTALLATION.md](INSTALLATION.md)** - คู่มือติดตั้งแบบ Manual- 📦 Order creation and tracking



---- **[API.md](API.md)** - เอกสาร API Reference- 🔄 Real-time order updates via WebSocket



## 📋 Table of Contents- **[PROJECT_SUMMARY.md](PROJECT_SUMMARY.md)** - สรุปโปรเจค- 👤 User profile



- [Features](#-features)- **[DATABASE_ANALYSIS.md](DATABASE_ANALYSIS.md)** - วิเคราะห์ Database- 🎨 Beautiful gradient UI with Toast & SweetAlert2

- [Tech Stack](#-tech-stack)

- [Installation](#-installation)- **[SYSTEM_ANALYSIS.md](SYSTEM_ANALYSIS.md)** - วิเคราะห์ระบบทั้งหมด

- [Documentation](#-documentation)

- [Project Structure](#-project-structure)### Back Office (Admin/Manager - Desktop)

- [Development](#-development)

- [Production](#-production)---- 📊 Dashboard with real-time statistics

- [Contributing](#-contributing)

- 👥 User management (Admin only)

---

## ⚡ Quick Start (Docker - แนะนำ)- 📦 Product management (CRUD)

## 🎯 Features

- 🏷️ Category management

### 👤 User Management

- ✅ Role-based access control (Admin, Manager, Cashier, Viewer)### ข้อกำหนด- � Order management and status tracking

- ✅ 2-step authentication (Phone + PIN)

- ✅ Account lockout after failed attempts- ✅ Docker Desktop ([ดาวน์โหลด](https://www.docker.com/products/docker-desktop))- 📈 Sales reports and analytics

- ✅ User activity logging

- ✅ Node.js 18+ ([ดาวน์โหลด](https://nodejs.org/))- 🖨️ Print order slips

### 📦 Product Management

- ✅ Product CRUD operations- 🔔 Real-time notifications

- ✅ Categories and hierarchical organization

- ✅ SKU and barcode support### เริ่มใช้งาน 3 ขั้นตอน- 🎨 Professional admin layout with sidebar

- ✅ Stock tracking (real-time)

- ✅ Low stock alerts

- ✅ Product images (upload support)

- ✅ Cost and pricing management```powershell## 🛠️ Tech Stack



### 🛒 Order Management# 1. Setup Docker & Database

- ✅ Point of Sale interface

- ✅ Cart management (add/remove/update).\setup-docker.ps1### Backend

- ✅ Multiple payment methods (Cash, Card, QR, Transfer)

- ✅ Discount support- **Runtime**: Node.js v22+

- ✅ Order history and tracking

- ✅ Auto stock deduction# 2. Start Backend (Terminal 1)- **Framework**: Express.js 4.18

- ✅ Order status management

- ✅ Receipt printingcd backend- **Database**: MySQL 8+



### 📊 Reports & Analyticsnpm install- **Authentication**: JWT (JSON Web Tokens)

- ✅ Sales reports (daily/weekly/monthly)

- ✅ Product performancenpm run dev- **Password Hashing**: bcryptjs

- ✅ Inventory reports

- ✅ Revenue and profit analysis- **Real-time**: Socket.IO 4.6

- ✅ Export to CSV/PDF

- ✅ Date range filtering# 3. Start Frontend (Terminal 2)  - **Security**: Helmet, CORS, Rate Limiting



### 🔔 Real-time Featurescd frontend- **Logging**: Winston

- ✅ Live order notifications

- ✅ Stock update broadcastsnpm install- **Validation**: Express-validator

- ✅ WebSocket integration

- ✅ Low stock alertsnpm run dev



### 🔐 Security```### Frontend (Unified - Sales + Admin)

- ✅ JWT authentication (access + refresh tokens)

- ✅ Password hashing (bcrypt)- **Framework**: Vue 3.4 (Composition API)

- ✅ Rate limiting

- ✅ Input validation### เข้าใช้งาน- **State Management**: Pinia 2.1

- ✅ SQL injection protection

- ✅ CORS configuration- **Frontend**: http://localhost:8080- **Router**: Vue Router 4.2



---- **Backend API**: http://localhost:5000/api/v1- **Build Tool**: Vite 5.0



## 🛠️ Tech Stack- **phpMyAdmin**: http://localhost:8888 (root/root)- **Styling**: Tailwind CSS 3.4



### Backend (API)- **PWA**: Vite Plugin PWA

- **Runtime**: Node.js 18+

- **Framework**: Express.js 4.18### Login- **HTTP Client**: Axios 1.6

- **Database**: MySQL 8.0

- **Authentication**: JWT (jsonwebtoken)- **Admin**: `0899999999` / PIN: `123456`- **Real-time**: Socket.IO Client 4.6

- **Password**: bcryptjs

- **Validation**: express-validator- **Sales**: `0811111111` / PIN: `111111`- **UI Components**: Vue Toastification, SweetAlert2

- **Logger**: Winston 3.11

- **Real-time**: Socket.IO 4.6

- **File Upload**: Multer

- **Security**: Helmet, CORS---## 📁 Project Structure

- **Rate Limiting**: express-rate-limit



### Frontend (Web App)

- **Framework**: Vue 3.4 (Composition API)## 🎯 Features```

- **State Management**: Pinia 2.1

- **Router**: Vue Router 4.2short_pos/

- **Build Tool**: Vite 5.0

- **Styling**: Tailwind CSS 3.4### Front Office (Sales - Mobile First)├── backend/

- **HTTP Client**: Axios 1.6

- **Real-time**: Socket.IO Client 4.6- ✅ Two-step login (Phone + 6-digit PIN)│   ├── src/

- **UI Components**: Vue Toastification, SweetAlert2

- **PWA**: Vite Plugin PWA- 📱 Mobile-first responsive design│   │   ├── config/          # Configuration files



### DevOps & Tools- 🛍️ Product browsing and search│   │   ├── controllers/     # Request handlers

- **Containerization**: Docker + Docker Compose

- **Database Admin**: phpMyAdmin- 🛒 Shopping cart management│   │   ├── middleware/      # Express middleware

- **Testing**: Jest 29.7 + Supertest

- **Process Manager**: PM2 (production)- 📦 Order creation and tracking│   │   ├── routes/          # API routes

- **Version Control**: Git

- 🔄 Real-time order updates via WebSocket│   │   ├── services/        # Business logic

---

│   │   ├── utils/           # Helper functions

## 📁 Project Structure

### Back Office (Admin/Manager - Desktop)│   │   ├── database/        # Migrations & seeds

```

short_pos/- 📊 Dashboard with real-time statistics│   │   ├── app.js           # Express app

├── backend/                    # Node.js API Server

│   ├── src/- 👥 User management (Admin only)│   │   └── server.js        # Server entry point

│   │   ├── config/            # Configuration files

│   │   │   ├── database.js    # MySQL connection- 📦 Product & Category management (CRUD)│   ├── uploads/             # File uploads

│   │   │   ├── logger.js      # Winston logger

│   │   │   └── index.js       # Environment config- 📋 Order management and status tracking│   ├── logs/                # Application logs

│   │   ├── controllers/       # Route controllers

│   │   │   ├── authController.js- 📈 Sales reports and analytics│   └── package.json

│   │   │   ├── productController.js

│   │   │   ├── orderController.js│

│   │   │   └── ...

│   │   ├── services/          # Business logic---├── frontend-office/         # Mobile sales app

│   │   │   ├── authService.js

│   │   │   ├── productService.js│   ├── src/

│   │   │   ├── orderService.js

│   │   │   └── ...## 🛠️ Tech Stack│   │   ├── assets/          # Static assets

│   │   ├── middleware/        # Express middleware

│   │   │   ├── auth.js        # JWT verification│   │   ├── components/      # Vue components

│   │   │   ├── errorHandler.js

│   │   │   ├── validator.js**Backend:** Node.js + Express + MySQL + Socket.IO + JWT  │   │   ├── views/           # Page views

│   │   │   └── rateLimiter.js

│   │   ├── routes/            # API routes**Frontend:** Vue 3 + Pinia + Vue Router + Vite + Tailwind CSS  │   │   ├── router/          # Vue Router

│   │   │   ├── authRoutes.js

│   │   │   ├── productRoutes.js**Database:** MySQL 8+ (Docker)  │   │   ├── stores/          # Pinia stores

│   │   │   ├── orderRoutes.js

│   │   │   └── index.js**Real-time:** WebSocket (Socket.IO)│   │   ├── services/        # API & Socket services

│   │   ├── utils/             # Utility functions

│   │   │   ├── helpers.js│   │   ├── App.vue

│   │   │   ├── jwt.js

│   │   │   └── response.js---│   │   └── main.js

│   │   ├── database/          # Database scripts

│   │   │   ├── migrate.js     # Migration runner│   └── package.json

│   │   │   └── seed.js        # Seed data

│   │   ├── app.js             # Express app## 🗄️ Database (11 Tables)│

│   │   └── server.js          # Server entry point

│   ├── migrations/            # SQL migrations└── frontend-backoffice/     # Admin dashboard (Coming soon)

│   │   ├── 001_initial_schema.sql

│   │   └── 002_fix_schema_consistency.sql- users, roles, products, categories, orders, order_items```

│   ├── logs/                  # Application logs

│   ├── uploads/               # Uploaded files- refresh_tokens, stock_movements, product_images, audit_logs, migrations

│   ├── __tests__/             # Jest tests

│   ├── Dockerfile             # Production image## 🚀 Setup & Installation

│   ├── Dockerfile.dev         # Development image

│   ├── .dockerignore---

│   └── package.json

│### Prerequisites

├── frontend/                  # Vue 3 Web App

│   ├── src/## 📡 API Endpoints- Node.js (v18 or higher)

│   │   ├── assets/           # Static assets

│   │   │   └── main.css      # Global styles- MySQL (v8 or higher)

│   │   ├── components/       # Vue components

│   │   ├── composables/      # Composition API hooks- **Auth:** `/api/v1/auth/*` - login, logout, refresh- npm or yarn

│   │   │   └── useAlert.js

│   │   ├── layouts/          # Layout components- **Products:** `/api/v1/products/*` - CRUD operations

│   │   │   ├── AdminLayout.vue

│   │   │   └── SalesLayout.vue- **Orders:** `/api/v1/orders/*` - create, list, update status### Backend Setup

│   │   ├── router/           # Vue Router config

│   │   │   └── index.js- **Reports:** `/api/v1/reports/*` - sales, inventory

│   │   ├── services/         # API services

│   │   │   ├── api.js        # Axios instance1. Navigate to backend directory:

│   │   │   └── socket.js     # Socket.IO client

│   │   ├── stores/           # Pinia stores📚 **เอกสาร API ฉบับเต็ม:** [API.md](API.md)```bash

│   │   │   ├── auth.js       # Auth state

│   │   │   └── cart.js       # Cart statecd backend

│   │   ├── views/            # Page components

│   │   │   ├── LoginView.vue---```

│   │   │   ├── ProductsView.vue

│   │   │   ├── OrdersView.vue

│   │   │   └── admin/        # Admin pages

│   │   │       ├── DashboardView.vue## 🔄 Daily Commands2. Install dependencies:

│   │   │       ├── UsersView.vue

│   │   │       ├── ReportsView.vue```bash

│   │   │       └── ...

│   │   ├── App.vue           # Root component```powershellnpm install

│   │   └── main.js           # App entry point

│   ├── public/               # Static files# Docker services```

│   ├── Dockerfile            # Production image

│   ├── Dockerfile.dev        # Development imagedocker-compose up -d    # Start

│   ├── nginx.conf            # Nginx config

│   ├── .dockerignoredocker-compose down     # Stop3. Copy `.env.example` to `.env` and configure:

│   ├── vite.config.js

│   ├── tailwind.config.jsdocker-compose ps       # Status```bash

│   └── package.json

│cp .env.example .env

├── docker-compose.yml        # Development compose

├── docker-compose.prod.yml   # Production compose# Development```

├── .env.prod.example         # Production env template

├── setup-docker.ps1          # Docker setup scriptcd backend && npm run dev   # Backend

├── quick-setup.ps1           # Quick setup script

└── Documentation filescd frontend && npm run dev  # Frontend4. Create MySQL database:

    ├── API.md                # API documentation

    ├── DATABASE_ANALYSIS.md  # Database schema```sql

    ├── SYSTEM_ANALYSIS.md    # System analysis

    ├── ERROR_HANDLING.md     # Error handling guide# DatabaseCREATE DATABASE short_pos CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

    ├── DOCKER.md             # Docker guide

    └── README.md             # This filenpm run migrate  # Run migrations```

```

npm run seed     # Seed data

---

```5. Run migrations:

## 💻 Installation

```bash

### Option 1: Docker (แนะนำ) 🐳

---npm run migrate

```powershell

# Clone repository```

git clone <repository-url>

cd short_pos## 📚 Documentation



# Start services6. Seed initial data (optional):

docker-compose up -d

- **[QUICKSTART_DOCKER.md](QUICKSTART_DOCKER.md)** - Docker Quick Start```bash

# View logs

docker-compose logs -f- **[API.md](API.md)** - API Documentationnpm run seed



# Access application- **[PROJECT_SUMMARY.md](PROJECT_SUMMARY.md)** - Project Summary```

# Frontend: http://localhost:8080

# Backend: http://localhost:5000- **[SYSTEM_ANALYSIS.md](SYSTEM_ANALYSIS.md)** - System Analysis

# phpMyAdmin: http://localhost:8888

```7. Start development server:



**รายละเอียดเพิ่มเติม:** [DOCKER.md](DOCKER.md)---```bash



### Option 2: Manual Installationnpm run dev



#### Prerequisites## 📄 License```

- Node.js 18+ และ npm

- MySQL 8.0+

- Git

MIT LicenseBackend will run on: http://localhost:5000

#### Backend Setup



```powershell

# 1. Navigate to backend directory---### Frontend Office Setup

cd backend



# 2. Install dependencies

npm install**Made with ❤️ in Thailand**1. Navigate to frontend-office directory:



# 3. Configure environment```bash

Copy-Item .env.example .env

# แก้ไข .env ให้ตรงกับ database ของคุณ*Last Updated: October 16, 2025*cd frontend-office



# 4. Create database```

mysql -u root -p

CREATE DATABASE short_pos;2. Install dependencies:

exit```bash

npm install

# 5. Run migrations```

npm run migrate

3. Start development server:

# 6. Seed initial data```bash

npm run seednpm run dev

```

# 7. Start server

npm run devFrontend will run on: http://localhost:8080

# Server running at http://localhost:5000

```## 🔑 Default Credentials



#### Frontend SetupAfter running seed:



```powershell**Admin Account:**

# 1. Navigate to frontend directory (new terminal)- Phone: `0899999999`

cd frontend- PIN: `123456`



# 2. Install dependencies**Sales Account:**

npm install- Phone: `0811111111`

- PIN: `111111`

# 3. Configure environment

Copy-Item .env.example .env## 📡 API Endpoints

# แก้ไข VITE_API_URL ถ้าจำเป็น

### Authentication

# 4. Start dev server- `POST /api/v1/auth/request-login` - Request login with phone

npm run dev- `POST /api/v1/auth/login` - Login with phone + PIN

# App running at http://localhost:8080- `POST /api/v1/auth/refresh` - Refresh access token

```- `POST /api/v1/auth/logout` - Logout

- `GET /api/v1/auth/me` - Get current user

---

### Products

## 📚 Documentation- `GET /api/v1/products` - List products

- `GET /api/v1/products/:id` - Get product details

- **[API Documentation](API.md)** - REST API endpoints, request/response examples- `POST /api/v1/products` - Create product (Admin)

- **[Database Analysis](DATABASE_ANALYSIS.md)** - โครงสร้าง database และ ERD- `PUT /api/v1/products/:id` - Update product (Admin)

- **[System Analysis](SYSTEM_ANALYSIS.md)** - การวิเคราะห์ระบบและ SWOT- `DELETE /api/v1/products/:id` - Delete product (Admin)

- **[Error Handling Guide](ERROR_HANDLING.md)** - การจัดการ errors และ logging

- **[Docker Setup](DOCKER.md)** - Docker development และ production setup### Orders

- **[Quick Start with Docker](QUICKSTART_DOCKER.md)** - เริ่มต้นใช้งานด้วย Docker- `GET /api/v1/orders` - List orders

- `GET /api/v1/orders/:id` - Get order details

---- `POST /api/v1/orders` - Create order

- `PUT /api/v1/orders/:id/status` - Update order status

## 🔧 Development- `GET /api/v1/orders/stats` - Get order statistics



### Available Scripts## 🔒 Security Features



**Backend:**- JWT-based authentication with refresh tokens

```powershell- PIN stored as bcrypt hash

npm run dev      # Start with nodemon (hot reload)- Rate limiting on authentication endpoints

npm start        # Start production server- Account lockout after failed login attempts

npm run migrate  # Run database migrations- CORS protection

npm run seed     # Seed initial data- Helmet security headers

npm test         # Run Jest tests- Input validation and sanitization

```- SQL injection protection



**Frontend:**## 📱 PWA Features

```powershell

npm run dev      # Start Vite dev server- Offline support (coming soon)

npm run build    # Build for production- Add to home screen

npm run preview  # Preview production build- Mobile-optimized interface

npm run lint     # Lint code- Touch-friendly controls

```

## 🌐 Browser Support

### Environment Variables

- Chrome (recommended)

**Backend (.env):**- Safari (iOS)

```env- Firefox

# Database- Edge

DB_HOST=localhost

DB_PORT=3307## 📝 Development

DB_USER=short_pos

DB_PASSWORD=short_pos### Backend Development

DB_NAME=short_pos```bash

cd backend

# JWTnpm run dev

JWT_SECRET=your-secret-key```

JWT_REFRESH_SECRET=your-refresh-secret

JWT_EXPIRES_IN=15m### Frontend Development

JWT_REFRESH_EXPIRES_IN=7d```bash

cd frontend-office

# Servernpm run dev

PORT=5000```

NODE_ENV=development

```### Build for Production



**Frontend (.env):**Backend:

```env```bash

VITE_API_URL=http://localhost:5000/api/v1cd backend

VITE_WS_URL=http://localhost:5000npm start

``````



### TestingFrontend:

```bash

```powershellcd frontend-office

# Backend testsnpm run build

cd backend```

npm test                  # Run all tests

npm test -- --coverage    # With coverage report## 🧪 Testing

npm test -- --watch       # Watch mode

Coming soon...

# Frontend tests (coming soon)

cd frontend## 📄 License

npm test

```MIT



---## 👥 Contributors



## 🚀 Production- Your Name



### Docker Production Deployment## 📞 Support



```powershellFor issues and questions, please create an issue in the repository.

# 1. Prepare environment

Copy-Item .env.prod.example .env.prod---

# แก้ไข .env.prod ด้วย production values

Made with ❤️ in Thailand

# 2. Build images
docker-compose -f docker-compose.prod.yml build

# 3. Start services
docker-compose -f docker-compose.prod.yml --env-file .env.prod up -d

# 4. Run migrations
docker-compose -f docker-compose.prod.yml exec backend npm run migrate

# 5. Seed data (optional)
docker-compose -f docker-compose.prod.yml exec backend npm run seed
```

### Manual Production Deployment

**Backend:**
```powershell
# Build (if TypeScript)
npm run build

# Start with PM2
npm install -g pm2
pm2 start src/server.js --name short-pos-api

# View logs
pm2 logs short-pos-api

# Monitoring
pm2 monit
```

**Frontend:**
```powershell
# Build for production
npm run build

# Serve with nginx or serve
npm install -g serve
serve -s dist -l 8080
```

---

## 🔐 Default Credentials

### Admin Account
- **Phone:** 0899999999
- **PIN:** 123456
- **Role:** ผู้ดูแลระบบ (Admin)
- **Permissions:** Full access

### Sales Account
- **Phone:** 0811111111
- **PIN:** 111111
- **Role:** พนักงานขาย (Sales)
- **Permissions:** POS, view reports

> ⚠️ **Security:** เปลี่ยน PINและ passwords ทั้งหมดในการใช้งานจริง!

---

## 📊 Database Schema

### Core Tables
- **users** - User accounts และ authentication
- **roles** - Role-based permissions
- **categories** - Product categories (hierarchical)
- **products** - Product master data
- **orders** - Sales orders
- **order_items** - Order line items
- **stock_movements** - Inventory transactions
- **customers** - Customer information
- **payments** - Payment records
- **branches** - Branch/store locations
- **logs** - Audit logs

**Full Schema:** [DATABASE_ANALYSIS.md](DATABASE_ANALYSIS.md)

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

### Coding Standards
- Follow ESLint configuration
- Write meaningful commit messages
- Add tests for new features
- Update documentation

---

## 📝 License

This project is licensed under the ISC License.

---

## 👥 Authors

- **Development Team** - Initial work

---

## 🙏 Acknowledgments

- Vue.js Team
- Express.js Team
- All open-source contributors

---

## 📞 Support

For support, please:
- Open an issue on GitHub
- Check documentation in `/docs`
- Contact: [your-email@example.com]

---

## 🔄 Version History

### v1.0.0 (Current)
- ✅ Complete POS system
- ✅ User management with RBAC
- ✅ Product and inventory management
- ✅ Order processing
- ✅ Reports and analytics
- ✅ Real-time notifications
- ✅ Docker support
- ✅ Comprehensive testing
- ✅ Enhanced error handling & logging

---

**Built with ❤️ using Vue 3 and Node.js**
