<?php

namespace App\Services;

use App\Models\Instructor;
use App\Models\Venue;
use App\Models\Workshop;
use Illuminate\Support\Facades\DB;

class WorkshopService
{
    public function create(array $data): Workshop
    {
        return DB::transaction(function () use ($data) {

            $data['workshop_code'] = strtoupper(
                trim($data['workshop_code'])
            );

            $data['workshop_title'] = trim(
                $data['workshop_title']
            );

            $instructorName = trim($data['instructor_name'] ?? '');
            if ($instructorName !== '') {
                $data['instructor_id'] = Instructor::firstOrCreate([
                    'instructor_name' => $instructorName,
                ])->id;
            }
            unset($data['instructor_name']);

            $venueRoom = trim($data['venue_room'] ?? '');
            if ($venueRoom !== '') {
                $data['venue_id'] = Venue::firstOrCreate([
                    'venue_room' => $venueRoom,
                ])->id;
            }
            unset($data['venue_room']);

            return Workshop::create($data);
        });
    }

    public function update(
        Workshop $workshop,
        array $data
    ): Workshop {
        return DB::transaction(function () use ($workshop, $data) {

            $workshop->update($data);

            return $workshop->fresh();
        });
    }

    public function delete(Workshop $workshop): void
    {
        $workshop->delete();
    }
}