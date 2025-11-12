<?php

namespace Tests\Feature;

use App\Jobs\LowStockNotification;
use App\Models\Product;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Bus;
use Tests\TestCase;

class CartTest extends TestCase
{
    use RefreshDatabase;

    public function test_user_can_add_products_to_their_cart(): void
    {
        $user = User::factory()->create(['email_verified_at' => now()]);
        $product = Product::factory()->create(['stock_quantity' => 10]);

        $response = $this->actingAs($user)->post(route('cart.store'), [
            'product_id' => $product->id,
            'quantity' => 2,
        ]);

        $response->assertRedirect();

        $user->refresh();

        $this->assertDatabaseHas('cart_items', [
            'product_id' => $product->id,
            'cart_id' => $user->cart->id,
            'quantity' => 2,
        ]);
    }

    public function test_checkout_reduces_stock_creates_sale_and_dispatches_low_stock_notification(): void
    {
        Bus::fake();

        $user = User::factory()->create(['email_verified_at' => now()]);
        $product = Product::factory()->create([
            'stock_quantity' => 3,
            'low_stock_threshold' => 5,
        ]);

        $this->actingAs($user)->post(route('cart.store'), [
            'product_id' => $product->id,
            'quantity' => 3,
        ]);

        $user->refresh();
        $cartId = $user->cart?->id;
        $this->assertNotNull($cartId);

        $response = $this->post(route('cart.checkout'));

        $response->assertRedirect();

        $this->assertDatabaseHas('sales', [
            'product_id' => $product->id,
            'user_id' => $user->id,
            'quantity' => 3,
        ]);

        $this->assertDatabaseMissing('cart_items', [
            'product_id' => $product->id,
            'cart_id' => $cartId,
        ]);

        $product->refresh();
        $this->assertSame(0, $product->stock_quantity);

        Bus::assertDispatched(LowStockNotification::class);
    }
}

