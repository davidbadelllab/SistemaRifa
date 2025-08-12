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
        Schema::create('prizes', function (Blueprint $table) {
            $table->id();
            $table->foreignId('raffle_id')->constrained()->onDelete('cascade');
            $table->string('name');
            $table->text('description');
            $table->integer('position'); // 1er lugar, 2do lugar, etc.
            $table->decimal('value', 12, 2)->nullable(); // Valor del premio
            $table->string('currency_code', 3)->default('USD');
            $table->string('winner_ticket')->nullable(); // Número del ticket ganador
            $table->foreignId('winner_user_id')->nullable()->constrained('users')->onDelete('set null');
            $table->timestamp('won_at')->nullable();
            $table->boolean('is_active')->default(true);
            $table->timestamps();
            
            $table->index(['raffle_id', 'position']);
            $table->index(['winner_ticket', 'raffle_id']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('prizes');
    }
};
