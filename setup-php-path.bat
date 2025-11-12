@echo off
REM Add PHP to PATH and run setup

setlocal enabledelayedexpansion

echo.
echo ================================
echo Setting up PHP Path...
echo ================================
echo.

REM Add PHP to PATH temporarily for this session
set PATH=C:\php-8.4.14;%PATH%

REM Verify PHP is working
echo Checking PHP installation...
C:\php-8.4.14\php.exe -v

if errorlevel 1 (
    echo.
    echo ERROR: PHP not found at C:\php-8.4.14
    echo Please verify the PHP path and try again.
    pause
    exit /b 1
)

echo.
echo ================================
echo PHP Setup Complete!
echo ================================
echo.
echo Now run the main setup:
echo .\setup-project.bat
echo.
pause
