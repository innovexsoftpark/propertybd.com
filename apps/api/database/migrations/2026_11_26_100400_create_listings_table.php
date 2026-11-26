<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Shared fields for every ad. Property and car specifics live in their own tables.
        Schema::create('listings', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->foreignId('agency_id')->nullable()->constrained()->nullOnDelete();
            $table->string('vertical', 20);  // property, car
            $table->string('purpose', 10);   // sale, rent
            $table->string('title');
            $table->string('slug')->unique();
            $table->text('description');
            $table->unsignedBigInteger('price'); // whole taka
            $table->boolean('price_negotiable')->default(false);
            // draft, pending, published, rejected, expired, sold, rented
            $table->string('status', 20)->default('draft');
            $table->text('rejection_reason')->nullable();
            $table->foreignId('location_id')->nullable()->constrained()->nullOnDelete();
            $table->string('address')->nullable();
            $table->decimal('latitude', 10, 7)->nullable();
            $table->decimal('longitude', 10, 7)->nullable();
            $table->unsignedInteger('views')->default(0);
            $table->timestamp('published_at')->nullable();
            $table->timestamp('expires_at')->nullable();
            $table->timestamps();
            $table->softDeletes();

            $table->index(['status', 'vertical', 'purpose', 'published_at']);
            $table->index('price');
        });

        Schema::create('property_details', function (Blueprint $table) {
            $table->foreignId('listing_id')->primary()->constrained()->cascadeOnDelete();
            $table->string('type', 20); // land, flat, house, commercial
            $table->decimal('size', 12, 2)->nullable();
            $table->string('size_unit', 10)->nullable(); // sqft, katha, decimal, bigha
            $table->decimal('size_sqft', 14, 2)->nullable(); // normalised for sorting and filtering
            $table->unsignedTinyInteger('bedrooms')->nullable();
            $table->unsignedTinyInteger('bathrooms')->nullable();
            $table->smallInteger('floor')->nullable();
            $table->smallInteger('total_floors')->nullable();
            $table->unsignedTinyInteger('parking_spaces')->nullable();
            $table->string('furnishing', 20)->nullable(); // unfurnished, semi, furnished
            $table->string('facing', 20)->nullable();
            $table->smallInteger('year_built')->nullable();
            $table->string('handover', 20)->nullable(); // ready, under_construction
            $table->index(['type', 'bedrooms']);
        });

        Schema::create('car_details', function (Blueprint $table) {
            $table->foreignId('listing_id')->primary()->constrained()->cascadeOnDelete();
            $table->foreignId('car_make_id')->constrained();
            $table->foreignId('car_model_id')->nullable()->constrained()->nullOnDelete();
            $table->smallInteger('year');
            $table->unsignedInteger('mileage_km')->nullable();
            $table->string('fuel', 20)->nullable(); // petrol, diesel, octane, cng, hybrid, electric
            $table->string('transmission', 20)->nullable(); // automatic, manual
            $table->string('body_type', 20)->nullable();
            $table->unsignedSmallInteger('engine_cc')->nullable();
            $table->string('color', 30)->nullable();
            $table->string('condition', 20); // new, reconditioned, used
            $table->smallInteger('registration_year')->nullable();
            $table->string('registration_city', 50)->nullable();
            $table->index(['car_make_id', 'car_model_id', 'year']);
        });

        Schema::create('listing_media', function (Blueprint $table) {
            $table->id();
            $table->foreignId('listing_id')->constrained()->cascadeOnDelete();
            $table->string('path');
            $table->unsignedSmallInteger('position')->default(0);
            $table->boolean('is_cover')->default(false);
            $table->timestamps();
        });

        Schema::create('amenities', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('slug')->unique();
        });

        Schema::create('amenity_listing', function (Blueprint $table) {
            $table->foreignId('listing_id')->constrained()->cascadeOnDelete();
            $table->foreignId('amenity_id')->constrained()->cascadeOnDelete();
            $table->primary(['listing_id', 'amenity_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('amenity_listing');
        Schema::dropIfExists('amenities');
        Schema::dropIfExists('listing_media');
        Schema::dropIfExists('car_details');
        Schema::dropIfExists('property_details');
        Schema::dropIfExists('listings');
    }
};
