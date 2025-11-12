# E-Commerce Shopping Cart Application

## 📋 Project Overview

A full-featured e-commerce shopping cart system built with Laravel 11, React, and Inertia.js. The application allows users to browse products, manage a shopping cart, and process checkouts with real-time inventory management.

## ✨ Features Implemented

### Core Features (As Required)
- ✅ **User Authentication** - Complete login/register system using Laravel Breeze
- ✅ **Browse Products** - Display all products with name, price, stock quantity, and descriptions
- ✅ **Add to Cart** - Add products with quantity selection
- ✅ **Update Cart** - Modify item quantities with +/- buttons or direct input
- ✅ **Remove Items** - Delete items from cart
- ✅ **Checkout Process** - Process purchases and deduct stock
- ✅ **Database-Backed Cart** - All cart data stored in database, user-specific (NOT session/local storage)
- ✅ **Stock Management** - Real-time stock tracking and validation
- ✅ **Low Stock Warnings** - Yellow badge when stock ≤ 5 units

### Advanced Features
- ✅ **Low Stock Notifications** - Laravel Job that sends email when stock drops to ≤ 5 units
- ✅ **Daily Sales Report** - Scheduled cron job that runs daily at 8 PM (20:00) to email sales summaries
- ✅ **Responsive Design** - Mobile-friendly UI with Tailwind CSS
- ✅ **Error Handling** - Validation, stock checks, user authorization
- ✅ **Professional Code** - Follows Laravel best practices and conventions

## 🛠 Tech Stack

- **Backend:** Laravel 11 (PHP 8.2+)
- **Frontend:** React 18 + Inertia.js
- **Database:** SQLite (can use MySQL in production)
- **Styling:** Tailwind CSS 3.3.6
- **Build Tool:** Vite 6.4.1
- **Authentication:** Laravel Breeze
- **Email:** Gmail SMTP configured
- **Queue System:** Sync driver (for development)
- **Task Scheduling:** Laravel Console Kernel

## 📁 Project Structure

```
app/
├── Http/Controllers/
│   ├── CartController.php          # Cart operations (add, update, remove, checkout)
│   ├── ProductController.php       # Product browsing
│   └── Auth/                       # Authentication controllers
├── Models/
│   ├── User.php                    # User model with cart relationship
│   ├── Product.php                 # Product model with low stock check
│   ├── Cart.php                    # Shopping cart model
│   ├── CartItem.php               # Cart line items
│   └── Sale.php                   # Completed purchase records
├── Jobs/
│   ├── LowStockNotification.php    # Email alert for low stock
│   └── DailySalesReport.php        # Daily sales email report
└── Console/Kernel.php              # Scheduled tasks

resources/
├── js/
│   ├── Pages/
│   │   ├── Dashboard.jsx           # Main shopping interface
│   │   └── Auth/                   # Login/Register pages
│   └── Components/
│       ├── ProductList.jsx         # Product grid
│       └── ShoppingCart.jsx        # Cart display and management
├── views/
│   ├── app.blade.php              # Main Blade layout
│   └── emails/
│       ├── low-stock.blade.php     # Low stock email template
│       └── sales-report.blade.php  # Daily sales report template
└── css/                            # Tailwind CSS

database/
├── migrations/                     # Database schema
└── seeders/                        # Sample data (10 products)

routes/
├── web.php                         # Web routes including API endpoints
├── api.php                         # API routes
└── auth.php                        # Authentication routes
```

## 🗄 Database Schema

### Tables
- **users** - User accounts
- **products** - Product catalog (10 sample products)
- **carts** - User shopping carts
- **cart_items** - Items in cart
- **sales** - Completed purchases

### Sample Products
1. Laptop ($999.99, 15 units)
2. Wireless Mouse ($29.99, 3 units) - Low stock ⚠️
3. USB-C Cable ($12.99, 50 units)
4. Mechanical Keyboard ($129.99, 8 units)
5. Monitor 27" ($349.99, 12 units)
6. Webcam 4K ($79.99, 4 units) - Low stock ⚠️
7. Headphones ($199.99, 20 units)
8. External SSD 1TB ($99.99, 25 units)
9. Phone Stand ($19.99, 40 units)
10. USB Hub ($44.99, 2 units) - Low stock ⚠️

## 🚀 Getting Started

### Prerequisites
- PHP 8.2+
- Node.js 18+
- Composer
- Git

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/ecommerce-cart.git
cd ecommerce-cart

# Install dependencies
composer install
npm install

# Set up environment
cp .env.example .env
php artisan key:generate

# Configure database (already using SQLite)
# Database will be created at: database/database.sqlite

# Run migrations and seed data
php artisan migrate:fresh --seed

# Build frontend assets
npm run build

# Start development server
php artisan serve
```

The application will be available at http://localhost:8000

### Test Credentials
- **Email:** test@example.com
- **Password:** password123

## 🧪 Testing the Application

1. **Login** with provided credentials
2. **Browse Products** - Click "Browse Products" tab to see all items
3. **Add to Cart** - Select quantity and click "Add to Cart"
4. **View Cart** - Click "Shopping Cart" tab to see items
5. **Update Quantities** - Use +/- buttons or enter quantity directly
6. **Remove Items** - Click "Remove" button
7. **Checkout** - Click "Proceed to Checkout" to complete purchase

### Testing Stock Validation
- Wireless Mouse, Webcam, and USB Hub have low stock
- Try adding more than available to see validation error
- Low stock badge appears on products with ≤ 5 units

### Testing Email Notifications
- **Low Stock Alert:** Triggered when adding products to cart that brings stock to ≤ 5
- **Daily Sales Report:** Runs automatically at 8 PM (20:00) daily
- Emails configured to send to: sticktrick55@gmail.com

## 📝 API Endpoints

All endpoints require user authentication (via session).

```
GET    /api/cart                 # Get user's cart
POST   /api/cart/add             # Add product to cart
PUT    /api/cart/update/{id}     # Update cart item quantity
DELETE /api/cart/remove/{id}     # Remove item from cart
POST   /api/cart/checkout        # Process checkout
GET    /api/products             # Get all products (public)
```

## 🎨 Frontend Components

### Pages
- **Dashboard** - Main shopping interface with tab navigation
- **ProductList** - Product grid with add-to-cart functionality
- **ShoppingCart** - Cart management and checkout

### UI Components
- Input fields, buttons, validation messages
- Success/error notifications
- Loading states
- Responsive grid layout

## ✅ Requirements Checklist

- ✅ Browse products with name, price, stock_quantity
- ✅ Add products to cart with quantity selection
- ✅ Update cart item quantities
- ✅ Remove items from cart
- ✅ Cart associated with authenticated user
- ✅ Cart data stored in database (not session/local storage)
- ✅ User authentication (Laravel Breeze)
- ✅ Low Stock Notification job (email when stock ≤ 5)
- ✅ Daily Sales Report scheduled job (8 PM daily)
- ✅ Stock validation and management
- ✅ Laravel best practices followed
- ✅ Tailwind CSS styling
- ✅ React + Inertia.js frontend
- ✅ Git/GitHub version control

## 📊 Key Implementation Details

### Database-Backed Cart
- Each user has one cart (created on first add)
- Cart items stored in `cart_items` table with product_id, quantity
- Queries use `WHERE user_id = ?` for security
- No session or local storage dependency

### Stock Validation
- Checked when adding to cart
- Checked when updating quantity
- Final check before checkout
- Prevents overselling

### Email Configuration
- **Mailer:** Gmail SMTP
- **From:** sticktrick55@gmail.com
- **Admin Email:** sticktrick55@gmail.com
- Uses Laravel Mail facade for reliable delivery

### Scheduled Tasks
- **Kernel.php** defines `DailySalesReport` job at 20:00 (8 PM)
- **DailySalesReport job** queries sales from previous day (00:00 to 23:59)
- Calculates total revenue and items sold
- Sends formatted email to admin

## 🔒 Security

- User authentication required for cart operations
- Cart ownership verified (user can only access their own cart)
- SQL injection prevention via Eloquent ORM
- CSRF token protection on forms
- Password hashing with bcrypt
- Authorization middleware on protected routes

## 📈 Performance Considerations

- Database queries optimized with eager loading
- Cart queries filtered by user_id
- Stock checks performed at multiple layers
- Async job processing for emails (can scale with Redis)

## 🎯 Code Quality

- Follows PSR-12 coding standards
- Uses Laravel best practices
- Models have proper relationships
- Controllers follow REST conventions
- Error handling with try-catch blocks
- Logging for debugging
- Type hints where applicable

## 📞 Support

For issues or questions about the implementation, refer to:
- Laravel Documentation: https://laravel.com/docs/12.x
- Inertia.js Documentation: https://inertiajs.com
- React Documentation: https://react.dev

## 📄 License

This project is provided for evaluation purposes.

---

**Build Time:** ~2 hours
**Last Updated:** November 12, 2025
