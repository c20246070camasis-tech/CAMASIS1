<?php

namespace Tests\Feature;

use App\Models\Instructor;
use App\Models\User;
use App\Models\Venue;
use App\Models\Workshop;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class WorkshopCreationTest extends TestCase
{
    use RefreshDatabase;

    public function test_authenticated_users_can_create_a_workshop_with_its_instructor_and_venue(): void
    {
        $this->actingAs($this->createAdmin());

        $this->get('/workshops/create')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page->component('workshops/create'));

        $workshopData = [
            'workshop_code' => ' abcd ',
            'workshop_title' => ' Library Basics ',
            'instructor_name' => ' Alex Instructor ',
            'venue_room' => ' Community Room ',
            'max_seats' => 20,
            'workshop_date' => now()->addDays(3)->format('Y-m-d H:i:s'),
            'registration_fee' => 25,
        ];

        $this->post('/workshops', $workshopData)
            ->assertRedirect('/workshops');

        $this->assertDatabaseHas('workshops', [
            'workshop_code' => 'ABCD',
            'workshop_title' => 'Library Basics',
            'max_seats' => 20,
            'registration_fee' => '25.00',
        ]);
        $this->assertDatabaseHas('instructors', ['instructor_name' => 'Alex Instructor']);
        $this->assertDatabaseHas('venues', ['venue_room' => 'Community Room']);

        $workshopData['workshop_code'] = 'ABCDEFG';
        $this->post('/workshops', $workshopData)->assertRedirect('/workshops');

        $this->assertSame(1, Instructor::count());
        $this->assertSame(1, Venue::count());
        $this->assertSame(2, Workshop::count());
    }

    public function test_workshop_code_is_not_limited_to_four_to_seven_letters(): void
    {
        $this->actingAs($this->createAdmin());

        $workshopData = [
            'workshop_code' => 'ABC',
            'workshop_title' => 'Library Basics',
            'instructor_name' => 'Alex Instructor',
            'venue_room' => 'Community Room',
            'max_seats' => 20,
            'workshop_date' => now()->addDays(3)->format('Y-m-d H:i:s'),
            'registration_fee' => 25,
        ];

        foreach (['ABC', 'ABCDEFGH', 'LAB-101'] as $code) {
            $workshopData['workshop_code'] = $code;

            $this->post('/workshops', $workshopData)
                ->assertRedirect('/workshops');
        }

        $this->assertSame(3, Workshop::count());
    }

    private function createAdmin(): User
    {
        $admin = User::factory()->create();
        $admin->forceFill(['role' => 'admin'])->save();

        return $admin;
    }
}
