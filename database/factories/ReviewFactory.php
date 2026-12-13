<?php

namespace Database\Factories;

use App\Models\Review;
use App\Models\User;
use App\Models\Work;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Review>
 */
class ReviewFactory extends Factory
{
    public function definition(): array
    {
        return [
            'work_id' => Work::factory(),
            'user_id' => User::factory(),
            'rating' => fake()->numberBetween(4, 5),
            'comment' => fake()->sentence(14),
            'is_academic' => false,
        ];
    }
}
