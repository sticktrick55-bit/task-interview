<?php

namespace App\Jobs;

use App\Mail\DailySalesReportMail;
use App\Models\Sale;
use Carbon\CarbonImmutable;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\SerializesModels;
use Illuminate\Support\Facades\Mail;

class DailySalesReport implements ShouldQueue
{
    use Dispatchable, Queueable, SerializesModels;

    public function __construct(public string $reportDate = '')
    {
        if ($this->reportDate === '') {
            $this->reportDate = CarbonImmutable::now()->toDateString();
        }
    }

    public static function forDate(CarbonImmutable $date): self
    {
        return new self($date->toDateString());
    }

    public function handle(): void
    {
        $date = CarbonImmutable::parse($this->reportDate)->startOfDay();

        $sales = Sale::with('product')
            ->whereBetween('sold_at', [$date, $date->endOfDay()])
            ->orderBy('sold_at')
            ->get();

        $summary = $sales
            ->groupBy('product_id')
            ->map(function ($group) {
                $product = $group->first()->product;

                return [
                    'product_name' => $product?->name ?? 'Unknown',
                    'total_units' => $group->sum('quantity'),
                    'total_revenue' => (float) $group->sum('total'),
                ];
            })
            ->values();

        $report = [
            'date' => $date,
            'total_units' => $sales->sum('quantity'),
            'total_revenue' => (float) $sales->sum('total'),
            'items' => $summary,
        ];

        $adminEmail = config('mail.admin_address');

        if ($adminEmail) {
            Mail::to($adminEmail)->send(new DailySalesReportMail($report));
        }
    }
}
