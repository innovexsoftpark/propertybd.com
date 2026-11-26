<?php

namespace Database\Seeders;

use App\Models\Amenity;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class AmenitySeeder extends Seeder
{
    public function run(): void
    {
        foreach (['Lift', 'Generator', 'Gas connection', 'Security guard', 'CCTV', 'Car parking', 'Rooftop', 'Gym', 'Swimming pool', 'Community hall', 'Fire safety', 'Water reservoir'] as $name) {
            Amenity::updateOrCreate(['slug' => Str::slug($name)], ['name' => $name]);
        }
    }
}
