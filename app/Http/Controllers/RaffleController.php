<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Raffle;
use App\Models\Currency;
use App\Models\Prize;
use App\Models\Ticket;
use Illuminate\Support\Str;
use Inertia\Inertia;

class RaffleController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $raffles = Raffle::with(['currency', 'prizes'])
            ->orderBy('created_at', 'desc')
            ->paginate(15);
        
        return Inertia::render('Raffles/Index', [
            'raffles' => $raffles
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('Raffles/Create', [
            'currencies' => Currency::active()->get()
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'total_tickets' => 'required|integer|min:1|max:999999',
            'ticket_price' => 'required|numeric|min:0.01',
            'currency_code' => 'required|string|size:3|exists:currencies,code',
            'draw_date' => 'required|date|after:today',
            'draw_time' => 'required',
            'rules' => 'nullable|array',
            'terms' => 'nullable|array',
            'is_featured' => 'boolean'
        ]);

        $raffle = Raffle::create([
            'title' => $request->title,
            'description' => $request->description,
            'slug' => Raffle::generateSlug($request->title),
            'total_tickets' => $request->total_tickets,
            'ticket_price' => $request->ticket_price,
            'currency_code' => $request->currency_code,
            'draw_date' => $request->draw_date,
            'draw_time' => $request->draw_time,
            'rules' => $request->rules,
            'terms' => $request->terms,
            'is_featured' => $request->is_featured ?? false,
            'status' => 'draft',
            'is_active' => true,
        ]);

        // Crear tickets automáticamente
        $this->createTickets($raffle, $request->total_tickets);

        return redirect()->route('raffles.show', $raffle)->with('success', 'Rifa creada exitosamente.');
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $raffle = Raffle::with(['currency', 'prizes.images', 'tickets'])
            ->findOrFail($id);
        
        $stats = [
            'total_tickets' => $raffle->total_tickets,
            'available_tickets' => $raffle->availableTickets()->count(),
            'sold_tickets' => $raffle->soldTickets()->count(),
            'reserved_tickets' => $raffle->reservedTickets()->count(),
            'sold_percentage' => $raffle->sold_percentage,
        ];
        
        return Inertia::render('Raffles/Show', [
            'raffle' => $raffle,
            'stats' => $stats
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        $raffle = Raffle::with(['currency', 'prizes'])->findOrFail($id);
        
        return Inertia::render('Raffles/Edit', [
            'raffle' => $raffle,
            'currencies' => Currency::active()->get()
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $raffle = Raffle::findOrFail($id);
        
        $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'total_tickets' => 'required|integer|min:1|max:999999',
            'ticket_price' => 'required|numeric|min:0.01',
            'currency_code' => 'required|string|size:3|exists:currencies,code',
            'draw_date' => 'required|date',
            'draw_time' => 'required',
            'rules' => 'nullable|array',
            'terms' => 'nullable|array',
            'is_featured' => 'boolean',
            'status' => 'required|in:draft,active,drawing,completed,cancelled'
        ]);

        $raffle->update([
            'title' => $request->title,
            'description' => $request->description,
            'total_tickets' => $request->total_tickets,
            'ticket_price' => $request->ticket_price,
            'currency_code' => $request->currency_code,
            'draw_date' => $request->draw_date,
            'draw_time' => $request->draw_time,
            'rules' => $request->rules,
            'terms' => $request->terms,
            'is_featured' => $request->is_featured ?? false,
            'status' => $request->status,
        ]);

        return redirect()->route('raffles.show', $raffle)->with('success', 'Rifa actualizada exitosamente.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $raffle = Raffle::findOrFail($id);
        
        // No permitir eliminar rifas con tickets vendidos
        if ($raffle->soldTickets()->count() > 0) {
            return back()->with('error', 'No se puede eliminar una rifa con tickets vendidos.');
        }
        
        $raffle->delete();
        
        return redirect()->route('raffles.index')->with('success', 'Rifa eliminada exitosamente.');
    }

    /**
     * Activar/desactivar rifa
     */
    public function toggleStatus(string $id)
    {
        $raffle = Raffle::findOrFail($id);
        $raffle->update(['is_active' => !$raffle->is_active]);
        
        $status = $raffle->is_active ? 'activada' : 'desactivada';
        return back()->with('success', "Rifa {$status} exitosamente.");
    }

    /**
     * Crear tickets automáticamente
     */
    private function createTickets(Raffle $raffle, int $totalTickets): void
    {
        $tickets = [];
        
        for ($i = 1; $i <= $totalTickets; $i++) {
            $tickets[] = [
                'raffle_id' => $raffle->id,
                'ticket_number' => $i,
                'customer_name' => '',
                'customer_email' => '',
                'customer_phone' => '',
                'status' => 'available',
                'currency_code' => $raffle->currency_code,
                'is_active' => true,
                'created_at' => now(),
                'updated_at' => now(),
            ];
        }
        
        Ticket::insert($tickets);
    }
}
