<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Ticket extends Model
{
    protected $fillable = [
        'raffle_id',
        'ticket_number',
        'user_id',
        'customer_name',
        'customer_email',
        'customer_phone',
        'status',
        'price_paid',
        'currency_code',
        'reserved_at',
        'sold_at',
        'payment_method',
        'transaction_id',
        'customer_data',
        'is_active'
    ];

    protected $casts = [
        'price_paid' => 'decimal:2',
        'reserved_at' => 'datetime',
        'sold_at' => 'datetime',
        'customer_data' => 'array',
        'is_active' => 'boolean',
    ];

    /**
     * La rifa a la que pertenece este ticket
     */
    public function raffle(): BelongsTo
    {
        return $this->belongsTo(Raffle::class);
    }

    /**
     * El usuario que compró este ticket
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    /**
     * La moneda del ticket
     */
    public function currency(): BelongsTo
    {
        return $this->belongsTo(Currency::class, 'currency_code', 'code');
    }

    /**
     * Verificar si el ticket está disponible
     */
    public function isAvailable(): bool
    {
        return $this->status === 'available';
    }

    /**
     * Verificar si el ticket está reservado
     */
    public function isReserved(): bool
    {
        return $this->status === 'reserved';
    }

    /**
     * Verificar si el ticket está vendido
     */
    public function isSold(): bool
    {
        return $this->status === 'sold';
    }

    /**
     * Verificar si el ticket ganó
     */
    public function isWinning(): bool
    {
        return $this->status === 'won';
    }

    /**
     * Reservar el ticket
     */
    public function reserve(): bool
    {
        if (!$this->isAvailable()) {
            return false;
        }

        $this->update([
            'status' => 'reserved',
            'reserved_at' => now(),
        ]);

        return true;
    }

    /**
     * Vender el ticket
     */
    public function sell($customerData, $pricePaid = null, $paymentMethod = null, $transactionId = null): bool
    {
        if (!$this->isAvailable() && !$this->isReserved()) {
            return false;
        }

        $this->update([
            'status' => 'sold',
            'customer_name' => $customerData['name'],
            'customer_email' => $customerData['email'],
            'customer_phone' => $customerData['phone'],
            'price_paid' => $pricePaid ?? $this->raffle->ticket_price,
            'sold_at' => now(),
            'payment_method' => $paymentMethod,
            'transaction_id' => $transactionId,
            'customer_data' => $customerData,
        ]);

        return true;
    }

    /**
     * Marcar como ganador
     */
    public function markAsWinner(): bool
    {
        if (!$this->isSold()) {
            return false;
        }

        $this->update([
            'status' => 'won',
        ]);

        return true;
    }

    /**
     * Obtener tickets por estado
     */
    public function scopeByStatus($query, $status)
    {
        return $query->where('status', $status);
    }

    /**
     * Obtener tickets disponibles
     */
    public function scopeAvailable($query)
    {
        return $query->where('status', 'available');
    }

    /**
     * Obtener tickets vendidos
     */
    public function scopeSold($query)
    {
        return $query->where('status', 'sold');
    }

    /**
     * Obtener tickets reservados
     */
    public function scopeReserved($query)
    {
        return $query->where('status', 'reserved');
    }

    /**
     * Buscar por número de teléfono
     */
    public function scopeByPhone($query, $phone)
    {
        return $query->where('customer_phone', 'LIKE', "%{$phone}%");
    }

    /**
     * Buscar por email
     */
    public function scopeByEmail($query, $email)
    {
        return $query->where('customer_email', 'LIKE', "%{$email}%");
    }

    /**
     * Buscar por número de ticket
     */
    public function scopeByTicketNumber($query, $ticketNumber)
    {
        return $query->where('ticket_number', $ticketNumber);
    }

    /**
     * Formatear el precio pagado
     */
    public function getFormattedPriceAttribute(): string
    {
        if (!$this->price_paid) return 'No pagado';
        
        $currency = $this->currency;
        if ($currency) {
            return $currency->format($this->price_paid);
        }
        
        return number_format($this->price_paid, 2) . ' ' . $this->currency_code;
    }
}
