<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Country;
use App\Models\Currency;
use Inertia\Inertia;

class CountryController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $countries = Country::with(['currencies'])
        ->latinAmerica()
        ->orderBy('name')
        ->paginate(20);
        
        // Detectar si viene de admin
        $isAdmin = request()->routeIs('admin.countries');
        $viewName = $isAdmin ? 'admin/countries/index' : 'countries/index';
        
        return Inertia::render($viewName, [
            'countries' => $countries
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('Countries/Create', [
            'currencies' => Currency::active()->get()
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'official_name' => 'required|string|max:255',
            'code_iso2' => 'required|string|size:2|unique:countries',
            'code_iso3' => 'required|string|size:3|unique:countries',
            'phone_code' => 'required|string|max:10',
            'capital' => 'nullable|string|max:255',
            'region' => 'required|string|max:255',
            'subregion' => 'nullable|string|max:255',
            'latitude' => 'nullable|numeric|between:-90,90',
            'longitude' => 'nullable|numeric|between:-180,180',
            'flag_emoji' => 'nullable|string|max:10',
            'flag_url' => 'nullable|url|max:255',
            'currency_ids' => 'array',
            'currency_ids.*' => 'exists:currencies,id'
        ]);

        $country = Country::create([
            'name' => $request->name,
            'official_name' => $request->official_name,
            'code_iso2' => strtoupper($request->code_iso2),
            'code_iso3' => strtoupper($request->code_iso3),
            'phone_code' => $request->phone_code,
            'capital' => $request->capital,
            'region' => $request->region,
            'subregion' => $request->subregion,
            'latitude' => $request->latitude,
            'longitude' => $request->longitude,
            'flag_emoji' => $request->flag_emoji,
            'flag_url' => $request->flag_url,
            'is_active' => true,
        ]);

        if ($request->has('currency_ids') && !empty($request->currency_ids)) {
            $currencyData = [];
            foreach ($request->currency_ids as $index => $currencyId) {
                $currencyData[$currencyId] = [
                    'is_primary' => $index === 0 // La primera moneda es la principal
                ];
            }
            $country->currencies()->attach($currencyData);
        }

        return redirect()->route('countries.index')->with('success', 'País creado exitosamente.');
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $country = Country::with(['currencies' => function($query) {
            $query->orderBy('pivot_is_primary', 'desc');
        }])->findOrFail($id);
        
        return Inertia::render('Countries/Show', [
            'country' => $country
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        $country = Country::with('currencies')->findOrFail($id);
        
        return Inertia::render('Countries/Edit', [
            'country' => $country,
            'currencies' => Currency::active()->get()
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $country = Country::findOrFail($id);
        
        $request->validate([
            'name' => 'required|string|max:255',
            'official_name' => 'required|string|max:255',
            'code_iso2' => 'required|string|size:2|unique:countries,code_iso2,' . $country->id,
            'code_iso3' => 'required|string|size:3|unique:countries,code_iso3,' . $country->id,
            'phone_code' => 'required|string|max:10',
            'capital' => 'nullable|string|max:255',
            'region' => 'required|string|max:255',
            'subregion' => 'nullable|string|max:255',
            'latitude' => 'nullable|numeric|between:-90,90',
            'longitude' => 'nullable|numeric|between:-180,180',
            'flag_emoji' => 'nullable|string|max:10',
            'flag_url' => 'nullable|url|max:255',
            'currency_ids' => 'array',
            'currency_ids.*' => 'exists:currencies,id'
        ]);

        $country->update([
            'name' => $request->name,
            'official_name' => $request->official_name,
            'code_iso2' => strtoupper($request->code_iso2),
            'code_iso3' => strtoupper($request->code_iso3),
            'phone_code' => $request->phone_code,
            'capital' => $request->capital,
            'region' => $request->region,
            'subregion' => $request->subregion,
            'latitude' => $request->latitude,
            'longitude' => $request->longitude,
            'flag_emoji' => $request->flag_emoji,
            'flag_url' => $request->flag_url,
        ]);

        if ($request->has('currency_ids')) {
            $currencyData = [];
            foreach ($request->currency_ids as $index => $currencyId) {
                $currencyData[$currencyId] = [
                    'is_primary' => $index === 0 // La primera moneda es la principal
                ];
            }
            $country->currencies()->sync($currencyData);
        }

        return redirect()->route('countries.index')->with('success', 'País actualizado exitosamente.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $country = Country::findOrFail($id);
        
        // No permitir eliminar países del sistema
        if (in_array($country->code_iso2, ['MX', 'AR', 'BR', 'CL', 'CO', 'PE'])) {
            return back()->with('error', 'No se puede eliminar este país del sistema.');
        }
        
        $country->delete();
        
        return redirect()->route('countries.index')->with('success', 'País eliminado exitosamente.');
    }
}
