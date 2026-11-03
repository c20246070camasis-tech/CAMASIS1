<?php

namespace App\Http\Controllers;

use App\Models\Venue;
use Illuminate\Http\Request;

class VenueController extends Controller
{
    /**
     * Display all venues.
     */
    public function index()
    {
        $venues = Venue::all();

        return view('venues.index', compact('venues'));
    }

    /**
     * Show the form for creating a venue.
     */
    public function create()
    {
        return view('venues.create');
    }

    /**
     * Store a new venue.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'venue_room' => 'required|string|max:255',
            'max_seats' => 'required|integer|min:1',
            'instructor_name' => 'required|string|max:255',
        ]);

        Venue::create($validated);

        return redirect()
            ->route('venues.index')
            ->with('success', 'Venue created successfully.');
    }

    /**
     * Display a specific venue.
     */
    public function show(Venue $venue)
    {
        return view('venues.show', compact('venue'));
    }

    /**
     * Show the form for editing a venue.
     */
    public function edit(Venue $venue)
    {
        return view('venues.edit', compact('venue'));
    }

    /**
     * Update a venue.
     */
    public function update(Request $request, Venue $venue)
    {
        $validated = $request->validate([
            'venue_room' => 'required|string|max:255',
            'max_seats' => 'required|integer|min:1',
            'instructor_name' => 'required|string|max:255',
        ]);

        $venue->update($validated);

        return redirect()
            ->route('venues.index')
            ->with('success', 'Venue updated successfully.');
    }

    /**
     * Delete a venue.
     */
    public function destroy(Venue $venue)
    {
        $venue->delete();

        return redirect()
            ->route('venues.index')
            ->with('success', 'Venue deleted successfully.');
    }
}
