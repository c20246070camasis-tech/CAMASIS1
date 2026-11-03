<?php

namespace App\Http\Controllers;

use App\Models\Registration;
use App\Models\Attendee;
use App\Models\Workshop;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class RegistrationController extends Controller
{
    /**
     * Display all registrations.
     */
    public function index()
    {
        $registrations = Registration::with([
            'attendee',
            'workshop',
            'payment'
        ])->get();

        return view('registrations.index', compact('registrations'));
    }

    /**
     * Show the registration form.
     */
    public function create()
    {
        $attendees = Attendee::all();
        $workshops = Workshop::all();

        return view('registrations.create', compact(
            'attendees',
            'workshops'
        ));
    }

    /**
     * Store a new registration.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'attendee_id' => 'required|exists:attendees,attendee_id',
            'workshop_code' => 'required|exists:workshops,workshop_code',
        ]);

        $workshop = Workshop::findOrFail(
            $validated['workshop_code']
        );

        return DB::transaction(function () use ($validated, $workshop) {
            $existingRegistration = Registration::where(
                'attendee_id',
                $validated['attendee_id']
            )->where(
                'workshop_code',
                $validated['workshop_code']
            )->exists();

            if ($existingRegistration) {
                return back()
                    ->withErrors([
                        'workshop_code' =>
                            'You are already registered for this workshop.'
                    ])
                    ->withInput();
            }

            $registration = Registration::create($validated);

            $registration->payment()->create([
                'payment_status' => 'pending',
            ]);

            return redirect()
                ->route('registrations.index')
                ->with('success', 'Registration created successfully.');
        });
    }

    /**
     * Display a specific registration.
     */
    public function show(Registration $registration)
    {
        $registration->load([
            'attendee',
            'workshop',
            'payment'
        ]);

        return view('registrations.show', compact('registration'));
    }

    /**
     * Show the edit form.
     */
    public function edit(Registration $registration)
    {
        $attendees = Attendee::all();
        $workshops = Workshop::all();

        return view('registrations.edit', compact(
            'registration',
            'attendees',
            'workshops'
        ));
    }

    /**
     * Update a registration.
     */
    public function update(
        Request $request,
        Registration $registration
    ) {
        $validated = $request->validate([
            'attendee_id' => 'required|exists:attendees,attendee_id',
            'workshop_code' => 'required|exists:workshops,workshop_code',
        ]);

        $duplicate = Registration::where(
            'attendee_id',
            $validated['attendee_id']
        )->where(
            'workshop_code',
            $validated['workshop_code']
        )->where(
            'registration_id',
            '!=',
            $registration->registration_id
        )->exists();

        if ($duplicate) {
            return back()
                ->withErrors([
                    'workshop_code' =>
                        'This attendee is already registered for this workshop.'
                ])
                ->withInput();
        }

        $registration->update($validated);

        return redirect()
            ->route('registrations.index')
            ->with('success', 'Registration updated successfully.');
    }

    /**
     * Delete a registration.
     */
    public function destroy(Registration $registration)
    {
        $registration->delete();

        return redirect()
            ->route('registrations.index')
            ->with('success', 'Registration deleted successfully.');
    }
}
