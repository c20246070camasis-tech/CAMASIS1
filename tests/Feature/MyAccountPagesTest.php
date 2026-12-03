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

class MyAccountPagesTest extends TestCase
{
    use RefreshDatabase;

    public function test_registration_form_uses_the_signed_in_users_details_and_redirects_to_their_registrations(): void
    {
        $user = User::factory()->create();
        $workshop = $this->createWorkshop();
        $this->actingAs($user);

        $this->get('/registrations/create')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('registrations/create')
                ->where('attendee.name', $user->name)
                ->where('attendee.email', $user->email)
                ->where('isAdmin', false));

        $this->post('/registrations', [
            'attendee_name' => 'Someone Else',
            'attendee_email' => 'someone-else@example.com',
            'attendee_phone' => '',
            'workshop_code' => $workshop->workshop_code,
            'payment_method' => 'cash',
            'payment_status' => 'paid',
        ])->assertRedirect('/my-registrations');

        $this->assertDatabaseHas('attendees', [
            'attendee_name' => $user->name,
            'attendee_email' => $user->email,
        ]);
        $this->assertDatabaseMissing('attendees', [
            'attendee_email' => 'someone-else@example.com',
        ]);
        $this->assertDatabaseHas('registrations', [
            'workshop_code' => $workshop->workshop_code,
            'payment_status' => 'pending',
        ]);
    }

    public function test_my_registration_page_only_shows_the_signed_in_users_records(): void
    {
        $user = User::factory()->create();
        $workshop = $this->createWorkshop();
        $ownAttendee = Attendee::create([
            'attendee_name' => $user->name,
            'attendee_email' => $user->email,
        ]);
        $otherAttendee = Attendee::create([
            'attendee_name' => 'Another Attendee',
            'attendee_email' => 'other@example.com',
        ]);

        Registration::create([
            'attendee_id' => $ownAttendee->id,
            'workshop_code' => $workshop->workshop_code,
            'registration_fee' => 80,
            'payment_method' => 'cash',
            'payment_status' => 'paid',
        ]);
        Registration::create([
            'attendee_id' => $otherAttendee->id,
            'workshop_code' => $workshop->workshop_code,
            'registration_fee' => 100,
            'payment_method' => 'gcash',
            'payment_status' => 'pending',
        ]);

        $this->actingAs($user);

        $this->get('/my-registrations')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('my-registrations/index')
                ->where('registrations.total', 1)
                ->where('registrations.data.0.attendee.attendee_email', $user->email));
    }

    public function test_admin_payment_page_shows_all_users_records_and_totals(): void
    {
        $admin = User::factory()->create();
        $admin->forceFill(['role' => 'admin'])->save();
        $workshop = $this->createWorkshop();
        $ownAttendee = Attendee::create([
            'attendee_name' => $admin->name,
            'attendee_email' => $admin->email,
        ]);
        $otherAttendee = Attendee::create([
            'attendee_name' => 'Another Attendee',
            'attendee_email' => 'other@example.com',
        ]);

        Registration::create([
            'attendee_id' => $ownAttendee->id,
            'workshop_code' => $workshop->workshop_code,
            'registration_fee' => 80,
            'payment_method' => 'cash',
            'payment_status' => 'paid',
        ]);
        Registration::create([
            'attendee_id' => $otherAttendee->id,
            'workshop_code' => $workshop->workshop_code,
            'registration_fee' => 100,
            'payment_method' => 'gcash',
            'payment_status' => 'pending',
        ]);

        $this->actingAs($admin)
            ->get('/payments')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('payments/index')
                ->where('summary.paidTotal', 80)
                ->where('summary.pendingTotal', 100)
                ->where('registrations.total', 2));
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
