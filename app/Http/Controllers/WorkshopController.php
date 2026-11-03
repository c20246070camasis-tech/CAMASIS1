<?php

namespace App\Http\Controllers;

use App\Models\Workshop;
use Illuminate\Http\Request;

class WorkshopController extends Controller
{
    /**
     * Display all workshops.
     */
    public function index()
    {
        $workshops = Workshop::with('instructor')->get();

        return view('workshops.index', compact('workshops'));
    }

    /**
     * Show the form for creating a workshop.
     */
    public function create()
    {
        return view('workshops.create');
    }

    /**
     * Store a new workshop.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'workshop_code' => 'required|string|max:255|unique:workshops,workshop_code',
            'workshop_title' => 'required|string|max:255',
            'instructor_id' => 'required|exists:instructors,instructor_id',
            'venue_room' => 'required|string|max:255',
            'max_seats' => 'required|integer|min:1',
            'workshop_date' => 'required|date',
            'registration_fee' => 'required|numeric|min:0',
        ]);

        Workshop::create($validated);

        return redirect()
            ->route('workshops.index')
            ->with('success', 'Workshop created successfully.');
    }

    /**
     * Display a specific workshop.
     */
    public function show(Workshop $workshop)
    {
        $workshop->load('instructor', 'registrations');

        return view('workshops.show', compact('workshop'));
    }

    /**
     * Show the form for editing a workshop.
     */
    public function edit(Workshop $workshop)
    {
        return view('workshops.edit', compact('workshop'));
    }

    /**
     * Update a workshop.
     */
    public function update(Request $request, Workshop $workshop)
    {
        $validated = $request->validate([
            'workshop_title' => 'required|string|max:255',
            'instructor_id' => 'required|exists:instructors,instructor_id',
            'venue_room' => 'required|string|max:255',
            'max_seats' => 'required|integer|min:1',
            'workshop_date' => 'required|date',
            'registration_fee' => 'required|numeric|min:0',
        ]);

        $workshop->update($validated);

        return redirect()
            ->route('workshops.index')
            ->with('success', 'Workshop updated successfully.');
    }

    /**
     * Delete a workshop.
     */
    public function destroy(Workshop $workshop)
    {
        $workshop->delete();

        return redirect()
            ->route('workshops.index')
            ->with('success', 'Workshop deleted successfully.');
    }
}
