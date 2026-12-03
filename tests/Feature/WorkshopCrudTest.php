<?php

namespace Tests\Feature;

use App\Models\Instructor;
use App\Models\User;
use App\Models\Venue;
use App\Models\Workshop;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class WorkshopCrudTest extends TestCase
{
    use RefreshDatabase;

    public function test_workshops_can_be_listed_viewed_updated_and_deleted(): void
    {
        $workshop = $this->createWorkshop();
        $this->actingAs($this->createAdmin());

        $this->get('/workshops')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('workshops/index')
                ->where('workshops.data.0.workshop_code', $workshop->workshop_code)
                ->where('workshops.data.0.instructor_id', $workshop->instructor_id)
                ->where('workshops.data.0.venue_id', $workshop->venue_id)
                ->has('instructors', 1)
                ->has('venues', 1));

        $this->get("/workshops/{$workshop->workshop_code}")
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('workshops/show')
                ->where('workshop.workshop_title', 'Example Workshop')
                ->where('workshop.instructor.instructor_name', 'Example Instructor')
                ->where('workshop.venue.venue_room', 'Example Room'));

        $this->get("/workshops/{$workshop->workshop_code}/edit")
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('workshops/edit')
                ->where('workshop.workshop_code', $workshop->workshop_code)
                ->has('instructors', 1)
                ->has('venues', 1));

        $this->put("/workshops/{$workshop->workshop_code}", [
            'workshop_title' => 'Updated Workshop',
            'instructor_id' => $workshop->instructor_id,
            'venue_id' => $workshop->venue_id,
            'max_seats' => 15,
            'workshop_date' => now()->addDays(5)->format('Y-m-d H:i:s'),
            'registration_fee' => 30,
        ])->assertRedirect('/workshops');

        $this->assertDatabaseHas('workshops', [
            'workshop_code' => $workshop->workshop_code,
            'workshop_title' => 'Updated Workshop',
            'max_seats' => 15,
            'registration_fee' => '30.00',
        ]);

        $this->delete("/workshops/{$workshop->workshop_code}")
            ->assertRedirect('/workshops');

        $this->assertDatabaseMissing('workshops', [
            'workshop_code' => $workshop->workshop_code,
        ]);
    }

    private function createWorkshop(): Workshop
    {
        $instructor = Instructor::create(['instructor_name' => 'Example Instructor']);
        $venue = Venue::create(['venue_room' => 'Example Room']);

        return Workshop::create([
            'workshop_code' => 'EXAMPLE',
            'workshop_title' => 'Example Workshop',
            'instructor_id' => $instructor->id,
            'venue_id' => $venue->id,
            'max_seats' => 10,
            'workshop_date' => now()->addDays(3),
            'registration_fee' => 25,
        ]);
    }

    private function createAdmin(): User
    {
        $admin = User::factory()->create();
        $admin->forceFill(['role' => 'admin'])->save();

        return $admin;
    }
}
