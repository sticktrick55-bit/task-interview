# Quick Start Guide

## For Windows Users

### Quick Setup (Automatic)
1. Double-click `setup.bat` in the project folder
2. Wait for all dependencies to install
3. Follow the instructions at the end

### Manual Setup (if script fails)

1. **Open PowerShell in the project folder**

2. **Install dependencies:**
   ```powershell
   composer install
   npm install
   ```

3. **Generate app key:**
   ```powershell
   php artisan key:generate
   ```

4. **Create database:**
   ```powershell
   New-Item -Path "database\database.sqlite" -Force
   ```

5. **Run migrations:**
   ```powershell
   php artisan migrate
   ```

6. **Seed sample data:**
   ```powershell
   php artisan db:seed
   ```

7. **Build frontend:**
   ```powershell
   npm run build
   ```

### Running the Application

**In first PowerShell window:**
```powershell
php artisan serve
```

**In second PowerShell window (optional, for development):**
```powershell
npm run dev
```

Then open: `http://localhost:8000`

---

## For Mac/Linux Users

### Quick Setup (Automatic)
1. Open terminal in project folder
2. Run: `chmod +x setup.sh && ./setup.sh`
3. Follow the instructions at the end

### Manual Setup

1. **Install dependencies:**
   ```bash
   composer install
   npm install
   ```

2. **Generate app key:**
   ```bash
   php artisan key:generate
   ```

3. **Create database:**
   ```bash
   touch database/database.sqlite
   ```

4. **Run migrations:**
   ```bash
   php artisan migrate
   ```

5. **Seed sample data:**
   ```bash
   php artisan db:seed
   ```

6. **Build frontend:**
   ```bash
   npm run build
   ```

### Running the Application

**Terminal 1:**
```bash
php artisan serve
```

**Terminal 2 (optional):**
```bash
npm run dev
```

Then open: `http://localhost:8000`

---

## First Time Login

After setup, you can login with:

- **Email:** `test@example.com`
- **Password:** `password123`

Or create a new account by clicking "Sign up" on the login page.

---

## What You'll See

1. **Sign Up Page** - Create new account
2. **Login Page** - Login with credentials
3. **Dashboard** - Two tabs:
   - **Browse Products** - View all available products, add to cart
   - **Shopping Cart** - View cart, update quantities, checkout

---

## Available Products

The setup includes 10 sample products:
- Laptop ($999.99) - 15 in stock
- Wireless Mouse ($29.99) - 3 in stock ⚠️ Low Stock
- USB-C Cable ($12.99) - 50 in stock
- Mechanical Keyboard ($129.99) - 8 in stock
- Monitor 27" ($349.99) - 12 in stock
- Webcam 4K ($79.99) - 4 in stock ⚠️ Low Stock
- Headphones ($199.99) - 20 in stock
- External SSD 1TB ($99.99) - 25 in stock
- Phone Stand ($19.99) - 40 in stock
- USB Hub ($44.99) - 2 in stock ⚠️ Low Stock

---

## Troubleshooting

### Issue: "Port 8000 is already in use"
```powershell
php artisan serve --port=8001
```
Then open: `http://localhost:8001`

### Issue: "Composer not found"
- Download from: https://getcomposer.org/download/
- Install it globally

### Issue: "php command not found"
- Add PHP to your system PATH
- Or use full path to php.exe

### Issue: "npm not found"
- Download Node.js from: https://nodejs.org/
- Install it (includes npm)

### Issue: Database errors
```powershell
php artisan migrate:fresh --seed
```

### Issue: Frontend not loading
```powershell
npm run build
```

---

## Features to Try

1. **Browse Products** - See all products with stock levels
2. **Add to Cart** - Add products with custom quantities
3. **Update Cart** - Change quantities or remove items
4. **Checkout** - Complete purchase (stock updates)
5. **View Low Stock** - Products with ≤5 stock show alerts
6. **Email Notifications** - Check logs for low stock alerts

---

## Need Help?

Check the full README.md file for:
- Complete project structure
- API endpoint documentation
- Database schema details
- Configuration options
- Advanced features

---

## Next Steps

1. ✅ Set up the project
2. ✅ Test the application
3. 📷 Record a walkthrough video
4. 📤 Push code to GitHub
5. 🎯 Submit the repository link

Good luck! 🚀
