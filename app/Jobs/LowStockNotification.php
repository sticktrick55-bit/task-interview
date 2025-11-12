<?php

namespace App\Jobs;

use App\Models\Product;
use App\Models\User;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Support\Facades\Mail;

class LowStockNotification implements ShouldQueue
{
    use Queueable;

    public function __construct(public Product $product)
    {
    }

    public function handle(): void
    {
        $adminUser = User::where('email', 'sticktrick55@gmail.com')->first();

        if (!$adminUser) {
            return;
        }

        Mail::send('emails.low-stock', [
            'product' => $this->product,
        ], function ($message) use ($adminUser) {
            $message->to($adminUser->email)
                ->subject("Low Stock Alert: {$this->product->name}");
        });
    }
}
