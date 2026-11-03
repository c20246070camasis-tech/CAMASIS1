<?php

namespace App\Http\Controllers;

use App\Models\Attendee;
use Illuminate\Http\Request;

class AttendeeController extends Controller
{
    /**
     * Display all attendees.
     */
    public function index()
    {
        $attendees = Attendee::all();

        return view('attendees.index', compact('attendees'));
    }

    /**
     * Show the form for creating an attendee.
     */
    public function create()
    {
        return view('attendees.create');
    }

    /**
     * Store a new attendee.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'attendee_name' => 'required|string|max:255',
            'attendee_email' => 'required|email|max:255|unique:attendees,attendee_email',
            'attendee_phone' => 'required|string|max:20',
        ]);

        Attendee::create($validated);

        return redirect()
            ->route('attendees.index')
            ->with('success', 'Attendee added successfully.');
    }

    /**
     * Display a specific attendee.
     */
    public function show(Attendee $attendee)
    {
        $attendee->load('registrations');

        return view('attendees.show', compact('attendee'));
    }

    /**
     * Show the form for editing an attendee.
     */
    public function edit(Attendee $attendee)
    {
        return view('attendees.edit', compact('attendee'));
    }

    /**
     * Update an attendee.
     */
    public function update(Request $request, Attendee $attendee)
    {
        $validated = $request->validate([
            'attendee_name' => 'required|string|max:255',
            'attendee_email' => 'required|email|max:255|unique:attendees,attendee_email,' . $attendee->attendee_id . ',attendee_id',
            'attendee_phone' => 'required|string|max:20',
        ]);

        $attendee->update($validated);

        return redirect()
            ->route('attendees.index')
            ->with('success', 'Attendee updated successfully.');
    }

    /**
     * Delete an attendee.
     */
    public function destroy(Attendee $attendee)
    {
        $attendee->delete();

        return redirect()
            ->route('attendees.index')
            ->with('success', 'Attendee deleted successfully.');
    }
}
