<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class PropertyDetail extends Model
{
    public const TYPES = ['land', 'flat', 'house', 'commercial'];

    /** Square feet per unit. 1 katha = 720 sqft, 1 decimal = 435.6 sqft, 1 bigha = 20 katha. */
    public const SQFT_PER_UNIT = ['sqft' => 1, 'katha' => 720, 'decimal' => 435.6, 'bigha' => 14400];

    protected $primaryKey = 'listing_id';

    public $incrementing = false;

    public $timestamps = false;

    protected $fillable = [
        'listing_id', 'type', 'size', 'size_unit', 'size_sqft', 'bedrooms', 'bathrooms', 'floor',
        'total_floors', 'parking_spaces', 'furnishing', 'facing', 'year_built', 'handover',
    ];

    protected function casts(): array
    {
        return ['size' => 'float', 'size_sqft' => 'float'];
    }

    public function listing(): BelongsTo
    {
        return $this->belongsTo(Listing::class);
    }

    public static function toSqft(?float $size, ?string $unit): ?float
    {
        if ($size === null || $unit === null || ! isset(self::SQFT_PER_UNIT[$unit])) {
            return null;
        }

        return round($size * self::SQFT_PER_UNIT[$unit], 2);
    }

    protected static function booted(): void
    {
        static::saving(function (self $detail) {
            $detail->size_sqft = self::toSqft($detail->size, $detail->size_unit);
        });
    }
}
