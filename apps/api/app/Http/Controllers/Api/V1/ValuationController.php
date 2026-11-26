<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\Listing;
use App\Models\Location;
use App\Models\PropertyDetail;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

/**
 * Instant price estimate from the asking prices of similar published listings.
 * It is not a certified valuation: it only summarises what sellers on the site ask.
 */
class ValuationController extends Controller
{
    /** Fewer comparables than this and we say there is not enough data. */
    public const MIN_COMPARABLES = 3;

    public function estimate(Request $request): JsonResponse
    {
        $f = $request->validate([
            'purpose' => ['required', Rule::in(Listing::PURPOSES)],
            'type' => ['required', Rule::in(['flat', 'house', 'land', 'commercial'])],
            'location' => ['required', 'string', 'max:120', 'exists:locations,slug'],
            'size' => ['required', 'numeric', 'gt:0', 'max:100000000'],
            'size_unit' => ['required', Rule::in(array_keys(PropertyDetail::SQFT_PER_UNIT))],
        ]);

        $sqftPerUnit = PropertyDetail::SQFT_PER_UNIT[$f['size_unit']];
        $sizeSqft = $f['size'] * $sqftPerUnit;

        // Start in the chosen area; if it has too few comparables, widen to its parent (e.g. the district).
        $location = Location::where('slug', $f['location'])->firstOrFail();
        $scope = $location;
        $rates = $this->ratesPerSqft($f['purpose'], $f['type'], $scope);
        while (count($rates) < self::MIN_COMPARABLES && $scope->parent) {
            $scope = $scope->parent;
            $rates = $this->ratesPerSqft($f['purpose'], $f['type'], $scope);
        }

        $base = [
            'purpose' => $f['purpose'],
            'type' => $f['type'],
            'size' => (float) $f['size'],
            'size_unit' => $f['size_unit'],
            'location' => ['slug' => $location->slug, 'name' => $location->name],
            'compared_in' => ['slug' => $scope->slug, 'name' => $scope->name, 'type' => $scope->type],
            'comparables' => count($rates),
        ];

        if (count($rates) < self::MIN_COMPARABLES) {
            return response()->json(['data' => [...$base, 'enough_data' => false]]);
        }

        sort($rates);
        $low = $this->percentile($rates, 0.25);
        $mid = $this->percentile($rates, 0.5);
        $high = $this->percentile($rates, 0.75);

        return response()->json(['data' => [
            ...$base,
            'enough_data' => true,
            'price_per_unit' => [
                'low' => (int) round($low * $sqftPerUnit),
                'mid' => (int) round($mid * $sqftPerUnit),
                'high' => (int) round($high * $sqftPerUnit),
            ],
            'estimate' => [
                'low' => (int) round($low * $sizeSqft),
                'mid' => (int) round($mid * $sizeSqft),
                'high' => (int) round($high * $sizeSqft),
            ],
        ]]);
    }

    /** Asking price per sqft of each published listing of this purpose and type inside the location. */
    private function ratesPerSqft(string $purpose, string $type, Location $scope): array
    {
        return Listing::published()
            ->where('vertical', Listing::VERTICAL_PROPERTY)
            ->where('purpose', $purpose)
            ->whereIn('location_id', $scope->descendantIdsAndSelf())
            ->join('property_details', 'property_details.listing_id', '=', 'listings.id')
            ->where('property_details.type', $type)
            ->where('property_details.size_sqft', '>', 0)
            ->selectRaw('listings.price::float / property_details.size_sqft as rate')
            ->pluck('rate')
            ->map(fn ($r) => (float) $r)
            ->all();
    }

    /** Linear-interpolated percentile of a sorted list. */
    private function percentile(array $sorted, float $p): float
    {
        $pos = (count($sorted) - 1) * $p;
        $lo = (int) floor($pos);
        $hi = (int) ceil($pos);

        return $sorted[$lo] + ($sorted[$hi] - $sorted[$lo]) * ($pos - $lo);
    }
}
