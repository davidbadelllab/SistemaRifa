<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

class Country extends Model
{
    protected $fillable = [
        'name',
        'official_name',
        'code_iso2',
        'code_iso3',
        'phone_code',
        'capital',
        'region',
        'subregion',
        'latitude',
        'longitude',
        'flag_emoji',
        'flag_url',
        'is_active'
    ];

    protected $casts = [
        'latitude' => 'decimal:8',
        'longitude' => 'decimal:8',
        'is_active' => 'boolean',
    ];

    /**
     * Las monedas que usa este país
     */
    public function currencies(): BelongsToMany
    {
        return $this->belongsToMany(Currency::class)
            ->withPivot('is_primary')
            ->withTimestamps();
    }

    /**
     * La moneda principal del país
     */
    public function primaryCurrency()
    {
        return $this->currencies()->wherePivot('is_primary', true)->first();
    }

    /**
     * Obtener países de Latinoamérica
     */
    public function scopeLatinAmerica($query)
    {
        return $query->where('region', 'Americas')
            ->whereIn('subregion', ['South America', 'Central America', 'Caribbean']);
    }

    /**
     * Obtener países activos
     */
    public function scopeActive($query)
    {
        return $query->where('is_active', true);
    }

    /**
     * Buscar por código ISO
     */
    public function scopeByCode($query, $code)
    {
        return $query->where('code_iso2', strtoupper($code))
            ->orWhere('code_iso3', strtoupper($code));
    }
}
