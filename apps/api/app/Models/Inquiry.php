<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Inquiry extends Model
{
    protected $fillable = ['listing_id', 'user_id', 'name', 'phone', 'email', 'message', 'status', 'notes'];

    public function listing(): BelongsTo
    {
        return $this->belongsTo(Listing::class);
    }
}
