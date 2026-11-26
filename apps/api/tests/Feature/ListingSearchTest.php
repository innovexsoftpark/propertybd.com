<?php

namespace Tests\Feature;

use App\Models\CarMake;
use App\Models\Listing;
use App\Models\Location;
use Database\Seeders\CarCatalogSeeder;
use Database\Seeders\LocationSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ListingSearchTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed([LocationSeeder::class, CarCatalogSeeder::class]);
    }

    private function property(array $attrs, array $detail): Listing
    {
        $listing = Listing::factory()->create($attrs);
        $listing->property()->create($detail);

        return $listing;
    }

    public function test_only_published_listings_are_listed(): void
    {
        $this->property(['title' => 'Visible flat'], ['type' => 'flat']);
        $this->property(['title' => 'Waiting flat', 'status' => 'pending'], ['type' => 'flat']);
        $this->property(['title' => 'Expired flat', 'expires_at' => now()->subDay()], ['type' => 'flat']);

        $this->getJson('/api/v1/listings')
            ->assertOk()
            ->assertJsonPath('meta.total', 1)
            ->assertJsonPath('data.0.title', 'Visible flat');
    }

    public function test_filters_by_type_purpose_and_price(): void
    {
        $this->property(['purpose' => 'sale', 'price' => 5_000_000], ['type' => 'land', 'size' => 5, 'size_unit' => 'katha']);
        $this->property(['purpose' => 'sale', 'price' => 9_000_000], ['type' => 'flat']);
        $this->property(['purpose' => 'rent', 'price' => 30_000], ['type' => 'flat']);

        $this->getJson('/api/v1/listings?type=land')->assertJsonPath('meta.total', 1)
            ->assertJsonPath('data.0.property.size_sqft', 3600);
        $this->getJson('/api/v1/listings?purpose=rent')->assertJsonPath('meta.total', 1);
        $this->getJson('/api/v1/listings?min_price=6000000')->assertJsonPath('meta.total', 1);
    }

    public function test_a_district_search_includes_its_areas(): void
    {
        $gulshan = Location::where('slug', 'dhaka-gulshan')->firstOrFail();
        $agrabad = Location::where('slug', 'chattogram-agrabad')->firstOrFail();
        $this->property(['location_id' => $gulshan->id], ['type' => 'flat']);
        $this->property(['location_id' => $agrabad->id], ['type' => 'flat']);

        $this->getJson('/api/v1/listings?location=dhaka')->assertJsonPath('meta.total', 1);
        $this->getJson('/api/v1/listings?location=dhaka-division')->assertJsonPath('meta.total', 1);
        $this->getJson('/api/v1/listings?location=unknown-place')->assertJsonPath('meta.total', 0);
    }

    public function test_keyword_search_is_case_insensitive(): void
    {
        $this->property(['title' => 'Lake view flat in Gulshan'], ['type' => 'flat']);
        $this->property(['title' => 'Plot near the highway'], ['type' => 'land']);

        $this->getJson('/api/v1/listings?q=LAKE')->assertJsonPath('meta.total', 1);
        $this->getJson('/api/v1/listings?q=100%')->assertJsonPath('meta.total', 0);
    }

    public function test_car_search_by_make(): void
    {
        $toyota = CarMake::where('slug', 'toyota')->first();
        $car = Listing::factory()->create(['vertical' => 'car', 'title' => 'Toyota Axio 2016']);
        $car->car()->create(['car_make_id' => $toyota->id, 'year' => 2016, 'condition' => 'used']);
        $this->property([], ['type' => 'flat']);

        $this->getJson('/api/v1/listings?vertical=car&make=toyota')
            ->assertJsonPath('meta.total', 1)
            ->assertJsonPath('data.0.car.make', 'Toyota')
            ->assertJsonPath('data.0.property', null);
    }

    public function test_show_returns_a_published_listing_and_404s_otherwise(): void
    {
        $live = $this->property([], ['type' => 'house']);
        $pending = $this->property(['status' => 'pending'], ['type' => 'house']);

        $this->getJson("/api/v1/listings/{$live->slug}")->assertOk()->assertJsonPath('data.property.type', 'house');
        $this->getJson("/api/v1/listings/{$pending->slug}")->assertNotFound();
        $this->assertSame(1, $live->fresh()->views);
    }

    public function test_locations_endpoint(): void
    {
        $this->getJson('/api/v1/locations?type=division')->assertOk()->assertJsonCount(8, 'data');
        $this->getJson('/api/v1/locations?parent=dhaka')->assertOk()->assertJsonFragment(['name' => 'Gulshan']);
    }
}
