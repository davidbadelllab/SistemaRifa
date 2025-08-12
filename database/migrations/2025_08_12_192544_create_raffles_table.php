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
        Schema::create('raffles', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->text('description');
            $table->string('slug')->unique();
            $table->integer('total_tickets');
            $table->decimal('ticket_price', 10, 2);
            $table->string('currency_code', 3)->default('USD');
            $table->date('draw_date');
            $table->time('draw_time');
            $table->enum('status', ['draft', 'active', 'drawing', 'completed', 'cancelled'])->default('draft');
            $table->boolean('is_featured')->default(false);
            $table->string('featured_image')->nullable();
            $table->json('rules')->nullable();
            $table->json('terms')->nullable();
            $table->boolean('is_active')->default(true);
            $table->timestamps();
            
            $table->index(['status', 'draw_date']);
            $table->index(['is_featured', 'is_active']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('raffles');
    }
};
