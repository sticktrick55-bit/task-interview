<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <style>
        body { font-family: Arial, sans-serif; }
        .container { max-width: 800px; margin: 0 auto; padding: 20px; }
        .header { background-color: #4CAF50; color: white; padding: 20px; border-radius: 5px; margin-bottom: 20px; }
        .content { line-height: 1.6; color: #333; }
        .summary { background-color: #e8f5e9; border: 1px solid #4CAF50; padding: 15px; border-radius: 5px; margin: 20px 0; }
        .sales-table { width: 100%; border-collapse: collapse; margin: 20px 0; }
        .sales-table th { background-color: #f5f5f5; padding: 10px; text-align: left; border-bottom: 2px solid #ddd; }
        .sales-table td { padding: 10px; border-bottom: 1px solid #ddd; }
        .sales-table tr:hover { background-color: #f9f9f9; }
        .total-row { font-weight: bold; background-color: #f5f5f5; }
        .footer { background-color: #f5f5f5; padding: 15px; border-radius: 5px; margin-top: 20px; font-size: 12px; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>Daily Sales Report</h1>
            <p>Report Date: {{ $date }}</p>
        </div>
        
        <div class="content">
            <p>Hello Admin,</p>
            
            <p>Here is your daily sales report for {{ $date }}:</p>
            
            <div class="summary">
                <strong>Total Items Sold:</strong> {{ $totalItems }}<br>
                <strong>Total Revenue:</strong> ${{ number_format($totalRevenue, 2) }}
            </div>
            
            <table class="sales-table">
                <thead>
                    <tr>
                        <th>Product Name</th>
                        <th>Quantity</th>
                        <th>Unit Price</th>
                        <th>Total</th>
                    </tr>
                </thead>
                <tbody>
                    @foreach($sales as $sale)
                    <tr>
                        <td>{{ $sale->product->name }}</td>
                        <td>{{ $sale->quantity }}</td>
                        <td>${{ number_format($sale->price, 2) }}</td>
                        <td>${{ number_format($sale->total, 2) }}</td>
                    </tr>
                    @endforeach
                    <tr class="total-row">
                        <td colspan="3">Total Revenue:</td>
                        <td>${{ number_format($totalRevenue, 2) }}</td>
                    </tr>
                </tbody>
            </table>
            
            <p>Best regards,<br>
            Your E-Commerce System</p>
        </div>
        
        <div class="footer">
            <p>This is an automated message. Please do not reply to this email.</p>
        </div>
    </div>
</body>
</html>
