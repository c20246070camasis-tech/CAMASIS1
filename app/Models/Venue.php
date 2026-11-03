<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Venue extends Model
{
    protected $primaryKey = 'venue_id';

    protected $fillable = [
        'venue_room',
        'max_seats',
        'instructor_name',
    ];

    public function workshops(): HasMany
    {
        return $this->hasMany(Workshop::class, 'venue_id', 'venue_id');
    }
}
