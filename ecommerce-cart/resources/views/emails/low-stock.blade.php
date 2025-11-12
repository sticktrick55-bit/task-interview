<x-mail::message>
# Low Stock Alert

Hello Admin,

The product **{{ $product->name }}** is running low on inventory.

- Current stock: **{{ $product->stock_quantity }}**
- Low stock threshold: **{{ $product->low_stock_threshold }}**
- Unit price: **${{ number_format($product->price, 2) }}**

Please review the product in your inventory system and replenish stock if necessary.

Thanks,<br>
{{ config('app.name') }}
</x-mail::message>
