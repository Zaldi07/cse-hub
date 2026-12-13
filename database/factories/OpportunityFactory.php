<?php

namespace Database\Factories;

use App\Enums\OpportunityType;
use App\Models\Opportunity;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/**
 * @extends Factory<Opportunity>
 */
class OpportunityFactory extends Factory
{
    public function definition(): array
    {
        $title = fake()->jobTitle();

        return [
            'created_by' => User::factory()->dosen(),
            'type' => OpportunityType::Asprak,
            'title' => $title,
            'slug' => Str::slug($title).'-'.fake()->unique()->numberBetween(100, 9999),
            'organization' => 'Lab Komputer FPMIPA',
            'course_name' => 'Pemrograman Internet',
            'location' => 'Kampus UPI, Bandung',
            'highlight' => '4 Kuota',
            'quota' => 4,
            'tags' => ['Praktikum', 'Laravel', 'React'],
            'description' => fake()->paragraphs(2, true),
            'requirements' => 'Mahasiswa aktif minimal semester 4 dengan nilai A/AB.',
            'external_url' => null,
            'deadline' => now()->addWeeks(3),
            'is_open' => true,
        ];
    }

    public function alumni(): static
    {
        return $this->state(fn (array $attributes) => [
            'type' => OpportunityType::Alumni,
            'organization' => fake()->company(),
            'course_name' => null,
            'highlight' => 'Rp 7–10 Jt/bln',
            'tags' => ['Full-time', 'Lulusan Baru'],
        ]);
    }
}
