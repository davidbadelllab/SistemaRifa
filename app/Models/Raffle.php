<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Carbon\Carbon;

class Raffle extends Model
{
    protected $fillable = [
        'title',
        'description',
        'slug',
        'total_tickets',
        'ticket_price',
        'currency_code',
        'draw_date',
        'draw_time',
        'status',
        'is_featured',
        'featured_image',
        'rules',
        'terms',
        'is_active'
    ];

    protected $casts = [
        'draw_date' => 'date',
        'draw_time' => 'string',
        'ticket_price' => 'decimal:2',
        'rules' => 'array',
        'terms' => 'array',
        'is_featured' => 'boolean',
        'is_active' => 'boolean',
    ];



    /**
     * Los premios de esta rifa
     */
    public function prizes(): HasMany
    {
        return $this->hasMany(Prize::class);
    }

    /**
     * Los tickets de esta rifa
     */
    public function tickets(): HasMany
    {
        return $this->hasMany(Ticket::class);
    }

    /**
     * La moneda de esta rifa
     */
    public function currency(): BelongsTo
    {
        return $this->belongsTo(Currency::class, 'currency_code', 'code');
    }

    /**
     * Tickets disponibles
     */
    public function availableTickets(): HasMany
    {
        return $this->hasMany(Ticket::class)->where('status', 'available');
    }

    /**
     * Tickets vendidos
     */
    public function soldTickets(): HasMany
    {
        return $this->hasMany(Ticket::class)->where('status', 'sold');
    }

    /**
     * Tickets reservados
     */
    public function reservedTickets(): HasMany
    {
        return $this->hasMany(Ticket::class)->where('status', 'reserved');
    }

    /**
     * Verificar si la rifa está activa
     */
    public function isActive(): bool
    {
        return $this->is_active && $this->status === 'active';
    }

    /**
     * Verificar si es el día del sorteo
     */
    public function isDrawDay(): bool
    {
        return $this->draw_date->isToday();
    }

    /**
     * Verificar si el sorteo ya pasó
     */
    public function isDrawPassed(): bool
    {
        return $this->draw_date->isPast();
    }

    /**
     * Obtener la fecha y hora del sorteo
     */
    public function getDrawDateTimeAttribute()
    {
        return Carbon::parse($this->draw_date . ' ' . $this->draw_time);
    }

    /**
     * Obtener el porcentaje de tickets vendidos
     */
    public function getSoldPercentageAttribute(): float
    {
        if ($this->total_tickets === 0) return 0;
        return round(($this->soldTickets()->count() / $this->total_tickets) * 100, 2);
    }

    /**
     * Obtener tickets disponibles
     */
    public function getAvailableTicketsCountAttribute(): int
    {
        return $this->total_tickets - $this->soldTickets()->count() - $this->reservedTickets()->count();
    }

    /**
     * Obtener rifas activas
     */
    public function scopeActive($query)
    {
        return $query->where('is_active', true)->where('status', 'active');
    }

    /**
     * Obtener rifas destacadas
     */
    public function scopeFeatured($query)
    {
        return $query->where('is_featured', true)->where('is_active', true);
    }

    /**
     * Obtener rifas próximas al sorteo
     */
    public function scopeUpcoming($query, $days = 7)
    {
        return $query->where('draw_date', '>=', now())
            ->where('draw_date', '<=', now()->addDays($days))
            ->where('is_active', true);
    }

    /**
     * Generar slug único
     */
    public static function generateSlug($title): string
    {
        $slug = \Str::slug($title);
        $originalSlug = $slug;
        $counter = 1;

        while (static::where('slug', $slug)->exists()) {
            $slug = $originalSlug . '-' . $counter;
            $counter++;
        }

        return $slug;
    }

    /**
     * Crear tickets para esta rifa
     */
    public function createTickets(): void
    {
        $tickets = [];
        
        for ($i = 1; $i <= $this->total_tickets; $i++) {
            $tickets[] = [
                'raffle_id' => $this->id,
                'ticket_number' => $i,
                'customer_name' => '',
                'customer_email' => '',
                'customer_phone' => '',
                'status' => 'available',
                'currency_code' => $this->currency_code,
                'is_active' => true,
                'created_at' => now(),
                'updated_at' => now(),
            ];
        }
        
        Ticket::insert($tickets);
    }
}
