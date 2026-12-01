<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
{
    Schema::create('workshops', function (Blueprint $table) {
        $table->string('workshop_code')->primary();
        $table->string('workshop_title');

        $table->foreignId('instructor_id')
            ->constrained()
            ->cascadeOnDelete();

        $table->foreignId('venue_id')
            ->constrained()
            ->restrictOnDelete();

        $table->unsignedInteger('max_seats');
        $table->dateTime('workshop_date');
        $table->decimal('registration_fee', 10, 2);

        $table->timestamps();
        $table->index('workshop_date');
    });
}

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('workshops');
    }
};
