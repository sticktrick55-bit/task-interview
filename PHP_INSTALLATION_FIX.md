# ⚠️ PHP Installation Issue

## Problem
PHP source code was downloaded but not the compiled binary/executable.

The directory `C:\php-8.4.14` contains PHP source code, not the ready-to-use executable.

---

## Solution: Download PHP Binary (Not Source)

### Option 1: Use PHP Windows Binary (RECOMMENDED)

1. **Go to**: https://windows.php.net/download/

2. **Download NOT Visual C Build Tools - Download Compiled Binary:**
   - Look for "php-8.4.x-Win32-vs17-x64.zip" (or similar)
   - NOT the source code version

3. **Extract to a folder:**
   ```
   C:\php
   ```

4. **Add to System PATH:**
   - Open: Control Panel → System → Advanced system settings
   - Click: "Environment Variables"
   - Under "System variables", select "Path" and click "Edit"
   - Click "New"
   - Add: `C:\php`
   - Click OK on all dialogs
   - **Restart PowerShell completely**

5. **Verify installation:**
   ```
   php --version
   composer --version
   ```

---

### Option 2: Use Composer Installer (Easiest)

The Composer installer typically installs PHP automatically:

1. **Download Composer installer**: https://getcomposer.org/download/
2. **Run the installer** (it may ask for PHP location)
3. **Verify after restart:**
   ```
   composer --version
   php --version
   ```

---

## After Fixing PHP Installation

Once PHP binary is properly installed:

```bash
cd "C:\Users\Erik_\OneDrive\Desktop\JOB TASK"

# Run manual setup commands
composer install
npm install
php artisan key:generate
php artisan migrate
php artisan db:seed
npm run build
php artisan serve
```

---

## Quick Check

Run these to verify everything is working:

```powershell
php --version
composer --version
npm --version
node --version
```

All should show version numbers (not "not found").

---

## Common Issues

**Issue**: Still "not recognized" after restart
- Solution: Restart your entire computer (not just PowerShell)
- Solution: Verify PATH using `$env:PATH` includes PHP location

**Issue**: Composer not found
- Solution: Reinstall Composer installer
- Solution: Ensure PHP binary version (not source) is installed

**Issue**: Multiple PHP versions installed
- Solution: Keep only one in PATH
- Solution: Specify full path if needed

---

## If All Else Fails

Use the full path directly:

```bash
C:\php\php.exe artisan serve
```

---

**Next Step**: Download PHP Binary from https://windows.php.net/download/ and reinstall properly!
