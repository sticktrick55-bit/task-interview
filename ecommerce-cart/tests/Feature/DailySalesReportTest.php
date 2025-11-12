<?php

namespace Tests\Feature;

use App\Jobs\DailySalesReport;
use App\Mail\DailySalesReportMail;
use App\Models\Product;
use App\Models\Sale;
use App\Models\User;
use Carbon\CarbonImmutable;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Mail;
use Tests\TestCase;

class DailySalesReportTest extends TestCase
{
    use RefreshDatabase;

    public function test_it_sends_a_report_for_sales_recorded_on_the_given_day(): void
    {
        Mail::fake();

        $user = User::factory()->create();
        $product = Product::factory()->create(['price' => 25]);

        $today = CarbonImmutable::today();

        Sale::factory()->create([
            'user_id' => $user->id,
            'product_id' => $product->id,
            'quantity' => 2,
            'unit_price' => 25,
            'total' => 50,
            'sold_at' => $today->addHours(10),
        ]);

        Sale::factory()->create([
            'sold_at' => $today->subDay(),
        ]);

        $job = new DailySalesReport($today->toDateString());
        $job->handle();

        Mail::assertSent(DailySalesReportMail::class, function (DailySalesReportMail $mail) use ($product) {
            $report = $mail->report;

            return $report['items']->first()['product_name'] === $product->name
                && (int) $report['total_units'] === 2;
        });
    }
}

