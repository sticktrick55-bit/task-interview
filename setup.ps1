#!/usr/bin/env pwsh

# E-Commerce Cart Setup Script for PowerShell

Write-Host ""
Write-Host "=================================="
Write-Host "E-Commerce Cart Setup Script"
Write-Host "=================================="
Write-Host ""

$phpPath = "C:\php-8.4.14\php.exe"
$composerPath = "composer"

# Verify PHP exists
if (-Not (Test-Path $phpPath)) {
    Write-Host "ERROR: PHP not found at $phpPath" -ForegroundColor Red
    Write-Host "Please verify PHP installation path." -ForegroundColor Red
    Read-Host "Press Enter to exit"
    exit 1
}

# Add PHP to PATH for this session
$env:PATH = "C:\php-8.4.14;$env:PATH"

Write-Host "Step 1: Installing Composer dependencies..."
& $composerPath install

Write-Host ""
Write-Host "Step 2: Installing Node dependencies..."
& npm install

Write-Host ""
Write-Host "Step 3: Generating application key..."
& $phpPath artisan key:generate

Write-Host ""
Write-Host "Step 4: Creating database..."
if (-Not (Test-Path "database\database.sqlite")) {
    New-Item -Path "database\database.sqlite" -Force | Out-Null
}

Write-Host ""
Write-Host "Step 5: Running migrations..."
& $phpPath artisan migrate

Write-Host ""
Write-Host "Step 6: Seeding database..."
& $phpPath artisan db:seed

Write-Host ""
Write-Host "Step 7: Building frontend assets..."
& npm run build

Write-Host ""
Write-Host "=================================="
Write-Host "Setup Complete!"
Write-Host "=================================="
Write-Host ""
Write-Host "To start the application:"
Write-Host "Run: $phpPath artisan serve"
Write-Host ""
Write-Host "Application will be available at: http://localhost:8000"
Write-Host ""
Write-Host "Test Credentials:"
Write-Host "Email: test@example.com"
Write-Host "Password: password123"
Write-Host ""
