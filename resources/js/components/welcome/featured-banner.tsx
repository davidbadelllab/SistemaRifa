import { ChevronLeft, ChevronRight, Trophy, Calendar, Ticket, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useEffect, useState } from 'react';

interface FeaturedBannerProps {
    raffle: {
        id: number;
        title: string;
        description: string;
        draw_date: string;
        total_tickets: number;
        available_tickets: number;
        ticket_price: number;
        currency_code: string;
        currency_symbol?: string;
        featured_image?: string;
    };
    onParticipate: (raffleId: number) => void;
}

export default function FeaturedBanner({ raffle, onParticipate }: FeaturedBannerProps) {
    const [timeLeft, setTimeLeft] = useState('');

    useEffect(() => {
        const calculateTimeLeft = () => {
            const drawDate = new Date(raffle.draw_date);
            const now = new Date();
            const difference = drawDate.getTime() - now.getTime();

            if (difference > 0) {
                const days = Math.floor(difference / (1000 * 60 * 60 * 24));
                const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
                const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
                
                setTimeLeft(`${days} días ${hours} horas ${minutes} minutos`);
            } else {
                setTimeLeft('Finalizado');
            }
        };

        calculateTimeLeft();
        const interval = setInterval(calculateTimeLeft, 60000);

        return () => clearInterval(interval);
    }, [raffle.draw_date]);

    // Calculate progress percentage
    const progressPercentage = ((raffle.total_tickets - raffle.available_tickets) / raffle.total_tickets) * 100;
    
    return (
        <div className="relative overflow-hidden rounded-xl shadow-2xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 border border-emerald-500/20">
            {/* Animated background patterns */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute -inset-[10px] bg-[radial-gradient(#22c55e15_1px,#00000000_1px)] bg-[size:20px_20px] opacity-50"></div>
                <div className="absolute top-0 -left-48 w-96 h-96 bg-emerald-500 rounded-full mix-blend-overlay filter blur-3xl opacity-10 animate-blob"></div>
                <div className="absolute top-0 -right-48 w-96 h-96 bg-amber-500 rounded-full mix-blend-overlay filter blur-3xl opacity-10 animate-blob animation-delay-2000"></div>
                <div className="absolute -bottom-48 left-48 w-96 h-96 bg-emerald-500 rounded-full mix-blend-overlay filter blur-3xl opacity-10 animate-blob animation-delay-4000"></div>
            </div>
            
            {/* Content */}
            <div className="relative flex flex-col md:flex-row md:items-center gap-6 p-6 md:p-8">
                {/* Left side - Image/Graphic */}
                <div className="w-full md:w-2/5 h-60 md:h-80 overflow-hidden rounded-lg relative">
                    {raffle.featured_image ? (
                        <img 
                            src={raffle.featured_image} 
                            alt={raffle.title}
                            className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                        />
                    ) : (
                        <div className="w-full h-full bg-gradient-to-br from-emerald-600 via-teal-500 to-amber-500 opacity-80 flex items-center justify-center">
                            <Trophy className="h-24 w-24 text-white/80" />
                        </div>
                    )}
                    
                    {/* Overlay with time left */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-4">
                        <div className="flex items-center space-x-2 text-amber-400">
                            <Calendar className="h-5 w-5" />
                            <span className="font-semibold">Tiempo restante:</span>
                        </div>
                        <div className="font-bold text-xl text-white mt-1">{timeLeft}</div>
                    </div>
                </div>
                
                {/* Right side - Content */}
                <div className="w-full md:w-3/5 space-y-6">
                    <div>
                        <h2 className="text-3xl font-bold bg-gradient-to-r from-emerald-400 to-amber-400 bg-clip-text text-transparent">
                            {raffle.title}
                        </h2>
                        <p className="text-white/80 mt-2 line-clamp-3">
                            {raffle.description}
                        </p>
                    </div>
                    
                    {/* Stats */}
                    <div className="grid grid-cols-2 gap-4">
                        <div className="bg-slate-800/70 rounded-lg p-4 backdrop-blur-sm border border-slate-700/50">
                            <div className="flex items-center text-emerald-400 mb-1">
                                <Ticket className="h-4 w-4 mr-2" />
                                <span className="font-medium">Disponibles</span>
                            </div>
                            <p className="text-2xl font-bold text-white">
                                {raffle.available_tickets.toLocaleString()}
                            </p>
                            <p className="text-sm text-gray-400">
                                de {raffle.total_tickets.toLocaleString()} boletos
                            </p>
                        </div>
                        
                        <div className="bg-slate-800/70 rounded-lg p-4 backdrop-blur-sm border border-slate-700/50">
                            <div className="flex items-center text-amber-400 mb-1">
                                <Check className="h-4 w-4 mr-2" />
                                <span className="font-medium">Precio</span>
                            </div>
                            <p className="text-2xl font-bold text-white">
                                {raffle.currency_symbol || '$'}{raffle.ticket_price}
                            </p>
                            <p className="text-sm text-gray-400">
                                por número
                            </p>
                        </div>
                    </div>
                    
                    {/* Progress bar */}
                    <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                            <span className="text-white/80">Avance de venta</span>
                            <span className="text-emerald-400 font-semibold">{progressPercentage.toFixed(1)}%</span>
                        </div>
                        <div className="w-full bg-slate-800/70 rounded-full h-2.5 overflow-hidden">
                            <div 
                                className="bg-gradient-to-r from-emerald-500 to-amber-500 h-2.5 rounded-full transition-all duration-1000 ease-out"
                                style={{ width: `${progressPercentage}%` }}
                            />
                        </div>
                    </div>
                    
                    {/* Action button */}
                    <Button
                        onClick={() => onParticipate(raffle.id)}
                        className="w-full bg-gradient-to-r from-emerald-500 to-amber-500 hover:from-emerald-600 hover:to-amber-600 text-white font-semibold px-6 py-6 rounded-xl shadow-lg hover:shadow-emerald-500/25 transition-all duration-300 transform hover:-translate-y-1 text-lg"
                    >
                        Participar Ahora
                    </Button>
                </div>
            </div>
        </div>
    );
}
