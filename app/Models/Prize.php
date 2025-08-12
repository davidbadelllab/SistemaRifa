<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Prize extends Model
{
    protected $fillable = [
        'raffle_id',
        'name',
        'description',
        'position',
        'value',
        'currency_code',
        'winner_ticket',
        'winner_user_id',
        'won_at',
        'is_active'
    ];

    protected $casts = [
        'value' => 'decimal:2',
        'position' => 'integer',
        'won_at' => 'datetime',
        'is_active' => 'boolean',
    ];

    /**
     * La rifa a la que pertenece este premio
     */
    public function raffle(): BelongsTo
    {
        return $this->belongsTo(Raffle::class);
    }

    /**
     * El usuario ganador
     */
    public function winner(): BelongsTo
    {
        return $this->belongsTo(User::class, 'winner_user_id');
    }

    /**
     * Las imágenes de este premio
     */
    public function images(): HasMany
    {
        return $this->hasMany(PrizeImage::class);
    }

    /**
     * La imagen principal del premio
     */
    public function primaryImage()
    {
        return $this->hasOne(PrizeImage::class)->where('is_primary', true);
    }

    /**
     * La moneda del premio
     */
    public function currency(): BelongsTo
    {
        return $this->belongsTo(Currency::class, 'currency_code', 'code');
    }

    /**
     * Verificar si el premio ya fue ganado
     */
    public function isWon(): bool
    {
        return !is_null($this->winner_ticket);
    }

    /**
     * Obtener premios activos
     */
    public function scopeActive($query)
    {
        return $query->where('is_active', true);
    }

    /**
     * Obtener premios por posición
     */
    public function scopeByPosition($query, $position)
    {
        return $query->where('position', $position);
    }

    /**
     * Obtener premios ganados
     */
    public function scopeWon($query)
    {
        return $query->whereNotNull('winner_ticket');
    }

    /**
     * Obtener premios disponibles
     */
    public function scopeAvailable($query)
    {
        return $query->whereNull('winner_ticket');
    }

    /**
     * Formatear el valor del premio
     */
    public function getFormattedValueAttribute(): string
    {
        if (!$this->value) return 'Sin valor especificado';
        
        $currency = $this->currency;
        if ($currency) {
            return $currency->format($this->value);
        }
        
        return number_format($this->value, 2) . ' ' . $this->currency_code;
    }
}
