<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Venue extends Model
{
    protected $fillable = [
        'venue_room',
    ];

    public function workshops(): HasMany
    {
        return $this->hasMany(Workshop::class);
    }
}