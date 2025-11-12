# ⚠️ INSTALLATION REQUIRED

## PHP and Composer Not Found

To run this Laravel application, you need to install:

### 1. PHP 8.1 or Higher
Download from: https://www.php.net/downloads

**Windows Installation:**
- Download PHP from https://www.php.net/download
- Extract to a folder (e.g., `C:\php`)
- Add PHP to System PATH
- Open new PowerShell and verify: `php --version`

### 2. Composer (PHP Package Manager)
Download from: https://getcomposer.org/download/

**Windows Installation:**
- Download the Windows installer
- Run the installer
- It will automatically detect your PHP installation
- After installation, verify: `composer --version`

### 3. Node.js (for npm)
Download from: https://nodejs.org/

**Windows Installation:**
- Download LTS version
- Run installer
- Verify: `node --version` and `npm --version`

---

## After Installation

Once PHP, Composer, and Node.js are installed:

### Run Setup Script
```bash
cd "c:\Users\Erik_\OneDrive\Desktop\JOB TASK"
.\setup.bat
```

### Or Manual Setup
```bash
composer install
npm install
php artisan key:generate
php artisan migrate
php artisan db:seed
npm run build
php artisan serve
```

---

## Alternative: Use Docker

If you prefer not to install PHP/Composer, use Docker:

1. Install Docker Desktop
2. In project folder, run: `docker-compose up`
3. Application will be available at `http://localhost:8000`

---

## Quick Check

To verify installations, run:
```bash
php --version
composer --version
node --version
npm --version
```

All should show version numbers if properly installed.

---

**Status**: ⏳ Waiting for PHP/Composer installation
**Next Step**: Install required software, then run setup.bat
