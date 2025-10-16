# 🐳 Docker Setup Guide# Docker Development Environment



## 📚 Overview## Prerequisites

- Install Docker Desktop: https://www.docker.com/products/docker-desktop

Short POS รองรับ Docker สำหรับทั้ง Development และ Production environments

## Quick Start

---

### 1. Start MySQL Database

## 🚀 Quick Start (Development)```bash

docker-compose up -d

### 1. Prerequisites```



- Docker Desktop installed และรันอยู่### 2. Check if containers are running

- Docker Compose v2.0+```bash

docker-compose ps

### 2. Start All Services```



```powershell### 3. View logs

# Clone repository (if not already)```bash

git clone <repository-url>docker-compose logs -f mysql

cd short_pos```



# Start all containers### 4. Stop containers

docker-compose up -d```bash

docker-compose down

# View logs```

docker-compose logs -f

### 5. Stop and remove all data

# Check status```bash

docker-compose psdocker-compose down -v

``````



### 3. Access Services## Services



- **Frontend:** http://localhost:8080### MySQL Database

- **Backend API:** http://localhost:5000- **Port**: 3307 (mapped to avoid conflict with XAMPP)

- **phpMyAdmin:** http://localhost:8888- **Host**: localhost

- **MySQL:** localhost:3307- **Database**: short_pos

- **User**: short_pos

### 4. Default Login- **Password**: short_pos

- **Root Password**: root

- **Admin:** 0899999999 / PIN: 123456

- **Sales:** 0811111111 / PIN: 111111### phpMyAdmin

- **URL**: http://localhost:8888

---- **User**: root

- **Password**: root

## 📦 Services

## Environment Variables

### MySQL Database

- **Image:** mysql:8.0Update your `backend/.env` to use Docker MySQL:

- **Port:** 3307 (host) → 3306 (container)

- **Credentials:**```env

  - Root: root/rootDB_HOST=localhost

  - User: short_pos/short_posDB_PORT=3307

- **Data:** Persistent volume `mysql_data`DB_USER=short_pos

DB_PASSWORD=short_pos

### Backend (Node.js + Express)DB_NAME=short_pos

- **Built from:** `backend/Dockerfile.dev````

- **Port:** 5000

- **Hot Reload:** ✅ (via nodemon)## Import Database

- **Volumes:** Code synced for live updates

### Option 1: Auto-import on first start

### Frontend (Vue 3 + Vite)Place SQL files in `backend/migrations/` folder - they will auto-import

- **Built from:** `frontend/Dockerfile.dev`

- **Port:** 8080### Option 2: Manual import

- **Hot Reload:** ✅ (via Vite)```bash

- **Volumes:** Code synced for live updatesdocker exec -i short_pos_mysql mysql -u root -proot short_pos < backup.sql

```

### phpMyAdmin

- **Image:** phpmyadmin:latest### Option 3: Using phpMyAdmin

- **Port:** 88881. Go to http://localhost:8888

- **Access:** http://localhost:88882. Login with root/root

  - Server: mysql3. Select `short_pos` database

  - User: root4. Import your SQL file

  - Password: root

## Useful Commands

---

### Connect to MySQL CLI

## 🛠️ Development Workflow```bash

docker exec -it short_pos_mysql mysql -u root -proot short_pos

### Starting Services```



```powershell### Backup Database

# Start all services```bash

docker-compose up -ddocker exec short_pos_mysql mysqldump -u root -proot short_pos > backup.sql

```

# Start specific service

docker-compose up -d backend### View MySQL Logs

```bash

# Rebuild and startdocker-compose logs -f mysql

docker-compose up -d --build```

```

### Restart MySQL

### Viewing Logs```bash

docker-compose restart mysql

```powershell```

# All services

docker-compose logs -f## Troubleshooting



# Specific service### Port already in use

docker-compose logs -f backendIf port 3307 is already used, edit `docker-compose.yml`:

```yaml

# Last 100 linesports:

docker-compose logs --tail=100 backend  - "3308:3306"  # Change 3307 to another port

``````



### Stopping Services### Database not initializing

```bash

```powershelldocker-compose down -v

# Stop alldocker-compose up -d

docker-compose stop```



# Stop specific service### Can't connect from host

docker-compose stop backendMake sure to use `localhost` not `127.0.0.1` in some cases, or try:

```env

# Stop and remove containersDB_HOST=host.docker.internal

docker-compose down```


# Stop, remove containers and volumes (⚠️ deletes data)
docker-compose down -v
```

### Running Commands in Containers

```powershell
# Backend commands
docker-compose exec backend npm install <package>
docker-compose exec backend npm run migrate
docker-compose exec backend npm run seed
docker-compose exec backend npm test

# Frontend commands
docker-compose exec frontend npm install <package>
docker-compose exec frontend npm run build

# MySQL commands
docker-compose exec mysql mysql -u root -proot short_pos
```

### Accessing Container Shell

```powershell
# Backend shell
docker-compose exec backend sh

# MySQL shell
docker-compose exec mysql bash

# Frontend shell
docker-compose exec frontend sh
```

---

## 🏭 Production Deployment

### 1. Prepare Environment

```powershell
# Copy example env file
Copy-Item .env.prod.example .env.prod

# Edit .env.prod with your production values
notepad .env.prod
```

**Important:** Change these values:
- `MYSQL_ROOT_PASSWORD`
- `MYSQL_PASSWORD`
- `JWT_SECRET` (minimum 32 characters)
- `JWT_REFRESH_SECRET` (minimum 32 characters)

### 2. Build Production Images

```powershell
# Build all images
docker-compose -f docker-compose.prod.yml build

# Build specific service
docker-compose -f docker-compose.prod.yml build backend
```

### 3. Start Production

```powershell
# Start with production config
docker-compose -f docker-compose.prod.yml --env-file .env.prod up -d

# Check status
docker-compose -f docker-compose.prod.yml ps

# View logs
docker-compose -f docker-compose.prod.yml logs -f
```

### 4. Database Setup

```powershell
# Run migrations
docker-compose -f docker-compose.prod.yml exec backend node src/database/migrate.js

# Seed initial data
docker-compose -f docker-compose.prod.yml exec backend node src/database/seed.js
```

### 5. Health Checks

```powershell
# Check all services health
docker-compose -f docker-compose.prod.yml ps

# Test backend API
curl http://localhost:5000/api/v1/health

# Test frontend
curl http://localhost:8080
```

---

## 🔧 Troubleshooting

### MySQL Connection Issues

```powershell
# Check if MySQL is healthy
docker-compose ps mysql

# View MySQL logs
docker-compose logs mysql

# Test connection
docker-compose exec mysql mysqladmin ping -h localhost

# Access MySQL directly
docker-compose exec mysql mysql -u root -proot
```

### Backend Not Starting

```powershell
# Check backend logs
docker-compose logs backend

# Verify environment variables
docker-compose exec backend env | grep DB

# Restart backend
docker-compose restart backend
```

### Frontend Build Errors

```powershell
# Rebuild frontend
docker-compose up -d --build frontend

# Check frontend logs
docker-compose logs frontend

# Clear and reinstall dependencies
docker-compose exec frontend rm -rf node_modules
docker-compose exec frontend npm install
```

### Port Already in Use

```powershell
# Check what's using port 5000
netstat -ano | findstr :5000

# Change port in docker-compose.yml
# Example: "5001:5000" instead of "5000:5000"

# Restart services
docker-compose down
docker-compose up -d
```

### Reset Everything

```powershell
# Stop and remove all containers, volumes, networks
docker-compose down -v

# Remove all images
docker-compose down --rmi all

# Start fresh
docker-compose up -d --build
```

---

## 📊 Resource Management

### View Resource Usage

```powershell
# All containers
docker stats

# Specific container
docker stats short_pos_backend

# Disk usage
docker system df
```

### Cleanup

```powershell
# Remove unused images
docker image prune -a

# Remove unused volumes
docker volume prune

# Remove everything unused
docker system prune -a
```

---

## 🔐 Security Best Practices

### Production Checklist

- [ ] Change default passwords in `.env.prod`
- [ ] Use strong JWT secrets (32+ characters)
- [ ] Enable HTTPS with SSL certificates
- [ ] Configure firewall rules
- [ ] Disable phpMyAdmin in production
- [ ] Set up regular database backups
- [ ] Use Docker secrets for sensitive data
- [ ] Keep Docker images updated
- [ ] Monitor container logs
- [ ] Set resource limits (CPU/Memory)

### SSL/HTTPS Setup (Production)

```powershell
# Generate self-signed certificate (development)
mkdir nginx\ssl
cd nginx\ssl
openssl req -x509 -nodes -days 365 -newkey rsa:2048 \
  -keyout key.pem -out cert.pem

# For production, use Let's Encrypt
# See: https://letsencrypt.org/getting-started/
```

---

## 🔄 Backup & Restore

### Backup Database

```powershell
# Create backup
docker-compose exec mysql mysqldump -u root -proot short_pos > backup_$(Get-Date -Format 'yyyyMMdd_HHmmss').sql

# Backup with docker
docker-compose exec mysql sh -c 'mysqldump -u root -proot short_pos' > backup.sql
```

### Restore Database

```powershell
# From backup file
Get-Content backup.sql | docker-compose exec -T mysql mysql -u root -proot short_pos

# Or using docker exec
docker-compose exec -T mysql mysql -u root -proot short_pos < backup.sql
```

### Backup Volumes

```powershell
# Backup uploads
docker run --rm -v short_pos_backend_uploads:/data -v ${PWD}:/backup alpine tar czf /backup/uploads_backup.tar.gz -C /data .

# Restore uploads
docker run --rm -v short_pos_backend_uploads:/data -v ${PWD}:/backup alpine tar xzf /backup/uploads_backup.tar.gz -C /data
```

---

## 📈 Performance Tuning

### Resource Limits

Add to `docker-compose.yml`:

```yaml
backend:
  # ...
  deploy:
    resources:
      limits:
        cpus: '1'
        memory: 1G
      reservations:
        cpus: '0.5'
        memory: 512M
```

### MySQL Optimization

```yaml
mysql:
  command: >
    --default-authentication-plugin=mysql_native_password
    --max_connections=200
    --innodb_buffer_pool_size=1G
    --innodb_log_file_size=256M
```

---

## 🔍 Monitoring

### Container Logs

```powershell
# Real-time logs
docker-compose logs -f --tail=100

# Export logs
docker-compose logs --no-color > logs_$(Get-Date -Format 'yyyyMMdd').txt
```

### Health Status

```powershell
# Check health
docker-compose ps

# Detailed inspect
docker inspect short_pos_backend | jq '.[0].State.Health'
```

---

## 📖 Additional Resources

- [Docker Documentation](https://docs.docker.com/)
- [Docker Compose Documentation](https://docs.docker.com/compose/)
- [Node.js Docker Best Practices](https://github.com/nodejs/docker-node/blob/main/docs/BestPractices.md)

---

**Last Updated:** October 16, 2025  
**Version:** 1.0.0
