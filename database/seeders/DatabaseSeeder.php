<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Product;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // Create test user
        User::create([
            'name' => 'Test User',
            'email' => 'test@example.com',
            'password' => bcrypt('password123'),
            'email_verified_at' => now(),
        ]);

        // Create products
        $products = [
            [
                'name' => 'Laptop',
                'description' => 'High-performance laptop for work and gaming',
                'price' => 999.99,
                'stock_quantity' => 15,
            ],
            [
                'name' => 'Wireless Mouse',
                'description' => 'Ergonomic wireless mouse with long battery life',
                'price' => 29.99,
                'stock_quantity' => 3,
            ],
            [
                'name' => 'USB-C Cable',
                'description' => 'Fast charging USB-C cable (2m)',
                'price' => 12.99,
                'stock_quantity' => 50,
            ],
            [
                'name' => 'Mechanical Keyboard',
                'description' => 'RGB mechanical keyboard with 87 keys',
                'price' => 129.99,
                'stock_quantity' => 8,
            ],
            [
                'name' => 'Monitor 27"',
                'description' => '4K UHD Monitor with HDR support',
                'price' => 349.99,
                'stock_quantity' => 12,
            ],
            [
                'name' => 'Webcam 4K',
                'description' => 'Professional 4K webcam with auto-focus',
                'price' => 79.99,
                'stock_quantity' => 4,
            ],
            [
                'name' => 'Headphones',
                'description' => 'Noise-cancelling wireless headphones',
                'price' => 199.99,
                'stock_quantity' => 20,
            ],
            [
                'name' => 'External SSD 1TB',
                'description' => 'Fast USB 3.2 external SSD',
                'price' => 99.99,
                'stock_quantity' => 25,
            ],
            [
                'name' => 'Phone Stand',
                'description' => 'Adjustable phone stand for desk',
                'price' => 19.99,
                'stock_quantity' => 40,
            ],
            [
                'name' => 'USB Hub',
                'description' => '7-port USB 3.0 hub with power adapter',
                'price' => 44.99,
                'stock_quantity' => 2,
            ],
        ];

        foreach ($products as $product) {
            Product::create($product);
        }
    }
}
