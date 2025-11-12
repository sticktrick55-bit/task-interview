<?php

namespace App\Jobs;

use App\Models\Sale;
use App\Models\User;
use Carbon\Carbon;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;
use Illuminate\Support\Facades\Mail;

class DailySalesReport implements ShouldQueue
{
    use Queueable;

    public function handle(): void
    {
        $yesterday = Carbon::yesterday()->startOfDay();
        $today = Carbon::yesterday()->endOfDay();

        $sales = Sale::whereBetween('sold_at', [$yesterday, $today])
            ->with('product')
            ->get();

        if ($sales->isEmpty()) {
            return;
        }

        $adminUser = User::where('email', 'sticktrick55@gmail.com')->first();

        if (!$adminUser) {
            return;
        }

        $totalRevenue = $sales->sum('total');
        $totalItems = $sales->sum('quantity');

        Mail::send('emails.sales-report', [
            'sales' => $sales,
            'totalRevenue' => $totalRevenue,
            'totalItems' => $totalItems,
            'date' => $yesterday->format('Y-m-d'),
        ], function ($message) use ($adminUser) {
            $message->to($adminUser->email)
                ->subject('Daily Sales Report - ' . $yesterday->format('Y-m-d'));
        });
    }
}
