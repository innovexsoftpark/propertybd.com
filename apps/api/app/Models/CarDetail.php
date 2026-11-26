<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class CarDetail extends Model
{
    public const CONDITIONS = ['new', 'reconditioned', 'used'];

    public const FUELS = ['petrol', 'diesel', 'octane', 'cng', 'hybrid', 'electric'];

    public const TRANSMISSIONS = ['automatic', 'manual'];

    protected $primaryKey = 'listing_id';

    public $incrementing = false;

    public $timestamps = false;

    protected $fillable = [
        'listing_id', 'car_make_id', 'car_model_id', 'year', 'mileage_km', 'fuel', 'transmission',
        'body_type', 'engine_cc', 'color', 'condition', 'registration_year', 'registration_city',
    ];

    public function listing(): BelongsTo
    {
        return $this->belongsTo(Listing::class);
    }

    public function make(): BelongsTo
    {
        return $this->belongsTo(CarMake::class, 'car_make_id');
    }

    public function model(): BelongsTo
    {
        return $this->belongsTo(CarModel::class, 'car_model_id');
    }
}
