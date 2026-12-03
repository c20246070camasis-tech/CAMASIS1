<?php

namespace App\Http\Controllers;

use App\Models\Workshop;
use App\Models\Instructor;
use App\Models\Venue;
use App\Services\WorkshopService;
use App\Http\Requests\StoreWorkshopRequest;
use App\Http\Requests\UpdateWorkshopRequest;
use Illuminate\Http\Request;

class WorkshopController extends Controller
{
    public function index()
    {
        $workshops = Workshop::with(['instructor', 'venue'])
            ->withCount('registrations')
            ->latest()
            ->paginate(10);

        return inertia('workshops/index', [
            'workshops' => $workshops,
            'instructors' => Instructor::query()
                ->select(['id', 'instructor_name'])
                ->orderBy('instructor_name')
                ->get(),
            'venues' => Venue::query()
                ->select(['id', 'venue_room'])
                ->orderBy('venue_room')
                ->get(),
        ]);
    }

    public function create()
    {
        return inertia('workshops/create');
    }

    public function store(
        StoreWorkshopRequest $request,
        WorkshopService $service
    ) {
        $service->create($request->validated());

        return redirect()
            ->route('workshops.index')
            ->with('success', 'Workshop created successfully.');
    }

    public function show(Request $request, Workshop $workshop)
    {
        $workshop->load(['instructor', 'venue'])->loadCount('registrations');

        if ($request->user()->isAdmin()) {
            $workshop->load('registrations.attendee');
        }

        return inertia('workshops/show', [
            'workshop' => $workshop,
            'isAdmin' => $request->user()->isAdmin(),
        ]);
    }

    public function edit(Workshop $workshop)
    {
        return inertia('workshops/edit', [
            'workshop' => $workshop,
            'instructors' => Instructor::query()
                ->select(['id', 'instructor_name'])
                ->orderBy('instructor_name')
                ->get(),
            'venues' => Venue::query()
                ->select(['id', 'venue_room'])
                ->orderBy('venue_room')
                ->get(),
        ]);
    }

    public function update(
        UpdateWorkshopRequest $request,
        Workshop $workshop,
        WorkshopService $service
    ) {
        $service->update(
            $workshop,
            $request->validated()
        );

        return redirect()
            ->route('workshops.index')
            ->with('success', 'Workshop updated successfully.');
    }

    public function destroy(
        Workshop $workshop,
        WorkshopService $service
    ) {
        $service->delete($workshop);

        return redirect()
            ->route('workshops.index')
            ->with('success', 'Workshop deleted successfully.');
    }
}
