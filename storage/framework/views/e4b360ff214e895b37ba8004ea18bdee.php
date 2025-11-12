<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <style>
        body { font-family: Arial, sans-serif; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background-color: #f5f5f5; padding: 20px; border-radius: 5px; margin-bottom: 20px; }
        .content { line-height: 1.6; color: #333; }
        .alert { background-color: #fff3cd; border: 1px solid #ffc107; padding: 15px; border-radius: 5px; margin: 20px 0; }
        .footer { background-color: #f5f5f5; padding: 15px; border-radius: 5px; margin-top: 20px; font-size: 12px; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>Low Stock Alert</h1>
        </div>
        
        <div class="content">
            <p>Hello Admin,</p>
            
            <p>This is an alert notification for your e-commerce store:</p>
            
            <div class="alert">
                <strong>Product:</strong> <?php echo e($product->name); ?><br>
                <strong>Current Stock:</strong> <?php echo e($product->stock_quantity); ?> units<br>
                <strong>Price:</strong> $<?php echo e(number_format($product->price, 2)); ?>

            </div>
            
            <p>The stock level for this product has dropped to <?php echo e($product->stock_quantity); ?> units, which is below the low stock threshold of 5 units.</p>
            
            <p>Please consider restocking this item to avoid stock-outs.</p>
            
            <p>Best regards,<br>
            Your E-Commerce System</p>
        </div>
        
        <div class="footer">
            <p>This is an automated message. Please do not reply to this email.</p>
        </div>
    </div>
</body>
</html>
<?php /**PATH C:\Users\Erik_\OneDrive\Desktop\JOB TASK\resources\views/emails/low-stock.blade.php ENDPATH**/ ?>