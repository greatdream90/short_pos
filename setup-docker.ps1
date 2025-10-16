# Short POS - Docker Setup Script
# This script will help you set up MySQL database using Docker

Write-Host "================================" -ForegroundColor Cyan
Write-Host "  Short POS - Docker Setup" -ForegroundColor Cyan
Write-Host "================================" -ForegroundColor Cyan
Write-Host ""

# Step 1: Check Docker installation
Write-Host "Step 1: Checking Docker installation..." -ForegroundColor Yellow
try {
    $dockerVersion = docker --version
    Write-Host "[OK] Docker is installed: $dockerVersion" -ForegroundColor Green
} catch {
    Write-Host "[ERROR] Docker is NOT installed!" -ForegroundColor Red
    Write-Host ""
    Write-Host "Please install Docker Desktop first:" -ForegroundColor Yellow
    Write-Host "  1. Go to: https://www.docker.com/products/docker-desktop" -ForegroundColor White
    Write-Host "  2. Download Docker Desktop for Windows" -ForegroundColor White
    Write-Host "  3. Install and restart your computer" -ForegroundColor White
    Write-Host "  4. Start Docker Desktop" -ForegroundColor White
    Write-Host "  5. Run this script again" -ForegroundColor White
    Write-Host ""
    Read-Host "Press Enter to exit"
    exit 1
}

Write-Host ""

# Step 2: Check Docker is running
Write-Host "Step 2: Checking if Docker is running..." -ForegroundColor Yellow
try {
    docker ps | Out-Null
    Write-Host "[OK] Docker is running" -ForegroundColor Green
} catch {
    Write-Host "[ERROR] Docker is not running!" -ForegroundColor Red
    Write-Host "  Please start Docker Desktop and try again." -ForegroundColor Yellow
    Write-Host ""
    Read-Host "Press Enter to exit"
    exit 1
}

Write-Host ""

# Step 3: Stop existing containers
Write-Host "Step 3: Stopping existing containers (if any)..." -ForegroundColor Yellow
docker-compose down 2>$null
Write-Host "[OK] Done" -ForegroundColor Green
Write-Host ""

# Step 4: Start MySQL and phpMyAdmin
Write-Host "Step 4: Starting MySQL and phpMyAdmin containers..." -ForegroundColor Yellow
docker-compose up -d

if ($LASTEXITCODE -eq 0) {
    Write-Host "[OK] Containers started successfully" -ForegroundColor Green
} else {
    Write-Host "[ERROR] Failed to start containers" -ForegroundColor Red
    Write-Host "  Please check docker-compose.yml for errors" -ForegroundColor Yellow
    exit 1
}

Write-Host ""

# Step 5: Wait for MySQL to be ready
Write-Host "Step 5: Waiting for MySQL to be ready..." -ForegroundColor Yellow
Write-Host "  This may take 20-30 seconds..." -ForegroundColor Gray

$maxAttempts = 30
$attempt = 0
$ready = $false

while ($attempt -lt $maxAttempts -and -not $ready) {
    $attempt++
    Write-Host "  Attempt $attempt/$maxAttempts..." -ForegroundColor Gray
    
    $result = docker exec short_pos_mysql mysqladmin ping -h localhost -u root -proot 2>$null
    
    if ($result -match "alive") {
        $ready = $true
        Write-Host "[OK] MySQL is ready!" -ForegroundColor Green
    } else {
        Start-Sleep -Seconds 2
    }
}

if (-not $ready) {
    Write-Host "[ERROR] MySQL failed to start within expected time" -ForegroundColor Red
    Write-Host "  Check logs with: docker-compose logs mysql" -ForegroundColor Yellow
    exit 1
}

Write-Host ""

# Step 6: Check if database exists
Write-Host "Step 6: Checking database..." -ForegroundColor Yellow
$dbExists = docker exec short_pos_mysql mysql -u root -proot -e "SHOW DATABASES LIKE 'short_pos';" 2>$null

if ($dbExists -match "short_pos") {
    Write-Host "[OK] Database 'short_pos' already exists" -ForegroundColor Green
} else {
    Write-Host "  Creating database 'short_pos'..." -ForegroundColor Gray
    docker exec short_pos_mysql mysql -u root -proot -e "CREATE DATABASE short_pos CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;" 2>$null
    Write-Host "[OK] Database created" -ForegroundColor Green
}

Write-Host ""

# Step 7: Import database schema
Write-Host "Step 7: Importing database schema..." -ForegroundColor Yellow

if (Test-Path "backend\migrations\001_initial_schema.sql") {
    Get-Content backend\migrations\001_initial_schema.sql | docker exec -i short_pos_mysql mysql -u root -proot short_pos 2>$null
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host "[OK] Schema imported successfully" -ForegroundColor Green
    } else {
        Write-Host "[WARNING] Some errors occurred during import (this is normal if tables already exist)" -ForegroundColor Yellow
    }
} else {
    Write-Host "[WARNING] Schema file not found, skipping..." -ForegroundColor Yellow
}

Write-Host ""

# Step 8: Verify tables
Write-Host "Step 8: Verifying database tables..." -ForegroundColor Yellow
$tables = docker exec short_pos_mysql mysql -u root -proot -e "USE short_pos; SHOW TABLES;" 2>$null

if ($tables) {
    Write-Host "[OK] Tables created:" -ForegroundColor Green
    Write-Host $tables -ForegroundColor Gray
} else {
    Write-Host "[WARNING] No tables found" -ForegroundColor Yellow
}

Write-Host ""

# Step 9: Update .env file
Write-Host "Step 9: Checking backend configuration..." -ForegroundColor Yellow

if (Test-Path "backend\.env") {
    $envContent = Get-Content "backend\.env" -Raw
    
    if ($envContent -match "DB_PORT=3307" -and $envContent -match "DB_USER=short_pos") {
        Write-Host "[OK] Backend .env is already configured for Docker" -ForegroundColor Green
    } else {
        Write-Host "[WARNING] Backend .env needs to be updated!" -ForegroundColor Yellow
        Write-Host "  Please update backend/.env with:" -ForegroundColor White
        Write-Host "    DB_HOST=localhost" -ForegroundColor Cyan
        Write-Host "    DB_PORT=3307" -ForegroundColor Cyan
        Write-Host "    DB_USER=short_pos" -ForegroundColor Cyan
        Write-Host "    DB_PASSWORD=short_pos" -ForegroundColor Cyan
        Write-Host "    DB_NAME=short_pos" -ForegroundColor Cyan
    }
} else {
    Write-Host "[WARNING] backend/.env not found" -ForegroundColor Yellow
}

Write-Host ""

# Summary
Write-Host "================================" -ForegroundColor Cyan
Write-Host "  Setup Complete!" -ForegroundColor Green
Write-Host "================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Your MySQL database is now running!" -ForegroundColor Green
Write-Host ""
Write-Host "Connection Details:" -ForegroundColor Yellow
Write-Host "  Host:     localhost" -ForegroundColor White
Write-Host "  Port:     3307" -ForegroundColor White
Write-Host "  Database: short_pos" -ForegroundColor White
Write-Host "  User:     short_pos" -ForegroundColor White
Write-Host "  Password: short_pos" -ForegroundColor White
Write-Host ""
Write-Host "phpMyAdmin:" -ForegroundColor Yellow
Write-Host "  URL:      http://localhost:8888" -ForegroundColor White
Write-Host "  User:     root" -ForegroundColor White
Write-Host "  Password: root" -ForegroundColor White
Write-Host ""
Write-Host "Useful Commands:" -ForegroundColor Yellow
Write-Host "  View containers:    docker-compose ps" -ForegroundColor White
Write-Host "  View logs:          docker-compose logs -f mysql" -ForegroundColor White
Write-Host "  Stop containers:    docker-compose down" -ForegroundColor White
Write-Host "  Start containers:   docker-compose up -d" -ForegroundColor White
Write-Host ""
Write-Host "Next Steps:" -ForegroundColor Yellow
Write-Host "  1. Make sure backend/.env uses port 3307" -ForegroundColor White
Write-Host "  2. Start backend:   cd backend && npm run dev" -ForegroundColor White
Write-Host "  3. Start frontend:  cd frontend && npm run dev" -ForegroundColor White
Write-Host ""

Read-Host "Press Enter to exit"
