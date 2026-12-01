<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Attendee extends Model
{
    protected $fillable = [
        'attendee_name',
        'attendee_email',
        'attendee_phone',
    ];

    public function registrations(): HasMany
    {
        return $this->hasMany(Registration::class);
    }
}