# 📘 คู่มือการติดตั้งและใช้งาน Short POS

## 📋 สารบัญ
1. [ความต้องการของระบบ](#ความต้องการของระบบ)
2. [การติดตั้ง Backend](#การติดตั้ง-backend)
3. [การติดตั้ง Frontend](#การติดตั้ง-frontend)
4. [การใช้งานครั้งแรก](#การใช้งานครั้งแรก)
5. [คำแนะนำการใช้งาน](#คำแนะนำการใช้งาน)
6. [การแก้ไขปัญหาที่พบบ่อย](#การแก้ไขปัญหาที่พบบ่อย)

---

## ความต้องการของระบบ

### ฮาร์ดแวร์ขั้นต่ำ
- CPU: Dual-core 2.0 GHz
- RAM: 4 GB
- พื้นที่ว่าง: 10 GB

### ซอฟต์แวร์ที่ต้องติดตั้ง
- **Node.js** เวอร์ชัน 18 หรือสูงกว่า [ดาวน์โหลด](https://nodejs.org/)
- **MySQL** เวอร์ชัน 8 หรือสูงกว่า [ดาวน์โหลด](https://dev.mysql.com/downloads/mysql/)
- **XAMPP** (ถ้าใช้งานบน Windows) [ดาวน์โหลด](https://www.apachefriends.org/)
- **Git** (ถ้าต้องการ clone จาก repository)

---

## การติดตั้ง Backend

### ขั้นตอนที่ 1: เตรียม Database

1. เปิด phpMyAdmin หรือ MySQL Workbench
2. สร้าง Database ใหม่:

```sql
CREATE DATABASE short_pos 
CHARACTER SET utf8mb4 
COLLATE utf8mb4_unicode_ci;
```

### ขั้นตอนที่ 2: ติดตั้ง Dependencies

1. เปิด Command Prompt (Windows) หรือ Terminal (Mac/Linux)
2. ไปที่โฟลเดอร์ backend:

```bash
cd c:\xampp\htdocs\short_pos\backend
```

3. ติดตั้ง packages:

```bash
npm install
```

⏱️ **รอสักครู่** (ประมาณ 2-5 นาที ขึ้นอยู่กับความเร็วอินเทอร์เน็ต)

### ขั้นตอนที่ 3: ตั้งค่า Environment Variables

1. เปิดไฟล์ `.env` ในโฟลเดอร์ backend
2. แก้ไขค่าต่างๆ ให้ตรงกับระบบของคุณ:

```env
# ตั้งค่า Database
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=         # ใส่รหัสผ่าน MySQL (ถ้ามี)
DB_NAME=short_pos

# ตั้งค่า Port
PORT=5000

# ตั้งค่า JWT Secret (เปลี่ยนเป็นค่าที่ปลอดภัย)
JWT_SECRET=your-super-secret-key-change-this-now
```

### ขั้นตอนที่ 4: รัน Database Migration

```bash
npm run migrate
```

✅ **ควรเห็นข้อความ**: "All migrations completed successfully!"

### ขั้นตอนที่ 5: เพิ่มข้อมูลเริ่มต้น (Seed)

```bash
npm run seed
```

✅ **ข้อมูลที่ถูกสร้าง:**
- บทบาทผู้ใช้งาน (Admin, Manager, Sales, Stock)
- ผู้ใช้งานเริ่มต้น 2 คน
- หมวดหมู่สินค้า 5 หมวด
- สินค้าตัวอย่าง 3 ชิ้น

**ข้อมูลเข้าสู่ระบบเริ่มต้น:**
```
Admin:
- เบอร์โทร: 0899999999
- PIN: 123456

Sales:
- เบอร์โทร: 0811111111
- PIN: 111111
```

### ขั้นตอนที่ 6: เริ่มต้นใช้งาน Backend

```bash
npm run dev
```

✅ **ถ้าสำเร็จจะเห็น:**
```
✅ Database connected successfully
🚀 Server running in development mode
📡 Listening on port 5000
🔗 API: http://localhost:5000/api/v1
```

🎉 **Backend พร้อมใช้งานแล้ว!**

---

## การติดตั้ง Frontend

### ขั้นตอนที่ 1: ติดตั้ง Dependencies

1. **เปิด Command Prompt/Terminal ใหม่** (อย่าปิดของ Backend)
2. ไปที่โฟลเดอร์ frontend-office:

```bash
cd c:\xampp\htdocs\short_pos\frontend-office
```

3. ติดตั้ง packages:

```bash
npm install
```

⏱️ **รอสักครู่** (ประมาณ 2-5 นาที)

### ขั้นตอนที่ 2: เริ่มต้นใช้งาน Frontend

```bash
npm run dev
```

✅ **ถ้าสำเร็จจะเห็น:**
```
VITE v5.x.x ready in xxx ms

➜  Local:   http://localhost:8080/
➜  Network: http://192.168.x.x:8080/
```

### ขั้นตอนที่ 3: เข้าใช้งานผ่าน Browser

เปิดเว็บเบราว์เซอร์และไปที่: **http://localhost:8080**

🎉 **Frontend พร้อมใช้งานแล้ว!**

---

## การใช้งานครั้งแรก

### 1. เข้าสู่ระบบ

1. เปิด http://localhost:8080
2. กรอกเบอร์โทรศัพท์: `0899999999` (Admin) หรือ `0811111111` (Sales)
3. กดปุ่ม "ถัดไป"
4. กรอก PIN: `123456` (Admin) หรือ `111111` (Sales)
5. ระบบจะพาไปหน้า Home

### 2. สร้างคำสั่งซื้อ (Sales)

1. กดปุ่ม "สร้างคำสั่งซื้อ"
2. เลือกสินค้าที่ต้องการ → กด "+ ใส่ตะกร้า"
3. กดไอคอน 🛒 ที่มุมขวาบน
4. ตรวจสอบรายการ → เพิ่ม/ลดจำนวน
5. กดปุ่ม "สั่งซื้อ"

✅ **คำสั่งซื้อถูกส่งไปยังหลังบ้านทันที!**

### 3. เพิ่มสินค้าใหม่ (Admin)

**ผ่าน API Tools (Postman/Thunder Client):**

```http
POST http://localhost:5000/api/v1/products
Authorization: Bearer <access_token>
Content-Type: application/json

{
  "sku": "PRD004",
  "name": "ชานมไข่มุก",
  "description": "ชานมไข่มุกเย็นฉ่ำ",
  "category_id": 1,
  "price": 45.00,
  "cost": 25.00,
  "unit": "แก้ว",
  "stock": 100,
  "status": "active"
}
```

---

## คำแนะนำการใช้งาน

### สำหรับพนักงานขาย (Sales)

#### การค้นหาสินค้า
- พิมพ์ชื่อสินค้าหรือ SKU ในช่องค้นหา
- ระบบจะค้นหาทันที (ไม่ต้องกดปุ่ม)

#### การจัดการตะกร้า
- **เพิ่มสินค้า**: กดปุ่ม "+ ใส่ตะกร้า"
- **เพิ่มจำนวน**: กดปุ่ม + ในตะกร้า
- **ลดจำนวน**: กดปุ่ม - ในตะกร้า
- **ลบสินค้า**: กดปุ่ม ✕ มุมบน
- **ล้างตะกร้า**: กดปุ่ม "ล้างทั้งหมด"

#### การสั่งซื้อ
- ตรวจสอบรายการให้ถูกต้อง
- กดปุ่ม "สั่งซื้อ"
- รอรับการแจ้งเตือนว่าสำเร็จ

### สำหรับผู้จัดการ/แอดมิน (Admin)

#### การจัดการผู้ใช้งาน
ใช้ API หรือรอ Back Office Dashboard

#### การจัดการสินค้า
- สร้าง: POST `/api/v1/products`
- แก้ไข: PUT `/api/v1/products/:id`
- ลบ: DELETE `/api/v1/products/:id`

#### การดูรายงาน
```http
GET http://localhost:5000/api/v1/orders/stats
    ?date_from=2024-01-01
    &date_to=2024-12-31
```

---

## การแก้ไขปัญหาที่พบบ่อย

### ❌ Backend ไม่ขึ้น

**ปัญหา**: Cannot connect to database

**วิธีแก้:**
1. ตรวจสอบว่า MySQL เปิดอยู่หรือไม่
2. ตรวจสอบ username/password ในไฟล์ `.env`
3. ตรวจสอบว่าสร้าง database `short_pos` แล้ว

**ปัญหา**: Port 5000 already in use

**วิธีแก้:**
1. เปลี่ยน PORT ในไฟล์ `.env` เป็น 5001 หรือ 3000
2. หรือปิดโปรแกรมที่ใช้ port 5000

### ❌ Frontend ติดต่อ Backend ไม่ได้

**ปัญหา**: Network Error / 404

**วิธีแก้:**
1. ตรวจสอบว่า Backend เปิดอยู่
2. ตรวจสอบว่า URL ใน `vite.config.js` ถูกต้อง
3. เช็ค CORS settings ใน Backend

### ❌ Login ไม่ได้

**ปัญหา**: Phone not registered

**วิธีแก้:**
- ต้องรัน `npm run seed` ก่อน หรือ
- สร้างผู้ใช้งานผ่าน Admin

**ปัญหา**: Invalid PIN

**วิธีแก้:**
- ใช้ PIN เริ่มต้น: `123456` (Admin) หรือ `111111` (Sales)
- ถ้าเปลี่ยนแล้ว ต้องใช้ PIN ใหม่

### ❌ ไม่มีสินค้าแสดง

**วิธีแก้:**
1. ตรวจสอบว่ารัน seed แล้ว: `npm run seed`
2. เพิ่มสินค้าผ่าน API
3. เช็คว่าสินค้า status = 'active'

---

## 🔧 การ Restart ระบบ

### วิธีที่ 1: ปิด-เปิดใหม่

1. กด `Ctrl + C` ใน Terminal ทั้งสอง (Backend และ Frontend)
2. รันใหม่:
```bash
# Terminal 1 (Backend)
cd c:\xampp\htdocs\short_pos\backend
npm run dev

# Terminal 2 (Frontend)
cd c:\xampp\htdocs\short_pos\frontend-office
npm run dev
```

### วิธีที่ 2: ใช้ PM2 (Production)

```bash
npm install -g pm2

# Start backend
cd backend
pm2 start src/server.js --name short-pos-backend

# Start frontend (build first)
cd ../frontend-office
npm run build
pm2 serve dist 8080 --name short-pos-frontend
```

---

## 📞 ติดต่อสอบถาม

หากพบปัญหาหรือมีข้อสงสัย:
1. ตรวจสอบ Error message ใน Console
2. ดูไฟล์ `logs/combined.log` (Backend)
3. สร้าง Issue ใน GitHub Repository

---

## ✅ Checklist การติดตั้งสำเร็จ

- [ ] MySQL ติดตั้งและเปิดใช้งานอยู่
- [ ] Database `short_pos` ถูกสร้างแล้ว
- [ ] Backend dependencies ติดตั้งแล้ว (`npm install`)
- [ ] Migration รันสำเร็จ (`npm run migrate`)
- [ ] Seed data เพิ่มแล้ว (`npm run seed`)
- [ ] Backend server รันได้ (http://localhost:5000)
- [ ] Frontend dependencies ติดตั้งแล้ว
- [ ] Frontend server รันได้ (http://localhost:8080)
- [ ] Login ได้ด้วย account เริ่มต้น
- [ ] สินค้าแสดงในหน้า Products
- [ ] สร้างคำสั่งซื้อได้

---

**สำเร็จแล้ว! ขอให้ใช้งานระบบอย่างมีความสุข 🎉**
