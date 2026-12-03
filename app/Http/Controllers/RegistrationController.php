<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreRegistrationRequest;
use App\Http\Requests\UpdateRegistrationRequest;
use App\Models\Registration;
use App\Models\Workshop;
use App\Services\RegistrationService;
use Illuminate\Http\Request;
use Illuminate\Routing\Controller;

class RegistrationController extends Controller
{
    public function index()
    {
        $registrations = Registration::with([
            'attendee:id,attendee_name,attendee_email,attendee_phone',
            'workshop:workshop_code,workshop_title',
        ])->latest()->paginate(10);

        return inertia('registrations/index', [
            'registrations' => $registrations,
            'workshops' => Workshop::query()
                ->select(['workshop_code', 'workshop_title'])
                ->orderBy('workshop_title')
                ->get(),
        ]);
    }

    public function create(Request $request)
    {
        return inertia('registrations/create', [
            'isAdmin' => $request->user()->isAdmin(),
            'attendee' => [
                'name' => $request->user()->name,
                'email' => $request->user()->email,
            ],
            'workshops' => Workshop::query()
                ->select(['workshop_code', 'workshop_title'])
                ->orderBy('workshop_title')
                ->get(),
        ]);
    }

    public function store(
        StoreRegistrationRequest $request,
        RegistrationService $service
    ) {
        $data = $request->validated();

        if (! $request->user()->isAdmin()) {
            $data['attendee_name'] = $request->user()->name;
            $data['attendee_email'] = $request->user()->email;
            $data['payment_status'] = 'pending';
        }

        $service->create($data);

        if (! $request->user()->isAdmin()) {
            return redirect()->route('my-registrations.index')->with('success', 'Registration successful!');
        }

        return redirect()
            ->route('registrations.index')
            ->with('success', 'Registration successful!');
    }

    public function show(Registration $registration)
    {
        $registration->load([
            'attendee',
            'workshop'
        ]);

        return inertia('registrations/show', [
            'registration' => $registration
        ]);
    }

    public function edit(Registration $registration)
    {
        return inertia('registrations/edit', [
            'registration' => $registration->load('attendee'),
            'workshops' => Workshop::query()
                ->select(['workshop_code', 'workshop_title'])
                ->orderBy('workshop_title')
                ->get(),
        ]);
    }

    public function update(
        UpdateRegistrationRequest $request,
        Registration $registration,
        RegistrationService $service
    ) {
        $service->update(
            $registration,
            $request->validated()
        );

        return redirect()
            ->route('registrations.index')
            ->with('success', 'Registration updated successfully.');
    }

    public function destroy(
        Registration $registration,
        RegistrationService $service
    ) {
        $service->delete($registration);

        return redirect()
            ->route('registrations.index')
            ->with('success', 'Registration deleted successfully.');
    }
}
