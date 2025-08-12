<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Raffle;
use App\Models\Ticket;
use App\Models\Prize;
use Inertia\Inertia;

class PublicRaffleController extends Controller
{
    /**
     * Landing page con rifas destacadas
     */
    public function landing()
    {
        $featuredRaffles = Raffle::featured()
            ->with(['currency', 'prizes.primaryImage'])
            ->take(6)
            ->get();
            
        $upcomingRaffles = Raffle::upcoming(14)
            ->with(['currency', 'prizes.primaryImage'])
            ->take(4)
            ->get();
        
        return Inertia::render('Public/Landing', [
            'featuredRaffles' => $featuredRaffles,
            'upcomingRaffles' => $upcomingRaffles
        ]);
    }

    /**
     * Lista pública de rifas
     */
    public function index(Request $request)
    {
        $query = Raffle::active()
            ->with(['currency', 'prizes.primaryImage']);

        // Filtros
        if ($request->search) {
            $query->where('title', 'LIKE', "%{$request->search}%");
        }

        if ($request->status) {
            $query->where('status', $request->status);
        }

        $raffles = $query->orderBy('draw_date', 'asc')
            ->paginate(12);

        return Inertia::render('Public/Raffles', [
            'raffles' => $raffles,
            'filters' => $request->only(['search', 'status'])
        ]);
    }

    /**
     * Ver rifa pública
     */
    public function show(string $slug)
    {
        $raffle = Raffle::where('slug', $slug)
            ->with(['currency', 'prizes.images', 'tickets'])
            ->firstOrFail();

        if (!$raffle->isActive()) {
            abort(404);
        }

        $stats = [
            'total_tickets' => $raffle->total_tickets,
            'available_tickets' => $raffle->availableTickets()->count(),
            'sold_tickets' => $raffle->soldTickets()->count(),
            'sold_percentage' => $raffle->sold_percentage,
        ];

        return Inertia::render('Public/RaffleShow', [
            'raffle' => $raffle,
            'stats' => $stats
        ]);
    }

    /**
     * Búsqueda de tickets por número
     */
    public function searchTicket(Request $request)
    {
        $request->validate([
            'ticket_number' => 'required|string',
            'raffle_id' => 'required|exists:raffles,id'
        ]);

        $ticket = Ticket::where('raffle_id', $request->raffle_id)
            ->where('ticket_number', $request->ticket_number)
            ->with(['raffle', 'user'])
            ->first();

        if (!$ticket) {
            return response()->json([
                'found' => false,
                'message' => 'Ticket no encontrado'
            ]);
        }

        return response()->json([
            'found' => true,
            'ticket' => $ticket
        ]);
    }

    /**
     * Búsqueda de tickets por teléfono
     */
    public function searchByPhone(Request $request)
    {
        $request->validate([
            'phone' => 'required|string',
            'raffle_id' => 'required|exists:raffles,id'
        ]);

        $tickets = Ticket::where('raffle_id', $request->raffle_id)
            ->where('customer_phone', 'LIKE', "%{$request->phone}%")
            ->where('status', 'sold')
            ->with(['raffle'])
            ->get();

        return response()->json([
            'found' => $tickets->count() > 0,
            'tickets' => $tickets,
            'count' => $tickets->count()
        ]);
    }

    /**
     * Búsqueda de tickets por email
     */
    public function searchByEmail(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
            'raffle_id' => 'required|exists:raffles,id'
        ]);

        $tickets = Ticket::where('raffle_id', $request->raffle_id)
            ->where('customer_email', 'LIKE', "%{$request->email}%")
            ->where('status', 'sold')
            ->with(['raffle'])
            ->get();

        return response()->json([
            'found' => $tickets->count() > 0,
            'tickets' => $tickets,
            'count' => $tickets->count()
        ]);
    }

    /**
     * Validar participación del usuario
     */
    public function validateParticipation(Request $request)
    {
        $request->validate([
            'raffle_id' => 'required|exists:raffles,id',
            'search_type' => 'required|in:ticket,phone,email',
            'search_value' => 'required|string'
        ]);

        $raffle = Raffle::findOrFail($request->raffle_id);
        
        switch ($request->search_type) {
            case 'ticket':
                $tickets = Ticket::where('raffle_id', $request->raffle_id)
                    ->where('ticket_number', $request->search_value)
                    ->where('status', 'sold')
                    ->with(['raffle'])
                    ->get();
                break;
                
            case 'phone':
                $tickets = Ticket::where('raffle_id', $request->raffle_id)
                    ->where('customer_phone', 'LIKE', "%{$request->search_value}%")
                    ->where('status', 'sold')
                    ->with(['raffle'])
                    ->get();
                break;
                
            case 'email':
                $tickets = Ticket::where('raffle_id', $request->raffle_id)
                    ->where('customer_email', 'LIKE', "%{$request->search_value}%")
                    ->where('status', 'sold')
                    ->with(['raffle'])
                    ->get();
                break;
        }

        return Inertia::render('Public/ValidateParticipation', [
            'raffle' => $raffle,
            'tickets' => $tickets,
            'search_type' => $request->search_type,
            'search_value' => $request->search_value
        ]);
    }

    /**
     * Carrousel de premios
     */
    public function prizesCarousel(string $raffleId)
    {
        $raffle = Raffle::findOrFail($raffleId);
        $prizes = $raffle->prizes()
            ->with(['images' => function($query) {
                $query->ordered()->active();
            }])
            ->orderBy('position')
            ->get();

        return response()->json([
            'raffle' => $raffle,
            'prizes' => $prizes
        ]);
    }
}
