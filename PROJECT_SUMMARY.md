# 🎯 Short POS - Project Summary

## ภาพรวมโปรเจค

**Short POS** เป็นระบบจัดการร้านค้าขายส่ง-ปลีก แบบ Cross-Platform มุ่งเน้นการใช้งานบนมือถือเป็นหลัก ออกแบบให้ใช้งานง่าย สวยงาม ทันสมัย และ Clean

---

## ✨ คุณสมบัติหลัก

### 🏪 Front Office (หน้าร้าน - Mobile App)
- ✅ **Login 2 ขั้นตอน**: เบอร์โทร → PIN 6 หลัก
- ✅ **ค้นหาสินค้า**: ค้นหาด้วยชื่อหรือ SKU
- ✅ **ตะกร้าสินค้า**: เพิ่ม/ลด/ลบสินค้าได้อย่างสะดวก
- ✅ **สร้างคำสั่งซื้อ**: สร้างออเดอร์และส่งไปหลังบ้านทันที
- ✅ **Real-time Updates**: รับการอัพเดทสถานะออเดอร์แบบ Real-time
- ✅ **PWA Support**: ติดตั้งเป็น App บนมือถือได้
- ✅ **Responsive Design**: รองรับทุกขนาดหน้าจอ

### 🏢 Back Office (หลังบ้าน - Admin Dashboard)
- 📋 **User Management**: จัดการผู้ใช้งาน (เพิ่ม/แก้ไข/ลบ)
- 📦 **Product Management**: จัดการสินค้าและหมวดหมู่
- 📊 **Order Management**: ติดตามและอัพเดทสถานะออเดอร์
- 📈 **Reports & Analytics**: รายงานการขายและสถิติ
- 🖨️ **Print Order Slip**: พิมพ์ใบรายการสินค้า
- 🔔 **Real-time Notifications**: แจ้งเตือนออเดอร์ใหม่ทันที

---

## 🛠️ เทคโนโลยีที่ใช้

### Backend
| Technology | Version | Purpose |
|-----------|---------|---------|
| Node.js | v18+ | Runtime Environment |
| Express.js | v4.18 | Web Framework |
| MySQL | v8+ | Database |
| JWT | v9.0 | Authentication |
| bcrypt | v2.4 | Password Hashing |
| Socket.IO | v4.6 | Real-time Communication |
| Helmet | v7.1 | Security Headers |
| Winston | v3.11 | Logging |

### Frontend (Front Office)
| Technology | Version | Purpose |
|-----------|---------|---------|
| Vue 3 | v3.4 | UI Framework |
| Pinia | v2.1 | State Management |
| Vue Router | v4.2 | Routing |
| Vite | v5.0 | Build Tool |
| Tailwind CSS | v3.4 | Styling |
| Axios | v1.6 | HTTP Client |
| Socket.IO Client | v4.6 | WebSocket |

---

## 📊 สถาปัตยกรรมระบบ

```
┌─────────────────────────────────────────────────────────────┐
│                     Client Layer                            │
├──────────────────────┬──────────────────────────────────────┤
│  Front Office        │  Back Office                         │
│  (Vue 3 PWA)         │  (Vue 3 Dashboard)                   │
│  Mobile-first        │  Desktop-optimized                   │
└──────────┬───────────┴───────────────┬──────────────────────┘
           │                           │
           └───────────┬───────────────┘
                       │
           ┌───────────▼────────────┐
           │   API Gateway/CORS     │
           └───────────┬────────────┘
                       │
           ┌───────────▼────────────┐
           │   Express Backend      │
           │   ├── Auth Service     │
           │   ├── Product Service  │
           │   ├── Order Service    │
           │   └── Socket.IO        │
           └───────────┬────────────┘
                       │
        ┌──────────────┼──────────────┐
        │              │              │
   ┌────▼────┐   ┌────▼────┐   ┌────▼────┐
   │  MySQL  │   │  Redis  │   │ Storage │
   │   DB    │   │ (Cache) │   │ (Files) │
   └─────────┘   └─────────┘   └─────────┘
```

---

## 📁 โครงสร้างโปรเจค

```
short_pos/
│
├── backend/                    # Backend API
│   ├── src/
│   │   ├── config/            # Configuration
│   │   │   ├── index.js       # Main config
│   │   │   ├── database.js    # DB connection
│   │   │   └── logger.js      # Logger setup
│   │   │
│   │   ├── controllers/       # Route handlers
│   │   │   ├── authController.js
│   │   │   ├── productController.js
│   │   │   └── orderController.js
│   │   │
│   │   ├── services/          # Business logic
│   │   │   ├── authService.js
│   │   │   ├── productService.js
│   │   │   └── orderService.js
│   │   │
│   │   ├── middleware/        # Express middleware
│   │   │   ├── auth.js
│   │   │   ├── validator.js
│   │   │   ├── errorHandler.js
│   │   │   └── rateLimiter.js
│   │   │
│   │   ├── routes/            # API routes
│   │   │   ├── authRoutes.js
│   │   │   ├── productRoutes.js
│   │   │   ├── orderRoutes.js
│   │   │   └── index.js
│   │   │
│   │   ├── utils/             # Utilities
│   │   │   ├── response.js
│   │   │   ├── jwt.js
│   │   │   └── helpers.js
│   │   │
│   │   ├── database/          # DB scripts
│   │   │   ├── migrate.js     # Run migrations
│   │   │   └── seed.js        # Seed data
│   │   │
│   │   ├── app.js             # Express app
│   │   └── server.js          # Entry point
│   │
│   ├── uploads/               # Uploaded files
│   ├── logs/                  # Log files
│   ├── .env                   # Environment variables
│   └── package.json
│
├── frontend-office/           # Front Office (Sales App)
│   ├── src/
│   │   ├── assets/           # Static assets
│   │   │   └── main.css      # Global styles
│   │   │
│   │   ├── views/            # Page components
│   │   │   ├── LoginView.vue
│   │   │   ├── PinView.vue
│   │   │   ├── HomeView.vue
│   │   │   ├── ProductsView.vue
│   │   │   ├── CartView.vue
│   │   │   ├── OrdersView.vue
│   │   │   └── ProfileView.vue
│   │   │
│   │   ├── router/           # Vue Router
│   │   │   └── index.js
│   │   │
│   │   ├── stores/           # Pinia stores
│   │   │   ├── auth.js
│   │   │   └── cart.js
│   │   │
│   │   ├── services/         # API services
│   │   │   ├── api.js
│   │   │   └── socket.js
│   │   │
│   │   ├── App.vue
│   │   └── main.js
│   │
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── package.json
│
├── frontend-backoffice/       # Back Office (Admin Dashboard)
│   └── (Coming soon...)
│
├── README.md                  # Project overview
├── INSTALLATION.md            # Installation guide
├── API.md                     # API documentation
├── .gitignore
└── start.bat                  # Quick start script
```

---

## 🗃️ Database Schema

### Main Tables

1. **roles** - บทบาทผู้ใช้งาน
   - id, name, description

2. **users** - ผู้ใช้งาน
   - id, phone, name, pin_hash, role_id, is_active, login_attempts, locked_until

3. **products** - สินค้า
   - id, sku, name, description, category_id, price, cost, unit, stock, status

4. **categories** - หมวดหมู่สินค้า
   - id, name, description, parent_id

5. **orders** - คำสั่งซื้อ
   - id, order_no, created_by, customer_name, status, total_amount, notes

6. **order_items** - รายการสินค้าในออเดอร์
   - id, order_id, product_id, sku, product_name, unit_price, qty, total

7. **stock_movements** - การเคลื่อนไหวของสต็อก
   - id, product_id, type, qty, reference_type, reference_id, created_by

8. **refresh_tokens** - Refresh tokens
   - id, user_id, token, expires_at

---

## 🔐 Security Features

### Authentication
- ✅ Two-step login (Phone + PIN)
- ✅ JWT-based authentication
- ✅ Access token (15 minutes) + Refresh token (7 days)
- ✅ PIN stored as bcrypt hash (10 rounds)
- ✅ Account lockout after 5 failed attempts (15 minutes)

### API Security
- ✅ CORS protection
- ✅ Helmet security headers
- ✅ Rate limiting (100 req/15min general, 10 req/15min auth)
- ✅ Input validation with express-validator
- ✅ Parameterized queries (SQL injection protection)
- ✅ Role-based access control (RBAC)

### Data Security
- ✅ HTTPS only (production)
- ✅ Password hashing (bcrypt)
- ✅ Sensitive data encryption
- ✅ Audit logging

---

## 📈 Performance Optimizations

- **Database**: Connection pooling, indexes on frequently queried fields
- **API**: Response caching (Redis - optional)
- **Frontend**: Code splitting, lazy loading, image optimization
- **WebSocket**: Efficient real-time updates instead of polling

---

## 🚀 Quick Start

### Option 1: Using Quick Start Script (Windows)
```bash
# Double-click start.bat
# Or run in terminal:
start.bat
```

### Option 2: Manual Start

**Terminal 1 - Backend:**
```bash
cd backend
npm install
npm run migrate
npm run seed
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend-office
npm install
npm run dev
```

**Access:**
- Frontend: http://localhost:8080
- Backend: http://localhost:5000

---

## 📱 User Roles

| Role | Permissions | Features |
|------|------------|----------|
| **Admin** | Full access | User management, Product CRUD, Order management, Reports |
| **Manager** | Management | Product CRUD, Order management, Reports |
| **Sales** | Limited | Create orders, View products, View own orders |
| **Stock** | Stock only | Stock management, Product view |

---

## 🔄 Order Flow

```
1. Sales creates order
   └─> POST /orders
   
2. Backend processes
   ├─> Validate stock
   ├─> Create order (status: created)
   ├─> Deduct stock
   ├─> Record stock movement
   └─> Emit WebSocket event
   
3. Back office receives
   └─> Real-time notification
   
4. Admin updates status
   ├─> PUT /orders/:id/status
   ├─> Update status (accepted → picking → packed → completed)
   └─> Emit update event
   
5. Sales receives update
   └─> Real-time status change
```

---

## 📊 Reporting Capabilities

### Available Reports
- ✅ Daily/Weekly/Monthly sales
- ✅ Sales by employee
- ✅ Top-selling products
- ✅ Low stock alerts
- ✅ Order status summary

### Export Formats
- CSV (implemented via API)
- PDF (using puppeteer - ready to implement)

---

## 🌐 Deployment Ready

### Development
```bash
npm run dev
```

### Production
```bash
# Backend
npm start

# Frontend
npm run build
# Serve dist folder with nginx/apache
```

### Docker Support (Coming soon)
```bash
docker-compose up
```

---

## 📝 Default Credentials

| Role | Phone | PIN |
|------|-------|-----|
| Admin | 0899999999 | 123456 |
| Sales | 0811111111 | 111111 |

---

## 🔮 Roadmap

### Phase 1 (Current) ✅
- [x] Backend API
- [x] Authentication system
- [x] Product management
- [x] Order management
- [x] Front Office mobile app
- [x] Real-time updates

### Phase 2 (Next)
- [ ] Back Office dashboard
- [ ] User management UI
- [ ] Advanced reporting
- [ ] PDF order slip generation
- [ ] Image upload functionality

### Phase 3 (Future)
- [ ] Multi-branch support
- [ ] Inventory alerts
- [ ] Customer management
- [ ] Promotions & discounts
- [ ] Mobile app (React Native/Flutter)
- [ ] Barcode scanning

---

## 📞 Support & Documentation

- **Installation Guide**: [INSTALLATION.md](./INSTALLATION.md)
- **API Documentation**: [API.md](./API.md)
- **Project README**: [README.md](./README.md)

---

## 🎨 Design System

### Colors (Tailwind)
- Primary: Blue (#3b82f6)
- Success: Green (#10b981)
- Warning: Orange (#f59e0b)
- Danger: Red (#ef4444)
- Gray scale: Tailwind gray

### Typography
- Font: Prompt (Thai), Inter (English)
- Sizes: xs, sm, base, lg, xl, 2xl, 3xl

### Components
- Cards with rounded corners and shadows
- Large touch-friendly buttons
- Clean, minimal design
- Consistent spacing

---

## ✅ Testing Checklist

### Backend
- [x] Database connection
- [x] Migrations run successfully
- [x] Seed data loads
- [x] Authentication endpoints work
- [x] Product CRUD works
- [x] Order creation works
- [x] WebSocket connects

### Frontend
- [x] Login flow (2-step)
- [x] Product list loads
- [x] Cart functionality
- [x] Order creation
- [x] Real-time updates
- [x] Responsive design
- [x] PWA installable

---

## 📄 License

MIT License - Free to use and modify

---

## 👥 Credits

Built with ❤️ using modern web technologies

**Technologies Used:**
- Node.js & Express.js
- Vue 3 & Vite
- MySQL
- Socket.IO
- Tailwind CSS
- And many more awesome open-source libraries!

---

**🎉 Happy Coding! 🎉**

For more information, refer to the documentation files:
- [INSTALLATION.md](./INSTALLATION.md) - Detailed installation steps
- [API.md](./API.md) - Complete API reference
- [README.md](./README.md) - Project overview

---

*Last Updated: January 2024*
