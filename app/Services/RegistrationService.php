<?php

namespace App\Services;

use App\Models\Attendee;
use App\Models\Workshop;
use App\Models\Registration;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class RegistrationService
{
    private function getAttendee(array $data): Attendee
    {
        $email = strtolower(trim($data['attendee_email']));

        $phone = preg_replace(
            '/[^0-9+]/',
            '',
            $data['attendee_phone'] ?? ''
        );

        return Attendee::updateOrCreate(
            ['attendee_email' => $email],
            [
                'attendee_name' => trim($data['attendee_name']),
                'attendee_phone' => $phone ?: null,
            ]
        );
    }

    private function calculateFee(Workshop $workshop): float
    {
        $days = now()->startOfDay()->diffInDays(
            $workshop->workshop_date->startOfDay(),
            false
        );

        $fee = (float) $workshop->registration_fee;

        if ($days >= 14) {
            $fee *= 0.90;
        }

        return round($fee, 2);
    }

    private function ensureNotAlreadyRegistered(
        Attendee $attendee,
        Workshop $workshop,
        ?Registration $current = null
    ): void {
        $query = Registration::query()
            ->where('attendee_id', $attendee->id)
            ->where('workshop_code', $workshop->workshop_code);

        if ($current !== null) {
            $query->where('id', '!=', $current->id);
        }

        if ($query->exists()) {
            throw ValidationException::withMessages([
                'workshop_code' => 'This attendee is already registered for this workshop.',
            ]);
        }
    }

    public function create(array $data): Registration
    {
        return DB::transaction(function () use ($data) {

            $workshop = Workshop::where(
                'workshop_code',
                $data['workshop_code']
            )->lockForUpdate()->firstOrFail();

            $registered = $workshop->registrations()->count();

            if ($registered >= $workshop->max_seats) {
                throw ValidationException::withMessages([
                    'workshop_code' => 'Sorry! This workshop is already full.',
                ]);
            }

            $attendee = $this->getAttendee($data);
            $this->ensureNotAlreadyRegistered($attendee, $workshop);

            return Registration::create([
                'attendee_id' => $attendee->id,
                'workshop_code' => $workshop->workshop_code,
                'registration_fee' => $this->calculateFee($workshop),
                'payment_method' => $data['payment_method'],
                'payment_status' => $data['payment_status'],
            ]);
        });
    }

    public function update(
        Registration $registration,
        array $data
    ): Registration {
        return DB::transaction(function () use ($registration, $data) {

            $workshop = Workshop::where(
                'workshop_code',
                $data['workshop_code']
            )->lockForUpdate()->firstOrFail();

            $registered = $workshop->registrations()
                ->where('id', '!=', $registration->id)
                ->count();

            if ($registered >= $workshop->max_seats) {
                throw ValidationException::withMessages([
                    'workshop_code' => 'This workshop has no available seats.',
                ]);
            }

            $attendee = $this->getAttendee($data);
            $this->ensureNotAlreadyRegistered($attendee, $workshop, $registration);

            $registration->update([
                'attendee_id' => $attendee->id,
                'workshop_code' => $workshop->workshop_code,
                'registration_fee' => $this->calculateFee($workshop),
                'payment_method' => $data['payment_method'],
                'payment_status' => $data['payment_status'],
            ]);

            return $registration->fresh();
        });
    }

    public function delete(Registration $registration): void
    {
        $registration->delete();
    }
}