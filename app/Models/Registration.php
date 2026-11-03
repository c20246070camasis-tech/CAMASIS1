<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Registration extends Model
{
    protected $primaryKey = 'registration_id';

    protected $fillable = [
        'attendee_id',
        'workshop_code',
        'registered_at',
        'fee_paid',
        'payment_status',
    ];

    protected function casts(): array
    {
        return [
            'registered_at' => 'datetime',
            'fee_paid' => 'decimal:2',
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