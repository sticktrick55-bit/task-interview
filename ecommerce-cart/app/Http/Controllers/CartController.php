<?php

namespace App\Http\Controllers;

use App\Jobs\LowStockNotification;
use App\Models\CartItem;
use App\Models\Product;
use App\Models\Sale;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class CartController extends Controller
{
    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'product_id' => ['required', 'exists:products,id'],
            'quantity' => ['required', 'integer', 'min:1'],
        ]);

        $product = Product::findOrFail($validated['product_id']);

        $cart = $request->user()
            ->cart()
            ->firstOrCreate();

        $cartItem = $cart->items()
            ->where('product_id', $product->id)
            ->first();

        $newQuantity = $validated['quantity'] + ($cartItem?->quantity ?? 0);

        if ($newQuantity > $product->stock_quantity) {
            throw ValidationException::withMessages([
                'quantity' => 'Requested quantity exceeds available stock.',
            ]);
        }

        $cart->items()->updateOrCreate(
            ['product_id' => $product->id],
            ['quantity' => $newQuantity]
        );

        return back()->with('status', "{$product->name} added to your cart.");
    }

    public function update(Request $request, CartItem $cartItem): RedirectResponse
    {
        $this->authorizeCartItem($request, $cartItem);

        $validated = $request->validate([
            'quantity' => ['required', 'integer', 'min:0'],
        ]);

        $cartItem->loadMissing('product');

        if ($validated['quantity'] === 0) {
            $cartItem->delete();

            return back()->with('status', 'Item removed from your cart.');
        }

        if ($validated['quantity'] > $cartItem->product->stock_quantity) {
            throw ValidationException::withMessages([
                'quantity' => 'Requested quantity exceeds available stock.',
            ]);
        }

        $cartItem->update(['quantity' => $validated['quantity']]);

        return back()->with('status', "{$cartItem->product->name} updated in your cart.");
    }

    public function destroy(Request $request, CartItem $cartItem): RedirectResponse
    {
        $this->authorizeCartItem($request, $cartItem);

        $cartItem->delete();

        return back()->with('status', 'Item removed from your cart.');
    }

    public function checkout(Request $request): RedirectResponse
    {
        $user = $request->user();

        $cart = $user->cart()->with(['items.product'])->first();

        if (! $cart || $cart->items->isEmpty()) {
            throw ValidationException::withMessages([
                'cart' => 'Your cart is currently empty.',
            ]);
        }

        $lowStockProducts = new Collection();

        DB::transaction(function () use ($cart, $user, $lowStockProducts) {
            $cart->items->each(function (CartItem $item) use ($lowStockProducts, $user) {
                $product = Product::whereKey($item->product_id)->lockForUpdate()->firstOrFail();

                if ($item->quantity > $product->stock_quantity) {
                    throw ValidationException::withMessages([
                        'cart' => "Not enough stock available for {$product->name}.",
                    ]);
                }

                $product->decrement('stock_quantity', $item->quantity);

                $product->refresh();

                $unitPrice = (float) $product->price;

                Sale::create([
                    'user_id' => $user->id,
                    'product_id' => $product->id,
                    'quantity' => $item->quantity,
                    'unit_price' => $unitPrice,
                    'total' => $unitPrice * $item->quantity,
                    'sold_at' => now(),
                ]);

                if ($product->isLowStock()) {
                    $lowStockProducts->push($product->id);
                }
            });

            $cart->items()->delete();
        });

        $lowStockProducts->unique()->each(function ($productId) {
            $product = Product::find($productId);

            if ($product) {
                LowStockNotification::dispatch($product);
            }
        });

        return back()->with('status', 'Checkout complete! A confirmation email has been sent to the admin.');
    }

    protected function authorizeCartItem(Request $request, CartItem $cartItem): void
    {
        $cartItem->loadMissing('cart');

        if (! $cartItem->cart || $cartItem->cart->user_id !== $request->user()->id) {
            abort(403);
        }
    }
}
