import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ChevronLeft, ChevronRight, Check, Search, RefreshCw, Sparkles } from 'lucide-react';

interface NumberSelectorProps {
    isOpen: boolean;
    onClose: () => void;
    onSelect: (number: string) => void;
    raffleId: number;
    raffleName: string;
}

// Simulated data for ticket numbers
const generateTickets = (total: number) => {
    const tickets = [];
    const statuses = ['available', 'sold', 'reserved'];
    
    for (let i = 1; i <= total; i++) {
        const num = i.toString().padStart(5, '0');
        const randomStatus = Math.random() < 0.7 ? 'available' : 
                            (Math.random() < 0.5 ? 'sold' : 'reserved');
        
        tickets.push({
            number: num,
            status: randomStatus
        });
    }
    
    return tickets;
};

export default function NumberSelector({ isOpen, onClose, onSelect, raffleId, raffleName }: NumberSelectorProps) {
    const [search, setSearch] = useState('');
    const [page, setPage] = useState(1);
    const [tickets, setTickets] = useState<Array<{ number: string; status: string }>>([]);
    const [filteredTickets, setFilteredTickets] = useState<Array<{ number: string; status: string }>>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [selectedNumber, setSelectedNumber] = useState<string | null>(null);
    const [showRandomAnimation, setShowRandomAnimation] = useState(false);
    
    const itemsPerPage = 100;
    
    useEffect(() => {
        const fetchTickets = async () => {
            setIsLoading(true);
            // Simulating API call
            await new Promise(resolve => setTimeout(resolve, 1000));
            setTickets(generateTickets(500));
            setIsLoading(false);
        };
        
        if (isOpen) {
            fetchTickets();
        }
    }, [isOpen]);
    
    useEffect(() => {
        let filtered = tickets;
        
        if (search.trim()) {
            filtered = tickets.filter(ticket => 
                ticket.number.includes(search.trim()) ||
                ticket.number === search.trim()
            );
        }
        
        setFilteredTickets(filtered);
        setPage(1);
    }, [search, tickets]);
    
    const totalPages = Math.ceil(filteredTickets.length / itemsPerPage);
    const currentPageTickets = filteredTickets.slice((page - 1) * itemsPerPage, page * itemsPerPage);
    
    const handlePrevPage = () => {
        if (page > 1) setPage(page - 1);
    };
    
    const handleNextPage = () => {
        if (page < totalPages) setPage(page + 1);
    };
    
    const handleSelectNumber = (number: string) => {
        setSelectedNumber(number);
    };
    
    const handleConfirmSelection = () => {
        if (selectedNumber) {
            onSelect(selectedNumber);
        }
    };
    
    const handleRandomNumber = async () => {
        setShowRandomAnimation(true);
        
        // Filter available tickets
        const availableTickets = tickets.filter(t => t.status === 'available');
        
        if (availableTickets.length === 0) {
            setShowRandomAnimation(false);
            return;
        }
        
        // Simulate "random number selection" animation
        let counter = 0;
        const maxIterations = 20;
        const interval = setInterval(() => {
            const randomIndex = Math.floor(Math.random() * availableTickets.length);
            setSelectedNumber(availableTickets[randomIndex].number);
            
            counter++;
            if (counter >= maxIterations) {
                clearInterval(interval);
                setShowRandomAnimation(false);
            }
        }, 100);
    };
    
    const getStatusClass = (status: string) => {
        switch (status) {
            case 'available':
                return 'bg-emerald-500/10 border-emerald-500/30 text-white cursor-pointer hover:bg-emerald-500/20 hover:border-emerald-500/50';
            case 'sold':
                return 'bg-red-500/10 border-red-500/30 text-gray-400 cursor-not-allowed opacity-50';
            case 'reserved':
                return 'bg-amber-500/10 border-amber-500/30 text-gray-400 cursor-not-allowed opacity-50';
            default:
                return 'bg-gray-800 border-gray-700 text-gray-400';
        }
    };
    
    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-2xl bg-gradient-to-br from-slate-900 to-slate-800 border-emerald-500/20 text-white">
                <DialogHeader className="text-center space-y-2">
                    <DialogTitle className="text-xl font-bold bg-gradient-to-r from-emerald-400 to-amber-400 bg-clip-text text-transparent">
                        Selecciona un Número
                    </DialogTitle>
                    <p className="text-sm text-gray-400">
                        {raffleName}
                    </p>
                </DialogHeader>
                
                <div className="space-y-6">
                    {/* Search and Random button */}
                    <div className="flex space-x-3">
                        <div className="relative flex-1">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                            <Input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Buscar número específico..."
                                className="pl-10 bg-slate-800/50 border-slate-600 text-white placeholder:text-gray-400 focus:border-emerald-500 focus:ring-emerald-500/20"
                            />
                        </div>
                        <Button
                            onClick={handleRandomNumber}
                            className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white"
                            disabled={isLoading || showRandomAnimation}
                        >
                            {showRandomAnimation ? (
                                <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                            ) : (
                                <Sparkles className="h-4 w-4 mr-2" />
                            )}
                            Aleatorio
                        </Button>
                    </div>
                    
                    {/* Status legend */}
                    <div className="flex items-center justify-center space-x-6 text-xs">
                        <div className="flex items-center space-x-2">
                            <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                            <span>Disponible</span>
                        </div>
                        <div className="flex items-center space-x-2">
                            <div className="w-3 h-3 rounded-full bg-red-500"></div>
                            <span>Vendido</span>
                        </div>
                        <div className="flex items-center space-x-2">
                            <div className="w-3 h-3 rounded-full bg-amber-500"></div>
                            <span>Reservado</span>
                        </div>
                    </div>
                    
                    {/* Number grid */}
                    <div className="h-64 overflow-y-auto">
                        {isLoading ? (
                            <div className="flex items-center justify-center h-full">
                                <div className="text-center">
                                    <div className="w-8 h-8 border-2 border-emerald-500/30 border-t-emerald-500 rounded-full animate-spin mx-auto mb-2"></div>
                                    <p className="text-gray-400">Cargando números disponibles...</p>
                                </div>
                            </div>
                        ) : currentPageTickets.length > 0 ? (
                            <div className="grid grid-cols-5 gap-2">
                                {currentPageTickets.map((ticket) => (
                                    <button
                                        key={ticket.number}
                                        className={`h-12 border rounded-md flex items-center justify-center font-semibold transition-all ${
                                            getStatusClass(ticket.status)
                                        } ${
                                            selectedNumber === ticket.number ? 'ring-2 ring-emerald-500 border-emerald-500' : ''
                                        }`}
                                        disabled={ticket.status !== 'available'}
                                        onClick={() => handleSelectNumber(ticket.number)}
                                    >
                                        {ticket.number}
                                    </button>
                                ))}
                            </div>
                        ) : (
                            <div className="flex items-center justify-center h-full">
                                <p className="text-gray-400">No se encontraron números con ese criterio</p>
                            </div>
                        )}
                    </div>
                    
                    {/* Pagination */}
                    {!isLoading && filteredTickets.length > 0 && (
                        <div className="flex items-center justify-between">
                            <Button 
                                onClick={handlePrevPage} 
                                disabled={page === 1}
                                variant="outline"
                                className="border-slate-600 text-gray-300 hover:bg-slate-700 hover:text-white"
                            >
                                <ChevronLeft className="h-4 w-4 mr-1" />
                                Anterior
                            </Button>
                            <span className="text-gray-400 text-sm">
                                Página {page} de {totalPages}
                            </span>
                            <Button 
                                onClick={handleNextPage} 
                                disabled={page === totalPages}
                                variant="outline"
                                className="border-slate-600 text-gray-300 hover:bg-slate-700 hover:text-white"
                            >
                                Siguiente
                                <ChevronRight className="h-4 w-4 ml-1" />
                            </Button>
                        </div>
                    )}
                    
                    {/* Selected number and action */}
                    <div className="space-y-4 border-t border-slate-700 pt-4">
                        <div className="flex items-center justify-center">
                            <span className="text-gray-400 mr-2">Número seleccionado:</span>
                            {selectedNumber ? (
                                <span className="font-bold text-xl text-white">{selectedNumber}</span>
                            ) : (
                                <span className="text-gray-500 italic">Ninguno</span>
                            )}
                        </div>
                        
                        <div className="flex space-x-3">
                            <Button
                                variant="outline"
                                onClick={onClose}
                                className="flex-1 border-slate-600 text-gray-300 hover:bg-slate-700 hover:text-white"
                            >
                                Cancelar
                            </Button>
                            <Button
                                onClick={handleConfirmSelection}
                                disabled={!selectedNumber}
                                className="flex-1 bg-gradient-to-r from-emerald-500 to-amber-500 hover:from-emerald-600 hover:to-amber-600 text-white font-semibold"
                            >
                                <Check className="h-4 w-4 mr-2" />
                                Confirmar número
                            </Button>
                        </div>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}
