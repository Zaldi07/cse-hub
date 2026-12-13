<?php

namespace Database\Factories;

use App\Models\User;
use App\Models\WorkExperience;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<WorkExperience>
 */
class WorkExperienceFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'user_id' => User::factory(),
            'role' => fake()->jobTitle(),
            'company' => fake()->company(),
            'employment_type' => fake()->randomElement(['magang', 'asisten', 'paruh_waktu', 'penuh_waktu', 'freelance']),
            'location' => fake()->city(),
            'start_date' => '2024-02-01',
            'end_date' => '2024-07-31',
            'is_current' => false,
            'description' => "Membangun fitur antarmuka web menggunakan React dan TypeScript.\nMengoptimalkan performa kueri API hingga 35%.",
        ];
    }
}
