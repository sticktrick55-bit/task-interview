<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        // Add indexes to carts table
        Schema::table('carts', function (Blueprint $table) {
            $table->index('user_id', 'idx_carts_user_id');
        });

        // Add indexes to cart_items table
        Schema::table('cart_items', function (Blueprint $table) {
            $table->index('cart_id', 'idx_cart_items_cart_id');
            $table->index('product_id', 'idx_cart_items_product_id');
            $table->index(['cart_id', 'product_id'], 'idx_cart_items_cart_product');
        });

        // Add indexes to products table
        Schema::table('products', function (Blueprint $table) {
            $table->index('stock_quantity', 'idx_products_stock');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('carts', function (Blueprint $table) {
            $table->dropIndex('idx_carts_user_id');
        });

        Schema::table('cart_items', function (Blueprint $table) {
            $table->dropIndex('idx_cart_items_cart_id');
            $table->dropIndex('idx_cart_items_product_id');
            $table->dropIndex('idx_cart_items_cart_product');
        });

        Schema::table('products', function (Blueprint $table) {
            $table->dropIndex('idx_products_stock');
        });
    }
};
