<?php

use App\Jobs\DailySalesReport;
use Carbon\CarbonImmutable;
use Illuminate\Foundation\Inspiring;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Schedule;

Artisan::command('inspire', function () {
    $this->comment(Inspiring::quote());
})->purpose('Display an inspiring quote');

Schedule::call(function () {
    DailySalesReport::dispatch(CarbonImmutable::yesterday()->toDateString());
})
    ->dailyAt('23:55')
    ->description('Send the daily sales report email to the admin');
