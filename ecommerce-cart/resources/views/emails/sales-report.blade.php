<x-mail::message>
# Daily Sales Report

Report date: **{{ $report['date']->toFormattedDayDateString() }}**

@if($report['items']->isEmpty())
No sales were recorded today.
@else
| Product | Units Sold | Revenue |
| :------ | ---------: | ------: |
@foreach($report['items'] as $item)
| {{ $item['product_name'] }} | {{ $item['total_units'] }} | ${{ number_format($item['total_revenue'], 2) }} |
@endforeach

**Total Units Sold:** {{ $report['total_units'] }}  
**Total Revenue:** ${{ number_format($report['total_revenue'], 2) }}
@endif

Thanks,<br>
{{ config('app.name') }}
</x-mail::message>
