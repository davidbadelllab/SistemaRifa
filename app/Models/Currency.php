<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

class Currency extends Model
{
    protected $fillable = [
        'name',
        'code',
        'symbol',
        'symbol_native',
        'decimal_digits',
        'rounding',
        'name_plural',
        'is_active'
    ];

    protected $casts = [
        'decimal_digits' => 'integer',
        'rounding' => 'decimal:2',
        'is_active' => 'boolean',
    ];

    /**
     * Los países que usan esta moneda
     */
    public function countries(): BelongsToMany
    {
        return $this->belongsToMany(Country::class)
            ->withPivot('is_primary')
            ->withTimestamps();
    }

    /**
     * Obtener monedas activas
     */
    public function scopeActive($query)
    {
        return $query->where('is_active', true);
    }

    /**
     * Buscar por código
     */
    public function scopeByCode($query, $code)
    {
        return $query->where('code', strtoupper($code));
    }

    /**
     * Formatear cantidad según la moneda
     */
    public function format($amount)
    {
        return $this->symbol . ' ' . number_format($amount, $this->decimal_digits);
    }
}
