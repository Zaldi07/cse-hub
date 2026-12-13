<?php

namespace Database\Factories;

use App\Enums\ApplicationStatus;
use App\Models\Application;
use App\Models\Opportunity;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Application>
 */
class ApplicationFactory extends Factory
{
    public function definition(): array
    {
        return [
            'opportunity_id' => Opportunity::factory(),
            'user_id' => User::factory()->mahasiswa(),
            'motivation' => fake()->paragraph(),
            'status' => ApplicationStatus::Pending,
            'reviewer_note' => null,
            'reviewed_by' => null,
            'reviewed_at' => null,
        ];
    }
}
