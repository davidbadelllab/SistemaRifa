<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Currency;
use App\Models\Country;
use Inertia\Inertia;

class CurrencyController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $currencies = Currency::with(['countries'])
        ->orderBy('name')
        ->paginate(20);
        
        // Detectar si viene de admin
        $isAdmin = request()->routeIs('admin.currencies');
        $viewName = $isAdmin ? 'admin/currencies/index' : 'currencies/index';
        
        return Inertia::render($viewName, [
            'currencies' => $currencies
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('Currencies/Create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'code' => 'required|string|size:3|unique:currencies',
            'symbol' => 'required|string|max:10',
            'symbol_native' => 'required|string|max:10',
            'decimal_digits' => 'required|integer|min:0|max:4',
            'rounding' => 'required|numeric|min:0',
            'name_plural' => 'nullable|string|max:255'
        ]);

        Currency::create([
            'name' => $request->name,
            'code' => strtoupper($request->code),
            'symbol' => $request->symbol,
            'symbol_native' => $request->symbol_native,
            'decimal_digits' => $request->decimal_digits,
            'rounding' => $request->rounding,
            'name_plural' => $request->name_plural,
            'is_active' => true,
        ]);

        return redirect()->route('currencies.index')->with('success', 'Moneda creada exitosamente.');
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $currency = Currency::with(['countries' => function($query) {
            $query->orderBy('pivot_is_primary', 'desc');
        }])->findOrFail($id);
        
        return Inertia::render('Currencies/Show', [
            'currency' => $currency
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        $currency = Currency::findOrFail($id);
        
        return Inertia::render('Currencies/Edit', [
            'currency' => $currency
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $currency = Currency::findOrFail($id);
        
        $request->validate([
            'name' => 'required|string|max:255',
            'code' => 'required|string|size:3|unique:currencies,code,' . $currency->id,
            'symbol' => 'required|string|max:10',
            'symbol_native' => 'required|string|max:10',
            'decimal_digits' => 'required|integer|min:0|max:4',
            'rounding' => 'required|numeric|min:0',
            'name_plural' => 'nullable|string|max:255'
        ]);

        $currency->update([
            'name' => $request->name,
            'code' => strtoupper($request->code),
            'symbol' => $request->symbol,
            'symbol_native' => $request->symbol_native,
            'decimal_digits' => $request->decimal_digits,
            'rounding' => $request->rounding,
            'name_plural' => $request->name_plural,
        ]);

        return redirect()->route('currencies.index')->with('success', 'Moneda actualizada exitosamente.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $currency = Currency::findOrFail($id);
        
        // No permitir eliminar monedas del sistema
        if (in_array($currency->code, ['USD', 'EUR', 'MXN', 'ARS', 'BRL', 'CLP', 'COP', 'PEN'])) {
            return back()->with('error', 'No se puede eliminar esta moneda del sistema.');
        }
        
        $currency->delete();
        
        return redirect()->route('currencies.index')->with('success', 'Moneda eliminada exitosamente.');
    }
}
