<?php

namespace Tests\Feature;

use App\Models\Instructor;
use App\Models\Registration;
use App\Models\User;
use App\Models\Venue;
use App\Models\Workshop;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class RegistrationCrudTest extends TestCase
{
    use RefreshDatabase;

    public function test_registration_can_be_created_viewed_updated_and_deleted(): void
    {
        $workshop = $this->createWorkshop();
        $this->actingAs($this->createAdmin());

        $this->get('/registrations/create')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('registrations/create')
                ->has('workshops', 1)
                ->where('workshops.0.workshop_code', $workshop->workshop_code));

        $this->post('/registrations', [
            'attendee_name' => 'Ada Example',
            'attendee_email' => 'ada@example.com',
            'attendee_phone' => '555-0100',
            'workshop_code' => $workshop->workshop_code,
            'payment_method' => 'gcash',
            'payment_status' => 'paid',
        ])->assertRedirect('/registrations');

        $registration = Registration::with('attendee')->firstOrFail();

        $this->get('/registrations')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('registrations/index')
                ->where('registrations.total', 1)
                ->where('registrations.data.0.attendee.attendee_name', 'Ada Example')
                ->where('registrations.data.0.attendee.attendee_email', 'ada@example.com')
                ->where('registrations.data.0.payment_method', 'gcash')
                ->where('registrations.data.0.payment_status', 'paid')
                ->where('registrations.data.0.workshop.workshop_title', 'Example Workshop')
                ->has('workshops', 1)
                ->where('workshops.0.workshop_code', $workshop->workshop_code));

        $this->get("/registrations/{$registration->id}")
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('registrations/show')
                ->where('registration.attendee.attendee_name', 'Ada Example'));

        $this->get("/registrations/{$registration->id}/edit")
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('registrations/edit')
                ->where('registration.workshop_code', $workshop->workshop_code));

        $this->put("/registrations/{$registration->id}", [
            'attendee_name' => 'Ada Updated',
            'attendee_email' => 'ada@example.com',
            'attendee_phone' => '555-0101',
            'workshop_code' => $workshop->workshop_code,
            'payment_method' => 'cash',
            'payment_status' => 'cancelled',
        ])->assertRedirect('/registrations');

        $this->assertDatabaseHas('attendees', [
            'id' => $registration->attendee->id,
            'attendee_name' => 'Ada Updated',
        ]);
        $this->assertDatabaseHas('registrations', [
            'id' => $registration->id,
            'payment_method' => 'cash',
            'payment_status' => 'cancelled',
        ]);

        $this->delete("/registrations/{$registration->id}")
            ->assertRedirect('/registrations');

        $this->assertDatabaseMissing('registrations', ['id' => $registration->id]);
    }

    public function test_an_attendee_cannot_register_for_the_same_workshop_twice(): void
    {
        $workshop = $this->createWorkshop();
        $this->actingAs(User::factory()->create());

        $registrationData = [
            'attendee_name' => 'Ada Example',
            'attendee_email' => 'ada@example.com',
            'attendee_phone' => '',
            'workshop_code' => $workshop->workshop_code,
            'payment_method' => 'cash',
            'payment_status' => 'pending',
        ];

        $this->post('/registrations', $registrationData)->assertRedirect('/my-registrations');
        $this->from('/registrations/create')
            ->post('/registrations', $registrationData)
            ->assertRedirect('/registrations/create')
            ->assertSessionHasErrors('workshop_code');

        $this->assertDatabaseCount('registrations', 1);
    }

    public function test_bank_transfer_cannot_be_selected_for_a_new_registration(): void
    {
        $workshop = $this->createWorkshop();
        $this->actingAs(User::factory()->create());

        $this->from('/registrations/create')
            ->post('/registrations', [
                'attendee_name' => 'Ada Example',
                'attendee_email' => 'ada@example.com',
                'attendee_phone' => '',
                'workshop_code' => $workshop->workshop_code,
                'payment_method' => 'bank_transfer',
                'payment_status' => 'pending',
            ])
            ->assertRedirect('/registrations/create')
            ->assertSessionHasErrors('payment_method');

        $this->assertDatabaseCount('registrations', 0);
    }

    public function test_early_registration_receives_a_ten_percent_discount(): void
    {
        $workshop = $this->createWorkshop(20);
        $this->actingAs(User::factory()->create());

        $this->post('/registrations', [
            'attendee_name' => 'Ada Example',
            'attendee_email' => 'ada@example.com',
            'attendee_phone' => '',
            'workshop_code' => $workshop->workshop_code,
            'payment_method' => 'cash',
            'payment_status' => 'pending',
        ])->assertRedirect('/my-registrations');

        $this->assertDatabaseHas('registrations', [
            'workshop_code' => $workshop->workshop_code,
            'registration_fee' => '90.00',
        ]);
    }

    private function createWorkshop(int $daysUntilWorkshop = 3): Workshop
    {
        $instructor = Instructor::create(['instructor_name' => 'Example Instructor']);
        $venue = Venue::create(['venue_room' => 'Example Room']);

        return Workshop::create([
            'workshop_code' => 'WORKSH',
            'workshop_title' => 'Example Workshop',
            'instructor_id' => $instructor->id,
            'venue_id' => $venue->id,
            'max_seats' => 10,
            'workshop_date' => now()->addDays($daysUntilWorkshop),
            'registration_fee' => 100,
        ]);
    }

    private function createAdmin(): User
    {
        $admin = User::factory()->create();
        $admin->forceFill(['role' => 'admin'])->save();

        return $admin;
    }
}
