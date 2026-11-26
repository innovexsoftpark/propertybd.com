<?php

namespace Tests\Feature;

use App\Models\CarMake;
use App\Models\Listing;
use App\Models\Location;
use App\Models\User;
use Database\Seeders\CarCatalogSeeder;
use Database\Seeders\LocationSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class ListingCreateTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed([LocationSeeder::class, CarCatalogSeeder::class]);
    }

    private function base(array $extra): array
    {
        return [
            'purpose' => 'sale',
            'title' => 'Corner plot with two road access',
            'description' => 'A level, flood-free plot on a corner with roads on two sides and clear papers.',
            'price' => 12_000_000,
            'location_id' => Location::where('slug', 'dhaka-uttara')->value('id'),
            ...$extra,
        ];
    }

    public function test_guests_cannot_post(): void
    {
        $this->postJson('/api/v1/listings', $this->base(['vertical' => 'property']))->assertUnauthorized();
    }

    public function test_a_property_listing_is_created_as_pending(): void
    {
        Sanctum::actingAs($user = User::factory()->create());

        $slug = $this->postJson('/api/v1/listings', $this->base([
            'vertical' => 'property',
            'property' => ['type' => 'land', 'size' => 3, 'size_unit' => 'katha'],
        ]))->assertCreated()->assertJsonPath('data.status', 'pending')->json('data.slug');

        $listing = Listing::where('slug', $slug)->first();
        $this->assertSame($user->id, $listing->user_id);
        $this->assertEquals(2160, $listing->property->size_sqft);

        // Not public until a moderator approves it.
        $this->getJson("/api/v1/listings/{$slug}")->assertNotFound();
        $this->getJson('/api/v1/me/listings')->assertJsonPath('meta.total', 1);
    }

    public function test_a_car_listing_needs_car_details(): void
    {
        Sanctum::actingAs(User::factory()->create());
        $honda = CarMake::where('slug', 'honda')->first();

        $this->postJson('/api/v1/listings', $this->base(['vertical' => 'car', 'title' => 'Honda Civic 2019 for sale']))
            ->assertJsonValidationErrors(['car', 'car.car_make_id', 'car.year', 'car.condition']);

        $this->postJson('/api/v1/listings', $this->base([
            'vertical' => 'car', 'title' => 'Honda Civic 2019 for sale',
            'car' => ['car_make_id' => $honda->id, 'car_model_id' => $honda->models()->where('slug', 'civic')->value('id'), 'year' => 2019, 'condition' => 'used'],
        ]))->assertCreated()->assertJsonPath('data.car.model', 'Civic');
    }

    public function test_a_car_cannot_be_listed_for_rent(): void
    {
        Sanctum::actingAs(User::factory()->create());
        $honda = CarMake::where('slug', 'honda')->first();

        $this->postJson('/api/v1/listings', $this->base([
            'vertical' => 'car', 'purpose' => 'rent', 'title' => 'Honda Civic 2019 for rent',
            'car' => ['car_make_id' => $honda->id, 'year' => 2019, 'condition' => 'used'],
        ]))->assertJsonValidationErrors('purpose');
    }

    public function test_a_model_from_another_make_is_rejected(): void
    {
        Sanctum::actingAs(User::factory()->create());
        $honda = CarMake::where('slug', 'honda')->first();
        $toyotaModel = CarMake::where('slug', 'toyota')->first()->models()->value('id');

        $this->postJson('/api/v1/listings', $this->base([
            'vertical' => 'car', 'title' => 'Honda Civic 2019 for sale',
            'car' => ['car_make_id' => $honda->id, 'car_model_id' => $toyotaModel, 'year' => 2019, 'condition' => 'used'],
        ]))->assertJsonValidationErrors('car.car_model_id');
    }

    public function test_inquiry_is_saved_for_a_published_listing(): void
    {
        $listing = Listing::factory()->create();

        $this->postJson("/api/v1/listings/{$listing->slug}/inquiries", [
            'name' => 'Sumi', 'phone' => '+8801812345678', 'message' => 'Is it still available?',
        ])->assertCreated();

        $this->assertSame(1, $listing->inquiries()->count());
    }
}
