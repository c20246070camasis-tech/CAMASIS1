<?php

namespace App\Services;

use App\Models\Attendee;
use App\Models\Registration;
use App\Models\Workshop;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class WorkshopRegistrationService
{
    public function register(
        array $attendeeData,
        string $workshopCode
    ): Registration {
        return DB::transaction(function () use (
            $attendeeData,
            $workshopCode
        ) {
            $attendeeEmail = strtolower(
                trim((string) ($attendeeData['attendee_email'] ?? ''))
            );
            $attendeePhone = preg_replace(
                '/[\s().-]+/',
                '',
                trim((string) ($attendeeData['attendee_phone'] ?? ''))
            );
            $attendeeName = trim((string) ($attendeeData['attendee_name'] ?? ''));

            if ($attendeeEmail === '' || $attendeeName === '') {
                throw ValidationException::withMessages([
                    'attendee' => 'A valid attendee name and email are required.',
                ]);
            }

            $attendeeData['attendee_email'] = $attendeeEmail;
            $attendeeData['attendee_phone'] = $attendeePhone;
            $attendeeData['attendee_name'] = $attendeeName;

            // Lock workshop while checking available seats
            $workshop = Workshop::with('venue')
                ->where('workshop_code', $workshopCode)
                ->lockForUpdate()
                ->firstOrFail();

            if ($workshop->workshop_date && now()->greaterThanOrEqualTo(
                $workshop->workshop_date
            )) {
                throw ValidationException::withMessages([
                    'workshop' => 'This workshop is no longer open for registration.',
                ]);
            }

            $venueCapacity = $workshop->venue?->max_seats ?? 0;

            // Count registrations that occupy seats
            $registeredCount = Registration::where(
                'workshop_code',
                $workshop->workshop_code
            )->whereIn('payment_status', [
                'pending',
                'paid',
            ])->count();

            if ($venueCapacity > 0 && $registeredCount >= $venueCapacity) {
                throw ValidationException::withMessages([
                    'workshop' => 'Sorry, this workshop is full.',
                ]);
            }

            // Create or reuse attendee
            $attendee = Attendee::updateOrCreate(
                [
                    'attendee_email' => $attendeeData['attendee_email'],
                ],
                [
                    'attendee_name' => $attendeeData['attendee_name'],
                    'attendee_phone' => $attendeeData['attendee_phone'],
                ]
            );

            // Apply 10% early-bird discount
            $fee = (float) $workshop->registration_fee;

            if (
                $workshop->workshop_date && now()->lte(
                    $workshop->workshop_date->copy()->subDays(14)
                )
            ) {
                $fee *= 0.90;
            }

            // Save registration
            return Registration::create([
                'attendee_id' => $attendee->attendee_id,
                'workshop_code' => $workshop->workshop_code,
                'registered_at' => now(),
                'fee_paid' => round($fee, 2),
                'payment_status' => 'pending',
            ]);
        });
    }
}
