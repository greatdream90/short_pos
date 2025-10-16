# 🐳 Docker Setup Guide for Short POS

## ขั้นตอนที่ 1: ติดตั้ง Docker Desktop

### 1.1 ดาวน์โหลด Docker Desktop
- เข้า: https://www.docker.com/products/docker-desktop
- คลิก "Download for Windows"
- ขนาดไฟล์ประมาณ 500 MB

### 1.2 ติดตั้ง
1. เปิดไฟล์ที่ดาวน์โหลด (Docker Desktop Installer.exe)
2. ติ๊กถูก "Use WSL 2 instead of Hyper-V" (แนะนำ)
3. คลิก "Ok" และรอจนติดตั้งเสร็จ
4. **Restart คอมพิวเตอร์**

### 1.3 เปิด Docker Desktop
1. เปิดโปรแกรม Docker Desktop
2. รอให้ Docker Engine สตาร์ท (ดูที่ล่างซ้าย ต้องเป็นสีเขียว)
3. ถ้าขึ้น "WSL 2 installation is incomplete" ให้ทำตามขั้นตอนที่แนะนำ

---

## ขั้นตอนที่ 2: ตรวจสอบการติดตั้ง

เปิด PowerShell และรันคำสั่ง:
```powershell
docker --version
docker-compose --version
```

ควรเห็นเวอร์ชันของ Docker

---

## ขั้นตอนที่ 3: Start MySQL Database

เปิด PowerShell ที่โฟลเดอร์โปรเจกต์:
```powershell
cd c:\xampp\htdocs\short_pos

# Start MySQL และ phpMyAdmin
docker-compose up -d

# ตรวจสอบว่า containers ทำงาน
docker-compose ps
```

---

## ขั้นตอนที่ 4: รอให้ MySQL พร้อม

```powershell
# รอ 20 วินาที ให้ MySQL พร้อม
Start-Sleep -Seconds 20

# ตรวจสอบว่า MySQL พร้อมหรือยัง
docker-compose logs mysql
```

---

## ขั้นตอนที่ 5: Import Database Schema

```powershell
# Import ตาราง database
Get-Content backend\migrations\001_initial_schema.sql | docker exec -i short_pos_mysql mysql -u root -proot short_pos

# ตรวจสอบว่าตารางถูกสร้างแล้ว
docker exec -it short_pos_mysql mysql -u root -proot -e "USE short_pos; SHOW TABLES;"
```

---

## ขั้นตอนที่ 6: Update Backend Config

แก้ไขไฟล์ `backend/.env`:
```env
DB_HOST=localhost
DB_PORT=3307
DB_USER=short_pos
DB_PASSWORD=short_pos
DB_NAME=short_pos
```

---

## ขั้นตอนที่ 7: Restart Backend

```powershell
# ไปที่ backend folder
cd backend

# Stop backend เดิม (ถ้ามี)
# กด Ctrl+C ที่ terminal ที่รัน backend

# Start backend ใหม่
npm run dev
```

---

## 🎯 ทดสอบการเชื่อมต่อ

### ผ่าน phpMyAdmin:
1. เปิดเบราว์เซอร์: http://localhost:8888
2. Username: `root`
3. Password: `root`
4. เลือก database `short_pos`

### ผ่าน MySQL CLI:
```powershell
docker exec -it short_pos_mysql mysql -u short_pos -pshort_pos short_pos
```

---

## 📋 คำสั่งที่ใช้บ่อย

### ดู Containers ที่ทำงาน
```powershell
docker-compose ps
```

### ดู Logs
```powershell
# MySQL logs
docker-compose logs -f mysql

# phpMyAdmin logs
docker-compose logs -f phpmyadmin
```

### Stop Containers
```powershell
docker-compose down
```

### Start Containers
```powershell
docker-compose up -d
```

### Restart Containers
```powershell
docker-compose restart
```

### ลบ Database และเริ่มใหม่
```powershell
docker-compose down -v
docker-compose up -d
```

### Backup Database
```powershell
docker exec short_pos_mysql mysqldump -u root -proot short_pos > backup_$(Get-Date -Format 'yyyyMMdd_HHmmss').sql
```

### Restore Database
```powershell
Get-Content backup.sql | docker exec -i short_pos_mysql mysql -u root -proot short_pos
```

---

## 🔧 Troubleshooting

### Port 3307 ถูกใช้งานอยู่
แก้ไข `docker-compose.yml`:
```yaml
ports:
  - "3308:3306"  # เปลี่ยนเป็น port อื่น
```

### MySQL ไม่ start
```powershell
# ลบและสร้างใหม่
docker-compose down -v
docker-compose up -d

# ดู logs เพื่อหาสาเหตุ
docker-compose logs mysql
```

### phpMyAdmin ไม่เชื่อมต่อ MySQL
```powershell
# Restart phpMyAdmin
docker-compose restart phpmyadmin
```

### Backend เชื่อมต่อ database ไม่ได้
ตรวจสอบ `.env`:
- DB_HOST=localhost (ไม่ใช่ 127.0.0.1)
- DB_PORT=3307 (ตรงกับ docker-compose.yml)

---

## ⚠️ สิ่งที่ควรรู้

1. **Docker Desktop ต้องเปิดอยู่ตลอด** เวลาใช้งาน database
2. **Port 3307** จะถูกใช้โดย MySQL container
3. **Port 8888** จะถูกใช้โดย phpMyAdmin
4. **Data จะถูกเก็บใน Docker Volume** ไม่หายถึงแม้จะ stop container
5. **ใช้ `docker-compose down -v`** เท่านั้นถึงจะลบ data

---

## ✅ เสร็จสิ้น!

หลังจากทำตามขั้นตอนแล้ว คุณจะมี:
- ✅ MySQL Database ทำงานที่ port 3307
- ✅ phpMyAdmin ทำงานที่ http://localhost:8888
- ✅ Database `short_pos` พร้อมตารางทั้งหมด
- ✅ Backend เชื่อมต่อ database ได้

---

## 🚀 Next Steps

1. Start Frontend: `cd frontend && npm run dev`
2. Start Backend: `cd backend && npm run dev`
3. เปิดเบราว์เซอร์: http://localhost:8080
4. Login ด้วย: 0899999999 / 1234

Happy Coding! 🎉
