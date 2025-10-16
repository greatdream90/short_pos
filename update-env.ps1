# Update Backend .env for Docker MySQL

$envPath = "backend\.env"

if (-not (Test-Path $envPath)) {
    Write-Host "Error: backend/.env not found!" -ForegroundColor Red
    exit 1
}

Write-Host "Updating backend/.env for Docker MySQL..." -ForegroundColor Yellow

# Read current .env
$content = Get-Content $envPath -Raw

# Update database settings
$content = $content -replace 'DB_HOST=.*', 'DB_HOST=localhost'
$content = $content -replace 'DB_PORT=.*', 'DB_PORT=3307'
$content = $content -replace 'DB_USER=.*', 'DB_USER=short_pos'
$content = $content -replace 'DB_PASSWORD=.*', 'DB_PASSWORD=short_pos'
$content = $content -replace 'DB_NAME=.*', 'DB_NAME=short_pos'

# Save updated .env
$content | Set-Content $envPath -NoNewline

Write-Host "✓ backend/.env updated successfully!" -ForegroundColor Green
Write-Host ""
Write-Host "New database configuration:" -ForegroundColor Cyan
Write-Host "  DB_HOST=localhost" -ForegroundColor White
Write-Host "  DB_PORT=3307" -ForegroundColor White
Write-Host "  DB_USER=short_pos" -ForegroundColor White
Write-Host "  DB_PASSWORD=short_pos" -ForegroundColor White
Write-Host "  DB_NAME=short_pos" -ForegroundColor White
