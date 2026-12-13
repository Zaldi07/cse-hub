<?php

namespace Database\Factories;

use App\Enums\VerificationStatus;
use App\Models\Achievement;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Achievement>
 */
class AchievementFactory extends Factory
{
    public function definition(): array
    {
        return [
            'user_id' => User::factory()->mahasiswa(),
            'title' => fake()->sentence(4),
            'organizer' => fake()->company(),
            'kind' => fake()->randomElement(['prestasi', 'sertifikasi']),
            'level' => fake()->randomElement(['nasional', 'provinsi', 'kampus']),
            'year' => fake()->numberBetween(2023, 2026),
            'certificate_path' => null,
            'credential_url' => fake()->url(),
            'verification_status' => VerificationStatus::Verified,
            'verification_note' => null,
            'verified_by' => null,
            'verified_at' => now(),
        ];
    }

    public function pending(): static
    {
        return $this->state(fn (array $attributes) => [
            'verification_status' => VerificationStatus::Pending,
            'verified_at' => null,
        ]);
    }
}
