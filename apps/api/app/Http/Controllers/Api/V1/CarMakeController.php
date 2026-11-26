<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\CarMake;
use Illuminate\Http\JsonResponse;

class CarMakeController extends Controller
{
    public function index(): JsonResponse
    {
        $makes = CarMake::with(['models' => fn ($q) => $q->orderBy('name')])->orderBy('name')->get();

        return response()->json(['data' => $makes->map(fn ($m) => [
            'id' => $m->id,
            'name' => $m->name,
            'slug' => $m->slug,
            'models' => $m->models->map(fn ($x) => ['id' => $x->id, 'name' => $x->name, 'slug' => $x->slug]),
        ])]);
    }
}
