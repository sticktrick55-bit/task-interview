## Simple E-commerce Shopping Cart

A full-stack demo built with **Laravel 12**, **Inertia.js**, **React**, and **Tailwind CSS**. Authenticated users can browse products, manage a persistent shopping cart, and check out. The system automatically triggers background jobs for low stock alerts and sends a daily sales summary to an admin mailbox.

### Features
- Laravel Breeze authentication with React + Inertia front-end
- Product catalogue with stock indicators and low-stock highlighting
- User-specific cart stored in the database (no session/local-storage hacks)
- Increment/decrement quantity controls and remove actions
- Checkout workflow that writes sales records and decrements stock
- Queue job to notify an admin when a product drops below the configured threshold
- Scheduled job that emails a daily sales report
- Fully responsive dark UI built with Tailwind CSS

### Tech Stack
- PHP 8.2+, Laravel 12, Inertia.js, React 18
- Tailwind CSS, Vite, Ziggy
- SQLite (default) or configurable relational database
- Mail log driver for local email preview
- Laravel queues & scheduler

---

## Getting Started

### Prerequisites
- PHP 8.2 or newer with required extensions (`curl`, `mbstring`, `openssl`, `pdo_sqlite`, `pdo_mysql` if needed)
- Composer
- Node.js 18+ and npm
- SQLite (default) or another supported database

### Installation

```bash
cp .env.example .env                 # adjust ADMIN_EMAIL if desired
composer install
npm install
php artisan key:generate
php artisan migrate --seed           # seeds products and demo users
```

### Running the App

```bash
npm run dev                          # Vite dev server
php artisan serve                    # Laravel HTTP server
php artisan queue:work               # process queued jobs (low stock notifications)
```

To manually trigger the daily sales report email, run:

```bash
php artisan schedule:run
```

By default, emails are written to `storage/logs/laravel.log`. Configure real SMTP credentials in `.env` if you want to send mail externally.

### Default Credentials

```
Email:    test@example.com
Password: password
```

Registration redirects to the login screen with a success flash message. Newly created users must log in before accessing the dashboard.

---

## Testing

```bash
php artisan test
```

The feature suite covers cart operations, checkout logic, sales reporting, and the adjusted registration flow.

---

## Project Structure Highlights

- `app/Http/Controllers/ProductController.php` – Dashboard view with product + cart data
- `app/Http/Controllers/CartController.php` – Add/update/remove/checkout actions
- `app/Jobs/LowStockNotification.php` – Queue job for low stock alerts
- `app/Jobs/DailySalesReport.php` – Scheduled job for the daily email
- `resources/js/Pages/Dashboard.jsx` – Inertia React dashboard with cart UI
- `resources/views/emails/*` – Markdown email templates for notifications
- `routes/console.php` – Schedules the daily sales report at 23:55

---

## Notes

- The admin email defaults to `admin@example.com`. Update `ADMIN_EMAIL` in `.env` to point to your address.
- Queue driver defaults to `database`. Switch to `sync` for simple local testing.
- Stock threshold is configurable via `LOW_STOCK_THRESHOLD` (`config/cart.php`).
- Tailwind colours and layout use a dark theme that matches the welcome and dashboard views.

Happy hacking!
