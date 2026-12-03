<?php

namespace Tests\Feature;

use App\Models\Attendee;
use App\Models\Instructor;
use App\Models\Registration;
use App\Models\User;
use App\Models\Venue;
use App\Models\Workshop;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class RoleBasedAccessTest extends TestCase
{
    use RefreshDatabase;

    public function test_regular_users_can_browse_but_cannot_manage_workshops_or_all_registrations(): void
    {
        $user = User::factory()->create();
        $workshop = $this->createWorkshop();
        $this->actingAs($user);

        $this->get('/workshops')->assertOk();
        $this->get("/workshops/{$workshop->workshop_code}")
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('workshops/show')
                ->where('isAdmin', false)
                ->missing('workshop.registrations'));

        $this->get('/workshops/create')->assertForbidden();
        $this->get("/workshops/{$workshop->workshop_code}/edit")->assertForbidden();
        $this->post('/workshops', [])->assertForbidden();
        $this->get('/registrations')->assertForbidden();
        $this->get('/payments')->assertForbidden();
        $this->get('/admin/users')->assertForbidden();
        $this->get('/admin/reports')->assertForbidden();

        $attendee = Attendee::create([
            'attendee_name' => $user->name,
            'attendee_email' => $user->email,
        ]);
        $registration = Registration::create([
            'attendee_id' => $attendee->id,
            'workshop_code' => $workshop->workshop_code,
            'registration_fee' => 100,
            'payment_method' => 'cash',
            'payment_status' => 'pending',
        ]);
        $this->get("/registrations/{$registration->id}")->assertForbidden();
    }

    public function test_admins_can_manage_workshops_and_see_registration_ids_on_the_dashboard(): void
    {
        $admin = User::factory()->create();
        $admin->forceFill(['role' => 'admin'])->save();
        $workshop = $this->createWorkshop();
        $attendee = Attendee::create([
            'attendee_name' => 'Ada Example',
            'attendee_email' => 'ada@example.com',
        ]);
        $registration = Registration::create([
            'attendee_id' => $attendee->id,
            'workshop_code' => $workshop->workshop_code,
            'registration_fee' => 100,
            'payment_method' => 'cash',
            'payment_status' => 'pending',
        ]);

        $this->actingAs($admin);

        $this->get('/workshops/create')->assertOk();
        $this->get('/registrations')->assertOk();
        $this->get('/admin/users')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('admin/users/index')
                ->where('users.total', 0));
        $this->get('/admin/reports')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('admin/reports/index')
                ->where('summary.totalUsers', 1)
                ->where('summary.totalAttendees', 1)
                ->where('summary.totalWorkshops', 1)
                ->where('summary.totalRegistrations', 1)
                ->where('summary.paidTotal', 0)
                ->where('summary.pendingTotal', 100)
                ->where('summary.pendingCount', 1));
        $this->get('/dashboard')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('dashboard')
                ->where('recentActivity.0.id', $registration->id)
                ->where('recentActivity.0.attendee.attendee_name', 'Ada Example'));
    }

    private function createWorkshop(): Workshop
    {
        $instructor = Instructor::create(['instructor_name' => 'Example Instructor']);
        $venue = Venue::create(['venue_room' => 'Example Room']);

        return Workshop::create([
            'workshop_code' => 'WORKSH',
            'workshop_title' => 'Example Workshop',
            'instructor_id' => $instructor->id,
            'venue_id' => $venue->id,
            'max_seats' => 10,
            'workshop_date' => now()->addDays(3),
            'registration_fee' => 100,
        ]);
    }
}
