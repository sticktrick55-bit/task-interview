<?php

namespace App\Http\Controllers;

use App\Models\Cart;
use App\Models\CartItem;
use App\Models\Product;
use App\Models\Sale;
use App\Jobs\LowStockNotification;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;

class CartController extends Controller
{
    public function index(Request $request)
    {
        try {
            $user = auth()->user();
            
            if (!$user) {
                return response()->json(['message' => 'Unauthenticated'], 401);
            }

            // Get or create cart for user with optimized query
            $cart = Cart::with(['items.product:id,name,price,stock_quantity'])
                ->where('user_id', $user->id)
                ->first();
            
            if (!$cart) {
                $cart = Cart::create(['user_id' => $user->id]);
                return response()->json([
                    'success' => true,
                    'id' => $cart->id,
                    'items' => [],
                    'total' => 0.0,
                ]);
            }

            // Map items with product data
            $items = $cart->items->map(function ($item) {
                return [
                    'id' => $item->id,
                    'product_id' => $item->product_id,
                    'product' => [
                        'id' => $item->product->id,
                        'name' => $item->product->name,
                        'price' => (float) $item->product->price,
                        'stock_quantity' => $item->product->stock_quantity,
                    ],
                    'quantity' => (int) $item->quantity,
                ];
            });

            // Calculate total
            $total = $items->sum(fn($item) => $item['product']['price'] * $item['quantity']);

            return response()->json([
                'success' => true,
                'id' => $cart->id,
                'items' => $items->values(),
                'total' => (float) $total,
            ]);
        } catch (\Exception $e) {
            Log::error('Cart index error: ' . $e->getMessage());
            return response()->json(['message' => 'Error loading cart', 'error' => $e->getMessage()], 500);
        }
    }

    public function add(Request $request)
    {
        try {
            $user = auth()->user();
            
            if (!$user) {
                return response()->json(['message' => 'Unauthenticated'], 401);
            }

            $product_id = $request->input('product_id');
            $quantity = $request->input('quantity', 1);

            // Validate inputs
            if (!$product_id || !is_numeric($quantity) || $quantity < 1) {
                return response()->json(['message' => 'Invalid product or quantity'], 422);
            }

            // Get product with lock for update to prevent race conditions
            $product = Product::lockForUpdate()->find($product_id);
            
            if (!$product) {
                return response()->json(['message' => 'Product not found'], 404);
            }

            // Get or create cart
            $cart = Cart::firstOrCreate(['user_id' => $user->id]);

            // Check if product already in cart
            $existingItem = CartItem::where('cart_id', $cart->id)
                ->where('product_id', $product_id)
                ->first();

            $totalQuantity = $existingItem ? $existingItem->quantity + $quantity : $quantity;

            // Check stock availability
            if ($product->stock_quantity < $totalQuantity) {
                return response()->json([
                    'message' => 'Insufficient stock',
                    'available' => $product->stock_quantity,
                ], 422);
            }

            // Update or create cart item
            if ($existingItem) {
                $existingItem->update(['quantity' => $totalQuantity]);
            } else {
                CartItem::create([
                    'cart_id' => $cart->id,
                    'product_id' => $product_id,
                    'quantity' => $quantity,
                ]);
            }

            // Dispatch low stock notification if needed
            if ($product->stock_quantity <= 5) {
                LowStockNotification::dispatch($product);
            }

            return $this->index($request);
        } catch (\Exception $e) {
            Log::error('Cart add error: ' . $e->getMessage() . ' | Stack: ' . $e->getTraceAsString());
            return response()->json(['message' => 'Error adding to cart', 'error' => $e->getMessage()], 500);
        }
    }

    public function update(Request $request, $itemId)
    {
        try {
            $user = auth()->user();
            
            if (!$user) {
                return response()->json(['message' => 'Unauthenticated'], 401);
            }

            $quantity = $request->input('quantity');

            if (!is_numeric($quantity) || $quantity < 1) {
                return response()->json(['message' => 'Invalid quantity'], 422);
            }

            $item = CartItem::find($itemId);
            
            if (!$item) {
                return response()->json(['message' => 'Item not found'], 404);
            }

            // Verify ownership
            if ($item->cart->user_id != $user->id) {
                return response()->json(['message' => 'Unauthorized'], 403);
            }

            $product = $item->product;
            
            if ($product->stock_quantity < $quantity) {
                return response()->json([
                    'message' => 'Insufficient stock',
                    'available' => $product->stock_quantity,
                ], 422);
            }

            $item->update(['quantity' => $quantity]);

            return $this->index($request);
        } catch (\Exception $e) {
            Log::error('Cart update error: ' . $e->getMessage());
            return response()->json(['message' => 'Error updating cart', 'error' => $e->getMessage()], 500);
        }
    }

    public function remove(Request $request, $itemId)
    {
        try {
            $user = auth()->user();
            
            if (!$user) {
                return response()->json(['message' => 'Unauthenticated'], 401);
            }

            $item = CartItem::find($itemId);
            
            if (!$item) {
                return response()->json(['message' => 'Item not found'], 404);
            }

            // Verify ownership
            if ($item->cart->user_id != $user->id) {
                return response()->json(['message' => 'Unauthorized'], 403);
            }

            $item->delete();

            return $this->index($request);
        } catch (\Exception $e) {
            Log::error('Cart remove error: ' . $e->getMessage());
            return response()->json(['message' => 'Error removing item', 'error' => $e->getMessage()], 500);
        }
    }

    public function checkout(Request $request)
    {
        try {
            $user = auth()->user();
            
            if (!$user) {
                return response()->json(['message' => 'Unauthenticated'], 401);
            }

            $cart = Cart::where('user_id', $user->id)->with('items.product')->first();

            if (!$cart || $cart->items->isEmpty()) {
                return response()->json(['message' => 'Cart is empty'], 422);
            }

            // Process checkout
            foreach ($cart->items as $item) {
                $product = $item->product;

                // Final stock check
                if ($product->stock_quantity < $item->quantity) {
                    return response()->json([
                        'message' => "Insufficient stock for {$product->name}",
                        'available' => $product->stock_quantity,
                    ], 422);
                }

                // Reduce stock
                $product->decrement('stock_quantity', $item->quantity);

                // Create sale record
                Sale::create([
                    'product_id' => $product->id,
                    'user_id' => $user->id,
                    'quantity' => $item->quantity,
                    'price' => $product->price,
                    'total' => $product->price * $item->quantity,
                    'sold_at' => now(),
                ]);

                // Check if low stock now
                if ($product->stock_quantity <= 5) {
                    LowStockNotification::dispatch($product);
                }
            }

            // Clear cart
            CartItem::where('cart_id', $cart->id)->delete();

            return response()->json([
                'success' => true,
                'message' => 'Checkout successful!',
                'id' => $cart->id,
                'items' => [],
                'total' => 0,
            ]);
        } catch (\Exception $e) {
            Log::error('Checkout error: ' . $e->getMessage());
            return response()->json(['message' => 'Checkout failed', 'error' => $e->getMessage()], 500);
        }
    }
}
