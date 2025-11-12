<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ProductController extends Controller
{
    public function index(Request $request): Response
    {
        $user = $request->user();

        $cart = $user->cart()->with(['items.product'])->first();

        if (! $cart) {
            $cart = $user->cart()->create();
            $cart->load(['items.product']);
        }

        $cartItems = $cart->items->map(function ($item) {
            return [
                'id' => $item->id,
                'product_id' => $item->product_id,
                'name' => $item->product?->name,
                'price' => (float) ($item->product?->price ?? 0),
                'quantity' => $item->quantity,
                'subtotal' => (float) $item->subtotal,
                'stock_quantity' => $item->product?->stock_quantity,
            ];
        })->values();

        $products = Product::orderBy('name')
            ->get()
            ->map(function (Product $product) {
                return [
                    'id' => $product->id,
                    'name' => $product->name,
                    'description' => $product->description,
                    'price' => (float) $product->price,
                    'stock_quantity' => $product->stock_quantity,
                    'low_stock_threshold' => $product->low_stock_threshold,
                    'is_low_stock' => $product->isLowStock(),
                ];
            });

        return Inertia::render('Dashboard', [
            'products' => $products,
            'cart' => [
                'items' => $cartItems,
                'total' => (float) $cartItems->sum('subtotal'),
                'is_empty' => $cartItems->isEmpty(),
            ],
            'lowStockThreshold' => (int) config('cart.low_stock_threshold'),
        ]);
    }
}
