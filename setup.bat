@echo off
echo ==================================
echo E-Commerce Cart Setup Script
echo ==================================
echo.

echo Step 1: Installing Composer dependencies...
call composer install

echo.
echo Step 2: Installing Node dependencies...
call npm install

echo.
echo Step 3: Generating application key...
call php artisan key:generate

echo.
echo Step 4: Creating database...
type nul > database\database.sqlite

echo.
echo Step 5: Running migrations...
call php artisan migrate

echo.
echo Step 6: Seeding database...
call php artisan db:seed

echo.
echo Step 7: Building frontend assets...
call npm run build

echo.
echo ==================================
echo Setup Complete!
echo ==================================
echo.
echo To start the application:
echo 1. In one terminal: php artisan serve
echo 2. In another terminal (optional): npm run dev
echo.
echo Application will be available at: http://localhost:8000
echo.
echo Test Credentials:
echo Email: test@example.com
echo Password: password123
echo.
pause
