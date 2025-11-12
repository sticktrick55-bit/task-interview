<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class DailySalesReportMail extends Mailable
{
    use Queueable;
    use SerializesModels;

    public function __construct(public array $report)
    {
    }

    public function envelope(): Envelope
    {
        $dateLabel = $this->report['date']->toFormattedDayDateString();

        return new Envelope(
            subject: "Daily sales report - {$dateLabel}",
        );
    }

    public function content(): Content
    {
        return new Content(
            markdown: 'emails.sales-report',
            with: [
                'report' => $this->report,
            ],
        );
    }

    public function attachments(): array
    {
        return [];
    }
}
