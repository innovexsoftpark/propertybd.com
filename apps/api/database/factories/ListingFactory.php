<?php

namespace Database\Factories;

use App\Models\Listing;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/** @extends Factory<Listing> */
class ListingFactory extends Factory
{
    public function definition(): array
    {
        $title = fake()->sentence(6);

        return [
            'user_id' => User::factory(),
            'vertical' => Listing::VERTICAL_PROPERTY,
            'purpose' => 'sale',
            'title' => $title,
            'slug' => Str::slug($title).'-'.Str::lower(Str::random(6)),
            'description' => fake()->paragraph(),
            'price' => fake()->numberBetween(1_000_000, 50_000_000),
            'status' => Listing::STATUS_PUBLISHED,
            'published_at' => now(),
        ];
    }

    public function pending(): static
    {
        return $this->state(['status' => Listing::STATUS_PENDING, 'published_at' => null]);
    }
}
