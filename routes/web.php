<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AdminController;
use App\Http\Controllers\WorkshopController;
use App\Http\Controllers\RegistrationController;
use App\Http\Controllers\MyAccountController;
use App\Models\Attendee;
use App\Models\Registration;
use App\Models\Workshop;
use Illuminate\Http\Request;



Route::get('/', function () {
    return redirect('/dashboard');
})->name('home');

Route::middleware(['auth'])->group(function () {
    Route::get('/dashboard', function (Request $request) {
        $now = now();

        $upcomingEvents = Workshop::with([
            'venue',
        ])
            ->withCount('registrations')
            ->where('workshop_date', '>=', $now)
            ->orderBy('workshop_date')
            ->limit(5)
            ->get();

        if (! $request->user()->isAdmin()) {
            $email = strtolower(trim($request->user()->email));
            $myRegistrations = Registration::with('workshop')
                ->whereHas('attendee', fn ($query) => $query->where('attendee_email', $email))
                ->latest()
                ->limit(5)
                ->get();

            return inertia('user-dashboard', [
                'upcomingEvents' => $upcomingEvents,
                'myRegistrations' => $myRegistrations,
            ]);
        }

        $recentActivity = Registration::with(['attendee', 'workshop'])
            ->latest()
            ->limit(10)
            ->get();

        return inertia('dashboard', [
            'stats' => [
                'totalEvents' => Workshop::count(),
                'activeEvents' => Workshop::where('workshop_date', '>=', $now)->count(),
                'totalMembers' => Attendee::count(),
                'createdToday' => Registration::whereDate('created_at', $now->toDateString())->count(),
            ],
            'upcomingEvents' => $upcomingEvents,
            'recentActivity' => $recentActivity,
        ]);
    })->name('dashboard');

    Route::get('/workshops', [WorkshopController::class, 'index'])->name('workshops.index');

    Route::get('/registrations/create', [RegistrationController::class, 'create'])
        ->name('registrations.create');
    Route::post('/registrations', [RegistrationController::class, 'store'])
        ->name('registrations.store');

    Route::get('/my-registrations', [MyAccountController::class, 'registrations'])
        ->name('my-registrations.index');

    Route::middleware('admin')->group(function () {
        Route::get('/admin/users', [AdminController::class, 'users'])->name('admin.users.index');
        Route::get('/admin/users/{user}', [AdminController::class, 'showUser'])->name('admin.users.show');
        Route::get('/admin/users/{user}/edit', [AdminController::class, 'editUser'])->name('admin.users.edit');
        Route::put('/admin/users/{user}', [AdminController::class, 'updateUser'])->name('admin.users.update');
        Route::delete('/admin/users/{user}', [AdminController::class, 'destroyUser'])->name('admin.users.destroy');
        Route::get('/admin/reports', [AdminController::class, 'reports'])->name('admin.reports.index');
        Route::get('/payments', [MyAccountController::class, 'payments'])
            ->name('payments.index');
        Route::get('/workshops/create', [WorkshopController::class, 'create'])->name('workshops.create');
        Route::post('/workshops', [WorkshopController::class, 'store'])->name('workshops.store');
        Route::get('/workshops/{workshop}/edit', [WorkshopController::class, 'edit'])->name('workshops.edit');
        Route::put('/workshops/{workshop}', [WorkshopController::class, 'update'])->name('workshops.update');
        Route::patch('/workshops/{workshop}', [WorkshopController::class, 'update']);
        Route::delete('/workshops/{workshop}', [WorkshopController::class, 'destroy'])->name('workshops.destroy');
    });

    Route::get('/workshops/{workshop}', [WorkshopController::class, 'show'])->name('workshops.show');

    Route::middleware('admin')->group(function () {
        Route::get('/registrations', [RegistrationController::class, 'index'])->name('registrations.index');
        Route::get('/registrations/{registration}', [RegistrationController::class, 'show'])->name('registrations.show');
        Route::get('/registrations/{registration}/edit', [RegistrationController::class, 'edit'])
            ->name('registrations.edit');
        Route::put('/registrations/{registration}', [RegistrationController::class, 'update'])
            ->name('registrations.update');
        Route::patch('/registrations/{registration}', [RegistrationController::class, 'update']);
        Route::delete('/registrations/{registration}', [RegistrationController::class, 'destroy'])
            ->name('registrations.destroy');
    });
});

require __DIR__.'/auth.php';
require __DIR__.'/settings.php';
