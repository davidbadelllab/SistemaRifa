import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Ticket, Clock, Users, Gift, Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';

interface AvailableNumbersCardProps {
    raffle: {
        id: number;
        title: string;
        description: string;
        total_tickets: number;
        available_tickets: number;
        ticket_price: number;
        currency_code: string;
        currency_symbol?: string;
        draw_date: string;
        featured_image?: string;
        prizes: Array<{
            id: number;
            name: string;
            description: string;
            value: number;
        }>;
    };
    onSelectNumber: (raffleId: number) => void;
}

export default function AvailableNumbersCard({ raffle, onSelectNumber }: AvailableNumbersCardProps) {
    const [timeLeft, setTimeLeft] = useState('');
    const [isAnimating, setIsAnimating] = useState(false);
    const [currentPrizeIndex, setCurrentPrizeIndex] = useState(0);

    useEffect(() => {
        const calculateTimeLeft = () => {
            const drawDate = new Date(raffle.draw_date);
            const now = new Date();
            const difference = drawDate.getTime() - now.getTime();

            if (difference > 0) {
                const days = Math.floor(difference / (1000 * 60 * 60 * 24));
                const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
                const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
                
                setTimeLeft(`${days}d ${hours}h ${minutes}m`);
            } else {
                setTimeLeft('Finalizado');
            }
        };

        calculateTimeLeft();
        const interval = setInterval(calculateTimeLeft, 60000);

        return () => clearInterval(interval);
    }, [raffle.draw_date]);

    const soldPercentage = ((raffle.total_tickets - raffle.available_tickets) / raffle.total_tickets) * 100;
    
    // Generate sample numbers for each prize
    const generateNumbersForPrize = (prizeId: number) => {
        const numbers = [];
        const startRange = (prizeId - 1) * 1000;
        for (let i = 0; i < 20; i++) {
            const randomNum = startRange + Math.floor(Math.random() * 1000) + 1;
            numbers.push(randomNum.toString().padStart(4, '0'));
        }
        return numbers.sort();
    };

    const handleSelectNumber = () => {
        setIsAnimating(true);
        setTimeout(() => setIsAnimating(false), 300);
        onSelectNumber(raffle.id);
    };

    const nextPrize = () => {
        setCurrentPrizeIndex((prev) => (prev + 1) % raffle.prizes.length);
    };
    
    const prevPrize = () => {
        setCurrentPrizeIndex((prev) => (prev - 1 + raffle.prizes.length) % raffle.prizes.length);
    };

    const currentPrize = raffle.prizes[currentPrizeIndex];
    const prizeNumbers = currentPrize ? generateNumbersForPrize(currentPrize.id) : [];

    return (
        <Card className={`group hover:shadow-2xl transition-all duration-500 bg-gradient-to-br from-slate-900/90 to-slate-800/90 backdrop-blur-xl border-emerald-500/20 hover:border-amber-400/40 overflow-hidden ${isAnimating ? 'scale-95' : 'hover:scale-105'}`}>
            {/* Featured Image or Gradient Background */}
            <div className="relative h-48 overflow-hidden">
                {raffle.featured_image ? (
                    <img 
                        src={raffle.featured_image} 
                        alt={raffle.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                ) : (
                    <div className="w-full h-full bg-gradient-to-br from-emerald-600 via-teal-500 to-amber-500 opacity-80" />
                )}
                
                {/* Overlay with sparkles */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute top-4 right-4">
                    <Badge className="bg-emerald-500/90 text-white backdrop-blur-sm border-0 animate-pulse">
                        <Sparkles className="h-3 w-3 mr-1" />
                        Activo
                    </Badge>
                </div>

                {/* Time left indicator */}
                <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-sm rounded-lg px-3 py-1">
                    <div className="flex items-center text-white text-sm">
                        <Clock className="h-4 w-4 mr-2 text-amber-400" />
                        <span className="font-medium">{timeLeft}</span>
                    </div>
                </div>
            </div>

            <CardHeader className="pb-3">
                <CardTitle className="text-xl font-bold text-white group-hover:text-emerald-400 transition-colors">
                    {raffle.title}
                </CardTitle>
                <p className="text-gray-300 text-sm line-clamp-2">
                    {raffle.description}
                </p>
            </CardHeader>

            <CardContent className="space-y-4">
                {/* Stats */}
                <div className="grid grid-cols-2 gap-4">
                    <div className="bg-emerald-500/10 rounded-lg p-3 border border-emerald-500/20">
                        <div className="flex items-center text-emerald-400">
                            <Ticket className="h-4 w-4 mr-2" />
                            <span className="text-sm font-medium">Disponibles</span>
                        </div>
                        <p className="text-xl font-bold text-white mt-1">
                            {raffle.available_tickets.toLocaleString()}
                        </p>
                    </div>

                    <div className="bg-amber-500/10 rounded-lg p-3 border border-amber-500/20">
                        <div className="flex items-center text-amber-400">
                            <Users className="h-4 w-4 mr-2" />
                            <span className="text-sm font-medium">Vendidos</span>
                        </div>
                        <p className="text-xl font-bold text-white mt-1">
                            {(raffle.total_tickets - raffle.available_tickets).toLocaleString()}
                        </p>
                    </div>
                </div>

                {/* Progress bar */}
                <div className="space-y-2">
                    <div className="flex justify-between text-sm text-gray-300">
                        <span>Progreso de venta</span>
                        <span>{soldPercentage.toFixed(1)}%</span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-2 overflow-hidden">
                        <div 
                            className="bg-gradient-to-r from-emerald-500 to-amber-500 h-2 rounded-full transition-all duration-1000 ease-out"
                            style={{ width: `${soldPercentage}%` }}
                        />
                    </div>
                </div>

                {/* Prize Carousel */}
                {raffle.prizes.length > 0 && (
                    <div className="bg-gradient-to-r from-gray-800/30 to-gray-900/30 rounded-lg border border-gray-600/20 overflow-hidden">
                        {/* Carousel Header */}
                        <div className="flex items-center justify-between p-3 border-b border-gray-600/20">
                            <div className="flex items-center text-amber-400">
                                <Gift className="h-4 w-4 mr-2" />
                                <span className="text-sm font-medium">Premios del Sorteo</span>
                            </div>
                            
                            {raffle.prizes.length > 1 && (
                                <div className="flex items-center space-x-2">
                                    <button
                                        onClick={prevPrize}
                                        className="p-1 rounded-full bg-slate-700/50 hover:bg-slate-600/50 text-white/70 hover:text-white transition-colors"
                                    >
                                        <ChevronLeft className="h-4 w-4" />
                                    </button>
                                    
                                    <div className="flex space-x-1">
                                        {raffle.prizes.map((_, index) => (
                                            <div
                                                key={index}
                                                className={`w-2 h-2 rounded-full transition-colors ${
                                                    index === currentPrizeIndex ? 'bg-emerald-400' : 'bg-slate-600'
                                                }`}
                                            />
                                        ))}
                                    </div>
                                    
                                    <button
                                        onClick={nextPrize}
                                        className="p-1 rounded-full bg-slate-700/50 hover:bg-slate-600/50 text-white/70 hover:text-white transition-colors"
                                    >
                                        <ChevronRight className="h-4 w-4" />
                                    </button>
                                </div>
                            )}
                        </div>
                        
                        {/* Current Prize Display */}
                        {currentPrize && (
                            <div className="p-4">
                                <div className="flex justify-between items-start mb-3">
                                    <div>
                                        <h5 className="text-lg font-bold text-white mb-1">{currentPrize.name}</h5>
                                        <p className="text-sm text-gray-300">{currentPrize.description}</p>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-xl font-bold text-amber-400">
                                            {raffle.currency_symbol || '$'}{currentPrize.value.toLocaleString()}
                                        </div>
                                        <div className="text-xs text-gray-400">valor</div>
                                    </div>
                                </div>
                                
                                {/* Prize Number Grid */}
                                <div className="bg-slate-800/50 rounded-lg p-3 border border-slate-700/50">
                                    <h6 className="text-xs font-semibold text-gray-300 mb-2 flex items-center">
                                        <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full mr-2"></span>
                                        Números Disponibles para {currentPrize.name}
                                    </h6>
                                    <div className="grid grid-cols-5 gap-1.5">
                                        {prizeNumbers.slice(0, 15).map((number, index) => (
                                            <div
                                                key={index}
                                                className="bg-slate-700/40 border border-slate-600/50 rounded-md py-1.5 px-1 text-center text-white font-mono text-xs hover:bg-emerald-500/20 hover:border-emerald-400/50 transition-all cursor-pointer transform hover:scale-105 hover:shadow-lg"
                                            >
                                                {number}
                                            </div>
                                        ))}
                                    </div>
                                    <div className="text-xs text-gray-400 mt-2 text-center">
                                        +{prizeNumbers.length - 15} números más para este premio
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                )}

                {/* Price and Action */}
                <div className="flex items-center justify-between pt-2">
                    <div className="text-center">
                        <p className="text-gray-400 text-sm">Precio por número</p>
                        <p className="text-2xl font-bold text-white">
                            {raffle.currency_symbol || '$'}{raffle.ticket_price}
                        </p>
                    </div>
                    
                    <Button
                        onClick={handleSelectNumber}
                        className="bg-gradient-to-r from-emerald-500 to-amber-500 hover:from-emerald-600 hover:to-amber-600 text-white font-semibold px-6 py-3 rounded-xl shadow-lg hover:shadow-emerald-500/25 transition-all duration-300 transform hover:-translate-y-1"
                        disabled={raffle.available_tickets === 0}
                    >
                        {raffle.available_tickets === 0 ? 'Agotado' : 'Ver Todos los Números'}
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
}
