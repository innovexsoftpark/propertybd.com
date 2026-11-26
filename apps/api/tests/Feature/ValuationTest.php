<?php

namespace Tests\Feature;

use App\Models\Listing;
use App\Models\Location;
use Database\Seeders\LocationSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ValuationTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(LocationSeeder::class);
    }

    private function flat(string $slug, int $price, float $sqft, array $attrs = []): void
    {
        $listing = Listing::factory()->create([
            'vertical' => 'property', 'purpose' => 'sale', 'price' => $price,
            'location_id' => Location::where('slug', $slug)->value('id'), ...$attrs,
        ]);
        $listing->property()->create(['type' => 'flat', 'size' => $sqft, 'size_unit' => 'sqft']);
    }

    public function test_estimates_from_comparables_in_the_same_area(): void
    {
        // 10k, 12k and 14k taka per sqft in Gulshan.
        $this->flat('dhaka-gulshan', 10_000_000, 1000);
        $this->flat('dhaka-gulshan', 12_000_000, 1000);
        $this->flat('dhaka-gulshan', 14_000_000, 1000);
        // Not comparable: pending, rented, elsewhere.
        $this->flat('dhaka-gulshan', 90_000_000, 1000, ['status' => 'pending']);
        $this->flat('dhaka-gulshan', 50_000, 1000, ['purpose' => 'rent']);
        $this->flat('chattogram-agrabad', 1_000_000, 1000);

        $this->getJson('/api/v1/valuation?purpose=sale&type=flat&location=dhaka-gulshan&size=1500&size_unit=sqft')
            ->assertOk()
            ->assertJsonPath('data.enough_data', true)
            ->assertJsonPath('data.comparables', 3)
            ->assertJsonPath('data.compared_in.slug', 'dhaka-gulshan')
            ->assertJsonPath('data.price_per_unit.mid', 12000)
            ->assertJsonPath('data.estimate.low', 16_500_000)
            ->assertJsonPath('data.estimate.mid', 18_000_000)
            ->assertJsonPath('data.estimate.high', 19_500_000);
    }

    public function test_widens_to_the_district_when_the_area_has_too_few(): void
    {
        $this->flat('dhaka-gulshan', 10_000_000, 1000);
        $this->flat('dhaka-banani', 10_000_000, 1000);
        $this->flat('dhaka-dhanmondi', 10_000_000, 1000);

        $this->getJson('/api/v1/valuation?purpose=sale&type=flat&location=dhaka-gulshan&size=1&size_unit=katha')
            ->assertOk()
            ->assertJsonPath('data.enough_data', true)
            ->assertJsonPath('data.compared_in.name', 'Dhaka')
            ->assertJsonPath('data.price_per_unit.mid', 7_200_000)
            ->assertJsonPath('data.estimate.mid', 7_200_000);
    }

    public function test_says_so_when_there_is_not_enough_data(): void
    {
        $this->flat('dhaka-gulshan', 10_000_000, 1000);

        $this->getJson('/api/v1/valuation?purpose=sale&type=flat&location=dhaka-gulshan&size=1000&size_unit=sqft')
            ->assertOk()
            ->assertJsonPath('data.enough_data', false)
            ->assertJsonPath('data.comparables', 1)
            ->assertJsonMissingPath('data.estimate');
    }

    public function test_rejects_bad_input(): void
    {
        $this->getJson('/api/v1/valuation?purpose=sale&type=castle&location=nowhere&size=0&size_unit=acre')
            ->assertStatus(422)
            ->assertJsonValidationErrors(['type', 'location', 'size', 'size_unit']);
    }
}
