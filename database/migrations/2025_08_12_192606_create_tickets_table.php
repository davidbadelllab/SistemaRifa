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
        Schema::create('tickets', function (Blueprint $table) {
            $table->id();
            $table->foreignId('raffle_id')->constrained()->onDelete('cascade');
            $table->string('ticket_number'); // Número del ticket (1, 2, 3, etc.)
            $table->foreignId('user_id')->nullable()->constrained()->onDelete('set null');
            $table->string('customer_name');
            $table->string('customer_email');
            $table->string('customer_phone');
            $table->enum('status', ['available', 'reserved', 'sold', 'won'])->default('available');
            $table->decimal('price_paid', 10, 2)->nullable();
            $table->string('currency_code', 3)->default('USD');
            $table->timestamp('reserved_at')->nullable();
            $table->timestamp('sold_at')->nullable();
            $table->string('payment_method')->nullable();
            $table->string('transaction_id')->nullable();
            $table->json('customer_data')->nullable(); // Datos adicionales del cliente
            $table->boolean('is_active')->default(true);
            $table->timestamps();
            
            $table->unique(['raffle_id', 'ticket_number']);
            $table->index(['raffle_id', 'status']);
            $table->index(['customer_phone', 'raffle_id']);
            $table->index(['customer_email', 'raffle_id']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('tickets');
    }
};
