@echo off
setlocal enabledelayedexpansion

echo.
echo ==================================
echo E-Commerce Cart Setup Script
echo ==================================
echo.

REM Set PHP path
set PHP_PATH=C:\php-8.4.14\php.exe
set COMPOSER_PATH=composer

REM Check if PHP exists
if not exist "%PHP_PATH%" (
    echo ERROR: PHP not found at %PHP_PATH%
    echo Please verify PHP installation path.
    pause
    exit /b 1
)

REM Add PHP to PATH for this session
set PATH=C:\php-8.4.14;%PATH%

echo Step 1: Installing Composer dependencies...
call %COMPOSER_PATH% install
if errorlevel 1 echo Warning: Composer may not be in PATH

echo.
echo Step 2: Installing Node dependencies...
call npm install

echo.
echo Step 3: Generating application key...
call "%PHP_PATH%" artisan key:generate

echo.
echo Step 4: Creating database...
if not exist "database\database.sqlite" (
    type nul > database\database.sqlite
)

echo.
echo Step 5: Running migrations...
call "%PHP_PATH%" artisan migrate

echo.
echo Step 6: Seeding database...
call "%PHP_PATH%" artisan db:seed

echo.
echo Step 7: Building frontend assets...
call npm run build

echo.
echo ==================================
echo Setup Complete!
echo ==================================
echo.
echo To start the application:
echo 1. In one terminal: "%PHP_PATH%" artisan serve
echo 2. Application will be available at: http://localhost:8000
echo.
echo Test Credentials:
echo Email: test@example.com
echo Password: password123
echo.
pause
