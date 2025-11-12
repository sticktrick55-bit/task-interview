# 🚀 LAUNCH GUIDE - PHP PATH SETUP

## Your PHP Location
```
C:\php-8.4.14\php.exe
```

## Option 1: Quick Launch (RECOMMENDED)

### Step 1: Open PowerShell in Project Folder
```
cd "C:\Users\Erik_\OneDrive\Desktop\JOB TASK"
```

### Step 2: Run PowerShell Setup Script
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
.\setup.ps1
```

This will automatically:
- Add PHP to PATH
- Install Composer dependencies
- Install Node dependencies
- Create database
- Run migrations
- Seed sample data
- Build frontend

---

## Option 2: Manual Step-by-Step (IF Script Fails)

### Step 1: Add PHP to PATH in PowerShell

```powershell
$env:PATH = "C:\php-8.4.14;$env:PATH"
```

### Step 2: Verify PHP Works

```powershell
& "C:\php-8.4.14\php.exe" -v
```

You should see PHP version output.

### Step 3: Install Composer Dependencies

```powershell
composer install
```

### Step 4: Install Node Dependencies

```powershell
npm install
npm install --save-dev @tailwindcss/forms
```

### Step 5: Generate App Key

```powershell
& "C:\php-8.4.14\php.exe" artisan key:generate
```

### Step 6: Create Database

```powershell
New-Item -Path "database\database.sqlite" -Force
```

### Step 7: Run Migrations

```powershell
& "C:\php-8.4.14\php.exe" artisan migrate
```

### Step 8: Seed Database

```powershell
& "C:\php-8.4.14\php.exe" artisan db:seed
```

### Step 9: Build Frontend

```powershell
npm run build
```

### Step 10: Start Development Server

```powershell
& "C:\php-8.4.14\php.exe" artisan serve
```

You should see:
```
Laravel development server started on http://localhost:8000
```

### Step 11: Open Browser

Open: http://localhost:8000

---

## Option 3: Batch Script (Windows CMD)

If using Command Prompt (cmd.exe):

1. Navigate to project:
   ```
   cd C:\Users\Erik_\OneDrive\Desktop\JOB TASK
   ```

2. Run batch setup:
   ```
   setup-full.bat
   ```

---

## 🔑 Test Credentials

After setup completes:

- **Email**: test@example.com
- **Password**: password123

---

## ⏱️ Expected Setup Time

- Composer install: 2-3 minutes
- npm install: 1-2 minutes
- npm run build: 1-2 minutes
- Migrations & seeding: 1 minute

**Total: ~5-10 minutes**

---

## 🎯 What Happens After Launch

1. Laravel development server starts on port 8000
2. Browser opens to login page
3. Database has 10 sample products
4. You can register or login with test@example.com

---

## 🆘 Troubleshooting

### "composer not found"
Make sure Composer is installed:
- Download: https://getcomposer.org/download/

### "npm packages missing"
Run:
```powershell
npm install
npm install --save-dev @tailwindcss/forms
```

### "PHP path not correct"
Verify the path:
```powershell
Test-Path "C:\php-8.4.14\php.exe"
```

If false, check where PHP is actually installed.

### "Port 8000 already in use"
Use different port:
```powershell
& "C:\php-8.4.14\php.exe" artisan serve --port=8001
```
Then open: http://localhost:8001

---

## ✅ Checklist Before Launching

- [ ] PHP 8.4.14 is installed at C:\php-8.4.14
- [ ] Composer is installed
- [ ] Node.js is installed
- [ ] You're in the correct project folder
- [ ] npm packages installed successfully
- [ ] Database file created

---

## 🚀 Ready to Launch?

Choose one option above and follow the steps!

After launch, you'll have a fully functional e-commerce application! 💪
