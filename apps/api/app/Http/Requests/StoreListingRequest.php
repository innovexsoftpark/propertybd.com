<?php

namespace App\Http\Requests;

use App\Models\CarDetail;
use App\Models\Listing;
use App\Models\PropertyDetail;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreListingRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user() !== null;
    }

    public function rules(): array
    {
        $isProperty = $this->input('vertical') === Listing::VERTICAL_PROPERTY;
        $isCar = $this->input('vertical') === Listing::VERTICAL_CAR;

        return [
            'vertical' => ['required', Rule::in(Listing::VERTICALS)],
            // Cars are listed for sale only; renting a car is not offered.
            'purpose' => ['required', Rule::in($isCar ? ['sale'] : Listing::PURPOSES)],
            'title' => ['required', 'string', 'min:10', 'max:150'],
            'description' => ['required', 'string', 'min:30', 'max:5000'],
            'price' => ['required', 'integer', 'min:1', 'max:100000000000'],
            'price_negotiable' => ['boolean'],
            'location_id' => ['required', 'exists:locations,id'],
            'address' => ['nullable', 'string', 'max:255'],
            'latitude' => ['nullable', 'numeric', 'between:20,27'],   // Bangladesh bounding box
            'longitude' => ['nullable', 'numeric', 'between:88,93'],

            'property' => [Rule::requiredIf($isProperty), 'prohibited_unless:vertical,property', 'array'],
            'property.type' => [Rule::requiredIf($isProperty), Rule::in(PropertyDetail::TYPES)],
            'property.size' => ['nullable', 'numeric', 'min:0'],
            'property.size_unit' => ['nullable', 'required_with:property.size', Rule::in(array_keys(PropertyDetail::SQFT_PER_UNIT))],
            'property.bedrooms' => ['nullable', 'integer', 'min:0', 'max:20'],
            'property.bathrooms' => ['nullable', 'integer', 'min:0', 'max:20'],
            'property.floor' => ['nullable', 'integer', 'min:-3', 'max:200'],
            'property.total_floors' => ['nullable', 'integer', 'min:1', 'max:200'],
            'property.parking_spaces' => ['nullable', 'integer', 'min:0', 'max:50'],
            'property.furnishing' => ['nullable', Rule::in(['unfurnished', 'semi', 'furnished'])],
            'property.facing' => ['nullable', 'string', 'max:20'],
            'property.year_built' => ['nullable', 'integer', 'min:1900', 'max:'.(date('Y') + 5)],
            'property.handover' => ['nullable', Rule::in(['ready', 'under_construction'])],

            'car' => [Rule::requiredIf($isCar), 'prohibited_unless:vertical,car', 'array'],
            'car.car_make_id' => [Rule::requiredIf($isCar), 'exists:car_makes,id'],
            'car.car_model_id' => ['nullable', Rule::exists('car_models', 'id')->where('car_make_id', $this->input('car.car_make_id'))],
            'car.year' => [Rule::requiredIf($isCar), 'integer', 'min:1970', 'max:'.(date('Y') + 1)],
            'car.mileage_km' => ['nullable', 'integer', 'min:0', 'max:2000000'],
            'car.fuel' => ['nullable', Rule::in(CarDetail::FUELS)],
            'car.transmission' => ['nullable', Rule::in(CarDetail::TRANSMISSIONS)],
            'car.body_type' => ['nullable', 'string', 'max:20'],
            'car.engine_cc' => ['nullable', 'integer', 'min:50', 'max:10000'],
            'car.color' => ['nullable', 'string', 'max:30'],
            'car.condition' => [Rule::requiredIf($isCar), Rule::in(CarDetail::CONDITIONS)],
            'car.registration_year' => ['nullable', 'integer', 'min:1970', 'max:'.(date('Y') + 1)],
            'car.registration_city' => ['nullable', 'string', 'max:50'],
        ];
    }
}
