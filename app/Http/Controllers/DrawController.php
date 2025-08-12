<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Raffle;
use App\Models\Ticket;
use App\Models\Prize;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Cache;

class DrawController extends Controller
{
    /**
     * Mostrar página de sorteo
     */
    public function show(string $raffleId)
    {
        $raffle = Raffle::with(['prizes', 'tickets.sold'])->findOrFail($raffleId);
        
        // Verificar que sea el día del sorteo
        if (!$raffle->isDrawDay()) {
            abort(403, 'El sorteo solo está disponible el día programado.');
        }
        
        // Verificar que la rifa esté en estado de sorteo
        if ($raffle->status !== 'drawing') {
            abort(403, 'La rifa no está en estado de sorteo.');
        }
        
        $stats = [
            'total_tickets' => $raffle->total_tickets,
            'sold_tickets' => $raffle->soldTickets()->count(),
            'available_tickets' => $raffle->availableTickets()->count(),
        ];
        
        return view('draws.show', [
            'raffle' => $raffle,
            'stats' => $stats
        ]);
    }

    /**
     * Iniciar sorteo
     */
    public function start(string $raffleId)
    {
        $raffle = Raffle::findOrFail($raffleId);
        
        // Verificar que sea el día del sorteo
        if (!$raffle->isDrawDay()) {
            return response()->json([
                'success' => false,
                'message' => 'El sorteo solo puede iniciarse el día programado.'
            ]);
        }
        
        // Verificar que la rifa esté activa
        if (!$raffle->isActive()) {
            return response()->json([
                'success' => false,
                'message' => 'La rifa debe estar activa para iniciar el sorteo.'
            ]);
        }
        
        // Cambiar estado a sorteo
        $raffle->update(['status' => 'drawing']);
        
        // Generar lista de tickets vendidos para el sorteo
        $this->generateDrawList($raffle);
        
        return response()->json([
            'success' => true,
            'message' => 'Sorteo iniciado exitosamente.',
            'raffle' => $raffle
        ]);
    }

    /**
     * Realizar sorteo para un premio específico
     */
    public function drawPrize(string $raffleId, string $prizeId)
    {
        $raffle = Raffle::findOrFail($raffleId);
        $prize = $raffle->prizes()->findOrFail($prizeId);
        
        // Verificar que el premio no haya sido sorteado
        if ($prize->isWon()) {
            return response()->json([
                'success' => false,
                'message' => 'Este premio ya fue sorteado.'
            ]);
        }
        
        // Obtener tickets vendidos para el sorteo
        $drawList = $this->getDrawListFromCache($raffle);
        
        if (empty($drawList)) {
            return response()->json([
                'success' => false,
                'message' => 'No hay tickets disponibles para el sorteo.'
            ]);
        }
        
        // Seleccionar ganador aleatoriamente
        $winnerTicket = $this->selectWinner($drawList);
        
        // Marcar ganador
        $this->markWinner($prize, $winnerTicket);
        
        // Remover ticket ganador de la lista
        $this->removeFromDrawList($raffle, $winnerTicket);
        
        return response()->json([
            'success' => true,
            'message' => 'Ganador seleccionado exitosamente.',
            'winner' => [
                'ticket_number' => $winnerTicket,
                'prize' => $prize->name,
                'position' => $prize->position
            ]
        ]);
    }

    /**
     * Finalizar sorteo
     */
    public function finish(string $raffleId)
    {
        $raffle = Raffle::findOrFail($raffleId);
        
        // Verificar que todos los premios hayan sido sorteados
        $unsortedPrizes = $raffle->prizes()->available()->count();
        
        if ($unsortedPrizes > 0) {
            return response()->json([
                'success' => false,
                'message' => "Faltan {$unsortedPrizes} premios por sortear."
            ]);
        }
        
        // Cambiar estado a completado
        $raffle->update(['status' => 'completed']);
        
        // Limpiar lista de sorteo
        $this->clearDrawList($raffle);
        
        return response()->json([
            'success' => true,
            'message' => 'Sorteo finalizado exitosamente.',
            'raffle' => $raffle
        ]);
    }

    /**
     * Obtener lista de tickets para el sorteo
     */
    public function getDrawList(string $raffleId)
    {
        $raffle = Raffle::findOrFail($raffleId);
        $drawList = $this->getDrawListFromCache($raffle);
        
        return response()->json([
            'success' => true,
            'draw_list' => $drawList,
            'count' => count($drawList)
        ]);
    }

    /**
     * Barajar tickets del sorteo
     */
    public function shuffle(string $raffleId)
    {
        $raffle = Raffle::findOrFail($raffleId);
        
        // Obtener lista actual
        $drawList = $this->getDrawListFromCache($raffle);
        
        if (empty($drawList)) {
            return response()->json([
                'success' => false,
                'message' => 'No hay tickets para barajar.'
            ]);
        }
        
        // Barajar la lista
        shuffle($drawList);
        
        // Guardar lista barajada
        $this->saveDrawList($raffle, $drawList);
        
        return response()->json([
            'success' => true,
            'message' => 'Tickets barajados exitosamente.',
            'draw_list' => $drawList
        ]);
    }

    /**
     * Generar lista de tickets para el sorteo
     */
    private function generateDrawList(Raffle $raffle): void
    {
        $tickets = $raffle->soldTickets()
            ->pluck('ticket_number')
            ->toArray();
        
        // Barajar tickets
        shuffle($tickets);
        
        // Guardar en cache
        $this->saveDrawList($raffle, $tickets);
    }

    /**
     * Obtener lista de tickets del sorteo
     */
    private function getDrawListFromCache(Raffle $raffle): array
    {
        $cacheKey = "draw_list_{$raffle->id}";
        return Cache::get($cacheKey, []);
    }

    /**
     * Guardar lista de tickets del sorteo
     */
    private function saveDrawList(Raffle $raffle, array $tickets): void
    {
        $cacheKey = "draw_list_{$raffle->id}";
        Cache::put($cacheKey, $tickets, now()->addHours(24));
    }

    /**
     * Seleccionar ganador aleatoriamente
     */
    private function selectWinner(array $drawList): string
    {
        return $drawList[array_rand($drawList)];
    }

    /**
     * Marcar ganador
     */
    private function markWinner(Prize $prize, string $ticketNumber): void
    {
        $ticket = Ticket::where('raffle_id', $prize->raffle_id)
            ->where('ticket_number', $ticketNumber)
            ->first();
        
        if ($ticket) {
            $ticket->markAsWinner();
            
            $prize->update([
                'winner_ticket' => $ticketNumber,
                'winner_user_id' => $ticket->user_id,
                'won_at' => now()
            ]);
        }
    }

    /**
     * Remover ticket ganador de la lista
     */
    private function removeFromDrawList(Raffle $raffle, string $ticketNumber): void
    {
        $drawList = $this->getDrawListFromCache($raffle);
        $drawList = array_filter($drawList, fn($ticket) => $ticket !== $ticketNumber);
        $this->saveDrawList($raffle, array_values($drawList));
    }

    /**
     * Limpiar lista de sorteo
     */
    private function clearDrawList(Raffle $raffle): void
    {
        $cacheKey = "draw_list_{$raffle->id}";
        Cache::forget($cacheKey);
    }
}
