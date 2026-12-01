<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Workshop extends Model
{
    protected $primaryKey = 'workshop_code';

    public $incrementing = false;

    protected $keyType = 'string';

    protected $fillable = [
        'workshop_code',
        'workshop_title',
        'instructor_id',
        'venue_id',
        'max_seats',
        'workshop_date',
        'registration_fee',
    ];

    protected function casts(): array
    {
        return [
            'workshop_date' => 'datetime',
            'registration_fee' => 'decimal:2',
        ];
    }

    public function instructor(): BelongsTo
    {
        return $this->belongsTo(Instructor::class);
    }

    public function venue(): BelongsTo
    {
        return $this->belongsTo(Venue::class);
    }

    public function registrations(): HasMany
    {
        return $this->hasMany(
            Registration::class,
            'workshop_code',
            'workshop_code'
        );
    }
}