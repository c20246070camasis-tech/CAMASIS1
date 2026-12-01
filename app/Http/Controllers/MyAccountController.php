<?php

namespace App\Http\Controllers;

use App\Models\Registration;
use App\Models\User;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\Request;
use Inertia\Response;

class MyAccountController extends Controller
{
    public function registrations(Request $request): Response
    {
        $registrations = $this->registrationsFor($request->user())
            ->with([
                'attendee:id,attendee_name,attendee_email',
                'workshop:workshop_code,workshop_title,workshop_date',
            ])
            ->latest()
            ->paginate(10);

        return inertia('my-registrations/index', [
            'registrations' => $registrations,
        ]);
    }

    public function payments(Request $request): Response
    {
        $query = $this->registrationsFor($request->user());

        $summary = [
            'paidTotal' => (clone $query)->where('payment_status', 'paid')->sum('registration_fee'),
            'pendingTotal' => (clone $query)->where('payment_status', 'pending')->sum('registration_fee'),
        ];

        $registrations = $query
            ->with([
                'workshop:workshop_code,workshop_title,workshop_date',
            ])
            ->latest()
            ->paginate(10);

        return inertia('my-payments/index', [
            'summary' => $summary,
            'registrations' => $registrations,
        ]);
    }

    private function registrationsFor(User $user): Builder
    {
        return Registration::query()
            ->whereHas('attendee', fn (Builder $query) => $query
                ->where('attendee_email', strtolower(trim($user->email))));
    }
}
