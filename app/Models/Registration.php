<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Registration extends Model
{
    protected $fillable = [
        'attendee_id',
        'workshop_code',
        'registration_fee',
        'payment_method',
        'payment_status',
    ];

    protected function casts(): array
    {
        return [
            'registration_fee' => 'decimal:2',
        ];
    }

    public function attendee(): BelongsTo
    {
        return $this->belongsTo(Attendee::class);
    }

    public function workshop(): BelongsTo
    {
        return $this->belongsTo(
            Workshop::class,
            'workshop_code',
            'workshop_code'
        );
    }
}