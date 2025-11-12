# E-Commerce Shopping Cart Application

A modern, full-stack e-commerce shopping cart application built with Laravel, Inertia.js, and React. This application demonstrates a complete implementation of product browsing, cart management, and checkout functionality with queue-based notifications.

## Features

- **User Authentication**: Complete authentication system using Laravel Breeze with email verification
- **Product Catalog**: Browse and search available products with stock information
- **Shopping Cart**: Add, update, and remove items from cart (user-specific storage)
- **Checkout Process**: Complete checkout with order creation and stock management
- **Low Stock Notifications**: Automated email alerts when product stock falls below 5 units
- **Daily Sales Report**: Scheduled job that sends daily sales reports to admin email
- **Responsive Design**: Modern UI built with Tailwind CSS and React

## Tech Stack

### Backend
- Laravel 11
- Laravel Breeze (Authentication)
- Laravel Queue System
- Laravel Scheduler (Cron Jobs)
- SQLite Database

### Frontend
- React 18
- Inertia.js
- Tailwind CSS
- Axios for API calls

### Additional
- Node.js & NPM
- Composer

## Installation & Setup

### Prerequisites
- PHP 8.1 or higher
- Composer
- Node.js 16+ and npm
- Git

### Step 1: Clone or Extract the Project

```bash
cd "JOB TASK"
```

### Step 2: Install PHP Dependencies

```bash
composer install
```

### Step 3: Install Node Dependencies

```bash
npm install
```

### Step 4: Generate Application Key

```bash
php artisan key:generate
```

### Step 5: Create Database

The project uses SQLite by default. Create the database file:

```bash
touch database/database.sqlite
```

### Step 6: Run Migrations

```bash
php artisan migrate
```

### Step 7: Seed Database with Sample Data

```bash
php artisan db:seed
```

This will create:
- Sample users (including admin account)
- 10 sample products with various stock levels
- Some products with low stock to demonstrate notifications

### Step 8: Build Frontend Assets

```bash
npm run build
```

For development with hot reload:

```bash
npm run dev
```

### Step 9: Start the Application

In one terminal, start the Laravel development server:

```bash
php artisan serve
```

The application will be available at: `http://localhost:8000`

### Default Test Credentials

- **Email**: test@example.com
- **Password**: password123

Admin Email (for notifications): sticktrick55@gmail.com

## Project Structure

```
JOB TASK/
├── app/
│   ├── Http/
│   │   ├── Controllers/
│   │   │   ├── Auth/                 # Authentication controllers
│   │   │   ├── ProductController.php
│   │   │   └── CartController.php
│   │   └── Middleware/
│   ├── Models/
│   │   ├── User.php
│   │   ├── Product.php
│   │   ├── Cart.php
│   │   ├── CartItem.php
│   │   └── Sale.php
│   ├── Jobs/
│   │   ├── LowStockNotification.php
│   │   └── DailySalesReport.php
│   └── Console/
│       └── Kernel.php                # Task scheduler
├── database/
│   ├── migrations/                   # Database schema files
│   └── seeders/
├── resources/
│   ├── js/
│   │   ├── Pages/
│   │   │   ├── Auth/                 # Authentication pages
│   │   │   └── Dashboard.jsx
│   │   ├── Components/
│   │   │   ├── ProductList.jsx
│   │   │   ├── ShoppingCart.jsx
│   │   │   └── UI Components
│   │   ├── Layouts/
│   │   │   └── GuestLayout.jsx
│   │   └── app.jsx
│   ├── css/
│   │   └── app.css
│   └── views/
│       ├── app.blade.php             # Main Blade template
│       └── emails/
│           ├── low-stock.blade.php
│           └── sales-report.blade.php
├── routes/
│   ├── api.php                       # API routes
│   ├── web.php                       # Web routes
│   └── auth.php                      # Auth routes
├── config/
│   ├── mail.php                      # Mail configuration
│   └── queue.php                     # Queue configuration
├── .env                              # Environment variables
├── package.json
├── composer.json
└── vite.config.js
```

## Database Schema

### Products Table
- id (Primary Key)
- name (string)
- description (text)
- price (decimal)
- stock_quantity (integer)
- timestamps

### Users Table
- id (Primary Key)
- name (string)
- email (string, unique)
- email_verified_at (timestamp)
- password (string)
- timestamps

### Carts Table
- id (Primary Key)
- user_id (Foreign Key)
- timestamps

### Cart Items Table
- id (Primary Key)
- cart_id (Foreign Key)
- product_id (Foreign Key)
- quantity (integer)
- timestamps

### Sales Table
- id (Primary Key)
- product_id (Foreign Key)
- user_id (Foreign Key)
- quantity (integer)
- price (decimal)
- total (decimal)
- sold_at (timestamp)
- timestamps

## API Endpoints

### Products
- `GET /api/products` - Get all products
- `GET /api/products/{id}` - Get single product

### Cart (Authenticated)
- `GET /api/cart` - Get user's cart
- `POST /api/cart/add` - Add product to cart
- `PUT /api/cart/update/{id}` - Update cart item quantity
- `DELETE /api/cart/remove/{id}` - Remove item from cart
- `POST /api/cart/checkout` - Checkout and complete purchase

## Features in Detail

### 1. Product Management
- View all available products with detailed information
- Real-time stock level display
- Low stock indicators (when stock ≤ 5 units)
- Product search and browse functionality

### 2. Shopping Cart
- User-specific cart persistence in database
- Add products with custom quantities
- Update cart item quantities
- Remove items from cart
- View cart total automatically calculated
- Stock validation before adding/checkout

### 3. Checkout Process
- Complete order checkout
- Automatic stock deduction
- Order records saved to Sales table
- Clear cart after successful checkout
- Real-time feedback on checkout status

### 4. Queue Jobs

#### Low Stock Notification Job
- Triggered when product stock ≤ 5 units
- Sends email to admin (sticktrick55@gmail.com)
- Includes product name and current stock level
- Runs asynchronously

#### Daily Sales Report Job
- Scheduled to run daily at 8 PM (20:00)
- Sends detailed report of all sales from previous day
- Includes product names, quantities, and revenue
- Uses Laravel's Task Scheduler (Artisan Scheduler)

### 5. Authentication
- User registration with email verification
- Secure login/logout
- Password reset functionality
- Session-based authentication
- Protected routes and API endpoints

## Configuration

### Email Configuration

Edit `.env` file to configure email settings:

```env
MAIL_MAILER=smtp
MAIL_HOST=smtp.gmail.com
MAIL_PORT=587
MAIL_USERNAME=your-email@gmail.com
MAIL_PASSWORD=your-app-password
MAIL_ENCRYPTION=tls
MAIL_FROM_ADDRESS=your-email@gmail.com
```

### Queue Configuration

For production, you may want to use a better queue driver:

```env
QUEUE_CONNECTION=database
# or use "sync" for testing (jobs execute immediately)
```

### Database Configuration

The project uses SQLite by default. To use MySQL, update `.env`:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=ecommerce_cart
DB_USERNAME=root
DB_PASSWORD=
```

## Testing the Application

### User Registration
1. Go to `http://localhost:8000/register`
2. Create a new account
3. You'll be automatically logged in and redirected to dashboard

### Browsing Products
1. Click on "Browse Products" tab
2. View available products with descriptions and prices
3. Check stock levels for each product

### Adding to Cart
1. Select quantity for a product
2. Click "Add to Cart"
3. Product will be added to your user's cart

### Managing Cart
1. Switch to "Shopping Cart" tab
2. Update quantities using +/- buttons or input field
3. Remove items with "Remove" button
4. View cart total

### Checkout
1. In Shopping Cart tab, click "Proceed to Checkout"
2. Stock will be deducted
3. Order will be created
4. Cart will be cleared

## Queue Jobs Setup

### Running Queue Worker (Development)
For testing with queue jobs, run the queue worker:

```bash
php artisan queue:work
```

### Scheduler Setup (Production)
Add this to your server's cron:

```bash
* * * * * cd /path/to/project && php artisan schedule:run >> /dev/null 2>&1
```

This ensures the daily sales report runs at scheduled time.

## Troubleshooting

### Database Issues
```bash
# Reset database completely
php artisan migrate:fresh --seed

# Check migrations status
php artisan migrate:status
```

### Queue Issues
```bash
# Test queue connection
php artisan queue:failed

# Clear failed jobs
php artisan queue:retry all
php artisan queue:flush
```

### Cache Issues
```bash
# Clear all caches
php artisan cache:clear
php artisan view:clear
php artisan config:cache
```

### Frontend Build Issues
```bash
# Rebuild frontend
npm run build

# Or for development
npm run dev
```

## Security Considerations

1. **Authentication**: All cart operations require authentication
2. **Authorization**: Users can only access their own cart
3. **Input Validation**: All inputs validated on server-side
4. **CSRF Protection**: All POST/PUT/DELETE requests protected
5. **Stock Validation**: Prevents overselling through validation
6. **Email Security**: Uses Gmail App Password (not regular password)

## Performance Tips

1. Cache product list for 1 hour
2. Use pagination for products in production
3. Consider using Redis for queue in production
4. Index frequently queried database columns
5. Use CDN for static assets

## Future Enhancements

- Product filtering and sorting
- User order history
- Payment gateway integration (Stripe, PayPal)
- Admin dashboard for managing products
- Product reviews and ratings
- Wishlists/favorites
- Apply discount codes
- Email receipts after purchase
- Admin inventory management

## License

This project is open source and available for educational purposes.

## Support

For issues or questions, please refer to the Laravel and Inertia.js documentation:
- Laravel: https://laravel.com/docs
- Inertia.js: https://inertiajs.com/
- Tailwind CSS: https://tailwindcss.com/

## Author

Created for job interview task demonstration.
