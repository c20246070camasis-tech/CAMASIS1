<?php

namespace App\Http\Controllers;

use App\Models\Attendee;
use App\Models\Registration;
use App\Models\User;
use App\Models\Workshop;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Response as InertiaResponse;

class AdminController extends Controller
{
    public function users(): InertiaResponse
    {
        return inertia('admin/users/index', [
            'users' => User::query()
                ->where('id', '!=', auth()->id())
                ->select(['id', 'name', 'email', 'role', 'created_at'])
                ->latest()
                ->paginate(15),
        ]);
    }

    public function showUser(User $user): InertiaResponse
    {
        return inertia('admin/users/show', [
            'user' => $user->only(['id', 'name', 'email', 'role', 'created_at']),
        ]);
    }

    public function editUser(User $user): InertiaResponse
    {
        return inertia('admin/users/edit', [
            'user' => $user->only(['id', 'name', 'email', 'role']),
            'canChangeRole' => ! auth()->user()->is($user),
        ]);
    }

    public function updateUser(Request $request, User $user): RedirectResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'role' => ['sometimes', 'required', Rule::in(['admin', 'user'])],
        ]);

        if (isset($validated['role']) && $request->user()->is($user) && $validated['role'] !== $user->role) {
            return back()->withErrors(['role' => 'You cannot change your own role.']);
        }

        if (isset($validated['role']) && $user->isAdmin() && $validated['role'] === 'user' && User::where('role', 'admin')->count() <= 1) {
            return back()->withErrors(['role' => 'At least one admin account must remain.']);
        }

        $user->name = $validated['name'];
        if (isset($validated['role'])) {
            $user->role = $validated['role'];
        }
        $user->save();

        return redirect()->route('admin.users.index')->with('success', 'User updated.');
    }

    public function destroyUser(Request $request, User $user): RedirectResponse
    {
        if ($request->user()->is($user)) {
            return back()->withErrors(['user' => 'You cannot delete your own account.']);
        }

        if ($user->isAdmin() && User::where('role', 'admin')->count() <= 1) {
            return back()->withErrors(['user' => 'At least one admin account must remain.']);
        }

        $user->delete();

        return redirect()->route('admin.users.index')->with('success', 'User deleted.');
    }

    public function reports(): InertiaResponse
    {
        $registrations = Registration::query();
        $paid = (clone $registrations)->where('payment_status', 'paid');
        $pending = (clone $registrations)->where('payment_status', 'pending');
        $cancelled = (clone $registrations)->where('payment_status', 'cancelled');

        return inertia('admin/reports/index', [
            'summary' => [
                'totalUsers' => User::count(),
                'totalAttendees' => Attendee::count(),
                'totalWorkshops' => Workshop::count(),
                'totalRegistrations' => (clone $registrations)->count(),
                'paidCount' => (clone $paid)->count(),
                'pendingCount' => (clone $pending)->count(),
                'cancelledCount' => (clone $cancelled)->count(),
                'paidTotal' => (clone $paid)->sum('registration_fee'),
                'pendingTotal' => (clone $pending)->sum('registration_fee'),
            ],
        ]);
    }
}
