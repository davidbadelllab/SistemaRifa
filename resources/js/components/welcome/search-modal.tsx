import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Search, Phone, Mail, Hash, User, MapPin, Calendar, Trophy, AlertCircle } from 'lucide-react';

interface SearchModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSearch: (query: string, type: 'ticket' | 'phone' | 'email') => void;
}

interface SearchResult {
    ticket_number: string;
    participant_name: string;
    contact_info: string;
    raffle_title: string;
    purchase_date: string;
    status: 'confirmed' | 'pending' | 'winner';
}

export default function SearchModal({ isOpen, onClose, onSearch }: SearchModalProps) {
    const [searchType, setSearchType] = useState<'ticket' | 'phone' | 'email'>('ticket');
    const [searchQuery, setSearchQuery] = useState('');
    const [isSearching, setIsSearching] = useState(false);
    const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
    const [hasSearched, setHasSearched] = useState(false);

    const handleSearch = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!searchQuery.trim()) return;

        setIsSearching(true);
        setHasSearched(true);

        try {
            // Simular búsqueda (reemplazar con llamada real a la API)
            await new Promise(resolve => setTimeout(resolve, 1500));
            
            // Datos de ejemplo
            const mockResults: SearchResult[] = [
                {
                    ticket_number: '00123',
                    participant_name: 'Juan Pérez',
                    contact_info: searchType === 'email' ? 'juan@email.com' : '+1 234 567 8900',
                    raffle_title: 'Gran Sorteo Navideño 2024',
                    purchase_date: '2024-12-01',
                    status: 'confirmed'
                },
                {
                    ticket_number: '00456',
                    participant_name: 'Juan Pérez',
                    contact_info: searchType === 'email' ? 'juan@email.com' : '+1 234 567 8900',
                    raffle_title: 'Sorteo Especial Enero',
                    purchase_date: '2024-01-15',
                    status: 'winner'
                }
            ];
            
            setSearchResults(mockResults);
            onSearch(searchQuery, searchType);
        } finally {
            setIsSearching(false);
        }
    };

    const resetSearch = () => {
        setSearchQuery('');
        setSearchResults([]);
        setHasSearched(false);
    };

    const handleClose = () => {
        resetSearch();
        onClose();
    };

    const getSearchIcon = () => {
        switch (searchType) {
            case 'ticket': return Hash;
            case 'phone': return Phone;
            case 'email': return Mail;
            default: return Search;
        }
    };

    const getSearchPlaceholder = () => {
        switch (searchType) {
            case 'ticket': return 'Ejemplo: 00123';
            case 'phone': return 'Ejemplo: +1 234 567 8900';
            case 'email': return 'Ejemplo: tu@email.com';
            default: return 'Ingresa tu búsqueda';
        }
    };

    const getStatusBadge = (status: SearchResult['status']) => {
        switch (status) {
            case 'winner':
                return <Badge className="bg-amber-500/20 text-amber-400 border-amber-500/30">🏆 Ganador</Badge>;
            case 'confirmed':
                return <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30">✓ Confirmado</Badge>;
            case 'pending':
                return <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30">⏳ Pendiente</Badge>;
            default:
                return null;
        }
    };

    const SearchIcon = getSearchIcon();

    return (
        <Dialog open={isOpen} onOpenChange={handleClose}>
            <DialogContent className="sm:max-w-2xl bg-gradient-to-br from-slate-900 to-slate-800 border-emerald-500/20 text-white max-h-[80vh] overflow-hidden flex flex-col">
                <DialogHeader className="flex-shrink-0">
                    <div className="flex items-center space-x-3 mb-4">
                        <div className="bg-gradient-to-br from-emerald-400 to-amber-400 p-3 rounded-xl shadow-lg">
                            <Search className="h-6 w-6 text-white" />
                        </div>
                        <div>
                            <DialogTitle className="text-xl font-bold bg-gradient-to-r from-emerald-400 to-amber-400 bg-clip-text text-transparent">
                                Buscar Participación
                            </DialogTitle>
                            <p className="text-sm text-gray-400 mt-1">
                                Encuentra tus números y verifica tu participación
                            </p>
                        </div>
                    </div>
                </DialogHeader>

                <div className="flex-1 overflow-y-auto">
                    {/* Search Type Selection */}
                    <div className="flex rounded-lg bg-slate-800/50 p-1 border border-slate-700 mb-6">
                        {[
                            { key: 'ticket', label: 'Número', icon: Hash },
                            { key: 'phone', label: 'Teléfono', icon: Phone },
                            { key: 'email', label: 'Email', icon: Mail }
                        ].map(({ key, label, icon: Icon }) => (
                            <button
                                key={key}
                                type="button"
                                onClick={() => {
                                    setSearchType(key as typeof searchType);
                                    resetSearch();
                                }}
                                className={`flex-1 flex items-center justify-center space-x-2 py-3 px-4 rounded-md font-medium transition-all duration-200 ${
                                    searchType === key
                                        ? 'bg-emerald-500 text-white shadow-lg'
                                        : 'text-gray-400 hover:text-white hover:bg-slate-700/50'
                                }`}
                            >
                                <Icon className="h-4 w-4" />
                                <span>{label}</span>
                            </button>
                        ))}
                    </div>

                    {/* Search Form */}
                    <form onSubmit={handleSearch} className="space-y-4 mb-6">
                        <div className="space-y-2">
                            <Label className="flex items-center text-gray-300">
                                <SearchIcon className="h-4 w-4 mr-2" />
                                {searchType === 'ticket' ? 'Número de ticket' : 
                                 searchType === 'phone' ? 'Número de teléfono' : 'Correo electrónico'}
                            </Label>
                            <div className="relative">
                                <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                                <Input
                                    type={searchType === 'email' ? 'email' : searchType === 'phone' ? 'tel' : 'text'}
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="pl-10 bg-slate-800/50 border-slate-600 text-white placeholder:text-gray-400 focus:border-emerald-500 focus:ring-emerald-500/20"
                                    placeholder={getSearchPlaceholder()}
                                    required
                                />
                            </div>
                        </div>

                        <Button
                            type="submit"
                            className="w-full bg-gradient-to-r from-emerald-500 to-amber-500 hover:from-emerald-600 hover:to-amber-600 text-white font-semibold shadow-lg hover:shadow-emerald-500/25 transition-all duration-300"
                            disabled={isSearching || !searchQuery.trim()}
                        >
                            {isSearching ? (
                                <div className="flex items-center space-x-2">
                                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                    <span>Buscando...</span>
                                </div>
                            ) : (
                                <div className="flex items-center space-x-2">
                                    <Search className="h-4 w-4" />
                                    <span>Buscar</span>
                                </div>
                            )}
                        </Button>
                    </form>

                    {/* Search Results */}
                    {hasSearched && (
                        <div className="space-y-4">
                            {isSearching ? (
                                <div className="flex items-center justify-center py-8">
                                    <div className="text-center">
                                        <div className="w-8 h-8 border-2 border-emerald-500/30 border-t-emerald-500 rounded-full animate-spin mx-auto mb-2" />
                                        <p className="text-gray-400">Buscando participaciones...</p>
                                    </div>
                                </div>
                            ) : searchResults.length > 0 ? (
                                <div className="space-y-3">
                                    <h3 className="font-semibold text-white flex items-center">
                                        <Trophy className="h-4 w-4 mr-2 text-emerald-400" />
                                        Participaciones encontradas ({searchResults.length})
                                    </h3>
                                    {searchResults.map((result, index) => (
                                        <div
                                            key={index}
                                            className="bg-slate-800/50 rounded-lg p-4 border border-slate-700 hover:border-emerald-500/30 transition-colors"
                                        >
                                            <div className="flex items-start justify-between mb-3">
                                                <div className="flex items-center space-x-3">
                                                    <div className="bg-emerald-500/20 rounded-lg p-2">
                                                        <Hash className="h-4 w-4 text-emerald-400" />
                                                    </div>
                                                    <div>
                                                        <p className="font-semibold text-white">
                                                            Número {result.ticket_number}
                                                        </p>
                                                        <p className="text-sm text-gray-400">
                                                            {result.raffle_title}
                                                        </p>
                                                    </div>
                                                </div>
                                                {getStatusBadge(result.status)}
                                            </div>

                                            <div className="grid grid-cols-2 gap-4 text-sm">
                                                <div className="flex items-center text-gray-300">
                                                    <User className="h-3 w-3 mr-2" />
                                                    {result.participant_name}
                                                </div>
                                                <div className="flex items-center text-gray-300">
                                                    <Calendar className="h-3 w-3 mr-2" />
                                                    {new Date(result.purchase_date).toLocaleDateString()}
                                                </div>
                                                <div className="flex items-center text-gray-300 col-span-2">
                                                    {searchType === 'email' ? <Mail className="h-3 w-3 mr-2" /> : <Phone className="h-3 w-3 mr-2" />}
                                                    {result.contact_info}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="text-center py-8">
                                    <AlertCircle className="h-12 w-12 text-gray-500 mx-auto mb-3" />
                                    <h3 className="font-semibold text-white mb-2">No se encontraron resultados</h3>
                                    <p className="text-gray-400 mb-4">
                                        No hay participaciones registradas con {searchType === 'ticket' ? 'este número' : searchType === 'phone' ? 'este teléfono' : 'este email'}
                                    </p>
                                    <Button
                                        variant="outline"
                                        onClick={resetSearch}
                                        className="border-slate-600 text-gray-300 hover:bg-slate-700 hover:text-white"
                                    >
                                        Buscar otro
                                    </Button>
                                </div>
                            )}
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className="flex-shrink-0 pt-4 border-t border-slate-700">
                    <Button
                        variant="outline"
                        onClick={handleClose}
                        className="w-full border-slate-600 text-gray-300 hover:bg-slate-700 hover:text-white"
                    >
                        Cerrar
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    );
}
