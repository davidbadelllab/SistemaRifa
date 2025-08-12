<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class PrizeImage extends Model
{
    protected $fillable = [
        'prize_id',
        'image_path',
        'alt_text',
        'caption',
        'sort_order',
        'is_primary',
        'is_active'
    ];

    protected $casts = [
        'sort_order' => 'integer',
        'is_primary' => 'boolean',
        'is_active' => 'boolean',
    ];

    /**
     * El premio al que pertenece esta imagen
     */
    public function prize(): BelongsTo
    {
        return $this->belongsTo(Prize::class);
    }

    /**
     * Obtener la URL completa de la imagen
     */
    public function getImageUrlAttribute(): string
    {
        if (filter_var($this->image_path, FILTER_VALIDATE_URL)) {
            return $this->image_path;
        }
        
        return asset('storage/' . $this->image_path);
    }

    /**
     * Obtener imágenes activas
     */
    public function scopeActive($query)
    {
        return $query->where('is_active', true);
    }

    /**
     * Obtener imágenes por orden
     */
    public function scopeOrdered($query)
    {
        return $query->orderBy('sort_order', 'asc');
    }

    /**
     * Obtener imagen principal
     */
    public function scopePrimary($query)
    {
        return $query->where('is_primary', true);
    }

    /**
     * Marcar como imagen principal
     */
    public function makePrimary(): bool
    {
        // Quitar la marca de principal de otras imágenes del mismo premio
        $this->prize->images()
            ->where('id', '!=', $this->id)
            ->update(['is_primary' => false]);

        // Marcar esta imagen como principal
        $this->update(['is_primary' => true]);

        return true;
    }
}
