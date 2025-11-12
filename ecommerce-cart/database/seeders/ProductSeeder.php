<?php

namespace Database\Seeders;

use App\Models\Product;
use Illuminate\Database\Seeder;

class ProductSeeder extends Seeder
{
    public function run(): void
    {
        $products = [
            ['Noise Cancelling Headphones', 249.00, 18],
            ['Mechanical Keyboard', 129.00, 12],
            ['Wireless Mouse', 59.00, 8],
            ['4K Monitor', 399.00, 6],
            ['USB-C Hub', 79.00, 5],
            ['Ergonomic Chair', 549.00, 3],
            ['Smart Desk Lamp', 99.00, 9],
            ['Portable SSD 1TB', 179.00, 7],
            ['Bluetooth Speaker', 149.00, 4],
            ['Webcam 1080p', 89.00, 10],
        ];

        foreach ($products as [$name, $price, $stock]) {
            Product::factory()->create([
                'name' => $name,
                'price' => $price,
                'stock_quantity' => $stock,
                'description' => fake()->paragraph(),
            ]);
        }
    }
}
