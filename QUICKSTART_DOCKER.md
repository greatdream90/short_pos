# 🚀 Quick Start with Docker

## สำหรับคนที่ยังไม่มี Docker

### 1. ติดตั้ง Docker Desktop
1. ดาวน์โหลด: https://www.docker.com/products/docker-desktop
2. ติดตั้งและ Restart คอมพิวเตอร์
3. เปิด Docker Desktop (รอให้สถานะเป็นสีเขียว)

### 2. รัน Setup Script (อัตโนมัติ)
เปิด PowerShell ที่โฟลเดอร์โปรเจกต์:
```powershell
.\setup-docker.ps1
```

Script จะทำให้อัตโนมัติ:
- ✅ ตรวจสอบ Docker
- ✅ Start MySQL และ phpMyAdmin
- ✅ สร้าง Database
- ✅ Import Schema
- ✅ แจ้งเตือนให้อัพเดท .env

### 3. อัพเดท Backend Config
```powershell
.\update-env.ps1
```

### 4. Start Application
```powershell
# Terminal 1: Backend
cd backend
npm run dev

# Terminal 2: Frontend
cd frontend
npm run dev
```

---

## สำหรับคนที่มี Docker แล้ว

### Quick Start (3 คำสั่ง)
```powershell
# 1. Start database
docker-compose up -d

# 2. Wait & Import
Start-Sleep 20
Get-Content backend\migrations\001_initial_schema.sql | docker exec -i short_pos_mysql mysql -u root -proot short_pos

# 3. Update .env
.\update-env.ps1
```

---

## Access Points

### Application
- Frontend: http://localhost:8080
- Backend API: http://localhost:5000/api/v1
- Login: 0899999999 / 1234

### Database
- phpMyAdmin: http://localhost:8888 (root/root)
- MySQL: localhost:3307 (short_pos/short_pos)

---

## Daily Commands

### Start/Stop
```powershell
# Start
docker-compose up -d

# Stop
docker-compose down

# View status
docker-compose ps

# View logs
docker-compose logs -f mysql
```

### Database Operations
```powershell
# MySQL CLI
docker exec -it short_pos_mysql mysql -u short_pos -pshort_pos short_pos

# Backup
docker exec short_pos_mysql mysqldump -u root -proot short_pos > backup.sql

# Restore
Get-Content backup.sql | docker exec -i short_pos_mysql mysql -u root -proot short_pos

# Reset database
docker-compose down -v
docker-compose up -d
```

---

## Troubleshooting

### Port conflict
Edit `docker-compose.yml` and change port 3307 to another port

### MySQL not starting
```powershell
docker-compose down -v
docker-compose up -d
docker-compose logs mysql
```

### Can't connect from backend
Check `backend/.env`:
- DB_HOST must be `localhost` (not 127.0.0.1)
- DB_PORT must be `3307`

---

## XAMPP Users

Docker MySQL ใช้ port **3307** ไม่กระทบ XAMPP (port 3306)

คุณสามารถใช้ทั้งสองอันพร้อมกันได้!

---

Need help? Check `DOCKER_SETUP.md` for detailed guide.
