<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /** People asking for a free home loan consultation. Our team calls them back. */
    public function up(): void
    {
        Schema::create('home_loan_requests', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->nullable()->constrained()->nullOnDelete();
            $table->foreignId('location_id')->nullable()->constrained()->nullOnDelete();
            $table->string('name', 120);
            $table->string('phone', 20);
            $table->string('email', 190)->nullable();
            $table->string('employment', 20);
            $table->unsignedBigInteger('monthly_income')->nullable();
            $table->unsignedBigInteger('property_price')->nullable();
            $table->unsignedBigInteger('loan_amount')->nullable();
            $table->string('status', 20)->default('new');
            $table->text('notes')->nullable();
            $table->timestamps();
            $table->index(['status', 'created_at']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('home_loan_requests');
    }
};
