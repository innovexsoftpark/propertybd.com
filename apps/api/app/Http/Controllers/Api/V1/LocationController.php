<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Resources\LocationResource;
use App\Models\Location;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;

class LocationController extends Controller
{
    /** All locations, or the children of ?parent=<slug>, or one level with ?type=division|district|area. */
    public function index(Request $request): AnonymousResourceCollection
    {
        $query = Location::query()->orderBy('name');

        if ($parent = $request->query('parent')) {
            $query->where('parent_id', Location::where('slug', $parent)->value('id') ?? 0);
        }
        if ($type = $request->query('type')) {
            $query->where('type', $type);
        }

        return LocationResource::collection($query->get());
    }
}
