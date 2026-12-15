<?php

namespace Database\Factories;

use App\Enums\CurationStatus;
use App\Enums\WorkType;
use App\Models\Category;
use App\Models\User;
use App\Models\Work;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/**
 * @extends Factory<Work>
 */
class WorkFactory extends Factory
{
    public function definition(): array
    {
        $title = fake()->sentence(3);

        return [
            'user_id' => User::factory()->mahasiswa(),
            'category_id' => Category::factory(),
            'supervisor_id' => User::factory()->dosen(),
            'title' => $title,
            'slug' => Str::slug($title).'-'.fake()->unique()->numberBetween(100, 9999),
            'type' => WorkType::AplikasiWeb,
            'is_thesis' => false,
            'summary' => fake()->sentence(12),
            'description' => fake()->paragraphs(2, true),
            'thumbnail_path' => '/images/tumbnail/algovist.png',
            'media_file_path' => null,
            'demo_url' => fake()->url(),
            'repo_url' => 'https://github.com/upi-pilkom/'.Str::slug($title),
            'primary_language' => 'TypeScript',
            'github_stars' => fake()->numberBetween(2, 85),
            'github_synced_at' => now(),
            'status' => CurationStatus::Approved,
            'curation_note' => null,
            'curated_by' => null,
            'curated_at' => now(),
            'downloads_count' => fake()->numberBetween(0, 420),
        ];
    }

    public function thesis(): static
    {
        return $this->state(fn (array $attributes) => [
            'type' => WorkType::MediaSkripsi,
            'is_thesis' => true,
            'media_file_path' => 'works/media/sample-thesis-media.zip',
        ]);
    }

    public function pending(): static
    {
        return $this->state(fn (array $attributes) => [
            'status' => CurationStatus::Pending,
            'curated_at' => null,
        ]);
    }
}
