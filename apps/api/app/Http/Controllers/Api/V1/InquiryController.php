<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\Listing;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

/** A buyer contacts the seller about a listing. Sign-in is optional. */
class InquiryController extends Controller
{
    public function store(Request $request, string $slug): JsonResponse
    {
        $listing = Listing::published()->where('slug', $slug)->firstOrFail();

        $data = $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'phone' => ['required', 'string', 'regex:/^(\+?880|0)1[3-9]\d{8}$/'],
            'email' => ['nullable', 'email', 'max:190'],
            'message' => ['required', 'string', 'max:2000'],
        ]);

        $listing->inquiries()->create([...$data, 'user_id' => $request->user('sanctum')?->id]);

        return response()->json(['message' => 'Your message was sent to the seller.'], 201);
    }
}
