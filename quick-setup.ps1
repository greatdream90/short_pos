# Quick Docker Setup - All in One
# Run this if you already have Docker installed

Write-Host "Starting Docker MySQL setup..." -ForegroundColor Cyan

# Start containers
Write-Host "`n1. Starting MySQL and phpMyAdmin..." -ForegroundColor Yellow
docker-compose up -d

# Wait for MySQL
Write-Host "`n2. Waiting for MySQL (20 seconds)..." -ForegroundColor Yellow
Start-Sleep -Seconds 20

# Import schema
Write-Host "`n3. Importing database schema..." -ForegroundColor Yellow
Get-Content backend\migrations\001_initial_schema.sql | docker exec -i short_pos_mysql mysql -u root -proot short_pos

# Update .env
Write-Host "`n4. Updating backend/.env..." -ForegroundColor Yellow
$envPath = "backend\.env"
$content = Get-Content $envPath -Raw
$content = $content -replace 'DB_HOST=.*', 'DB_HOST=localhost'
$content = $content -replace 'DB_PORT=.*', 'DB_PORT=3307'
$content = $content -replace 'DB_USER=.*', 'DB_USER=short_pos'
$content = $content -replace 'DB_PASSWORD=.*', 'DB_PASSWORD=short_pos'
$content = $content -replace 'DB_NAME=.*', 'DB_NAME=short_pos'
$content | Set-Content $envPath -NoNewline

Write-Host "`n✅ Setup Complete!" -ForegroundColor Green
Write-Host "`nAccess Points:" -ForegroundColor Cyan
Write-Host "  MySQL:       localhost:3307" -ForegroundColor White
Write-Host "  phpMyAdmin:  http://localhost:8888" -ForegroundColor White
Write-Host "`nNext: Start backend and frontend" -ForegroundColor Yellow
