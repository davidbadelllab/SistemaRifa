import { useState, useEffect } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import FloatingHeader from '@/components/welcome/floating-header';
import { 
    ArrowLeft, 
    Search, 
    Filter, 
    Calendar, 
    DollarSign, 
    Ticket, 
    Trophy, 
    Users,
    Gift,
    Sparkles,
    Clock,
    TrendingUp
} from 'lucide-react';

interface SorteosIndexProps {
    raffles: {
        data: Array<{
            id: number;
            title: string;
            description: string;
            slug: string;
            total_tickets: number;
            available_tickets: number;
            sold_tickets: number;
            ticket_price: number;
            currency_code: string;
            currency_symbol: string;
            draw_date: string;
            draw_time: string;
            featured_image?: string;
            is_featured: boolean;
            status: string;
            prizes: Array<{
                id: number;
                name: string;
                description: string;
                value: number;
                position: number;
            }>;
        }>;
        current_page: number;
        last_page: number;
        total: number;
        per_page: number;
        links: any[];
    };
    stats: {
        total_raffles: number;
        total_prizes_value: number;
        total_tickets_available: number;
        featured_raffles_count: number;
    };
    countries?: Array<{
        code_iso2: string;
        name: string;
        phone_code: string;
    }>;
}

export default function SorteosIndex({ raffles, stats, countries = [] }: SorteosIndexProps) {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('todos');
    const [selectedCountry, setSelectedCountry] = useState<string>('CO'); // Inicial temporal
    
    // Usar países reales de la base de datos o de respaldo
    const displayCountries = countries.length > 0 ? countries : [
        { code: 'CO', name: 'Colombia', phone_code: '+57' },
        { code: 'MX', name: 'México', phone_code: '+52' },
        { code: 'AR', name: 'Argentina', phone_code: '+54' },
        { code: 'BR', name: 'Brasil', phone_code: '+55' },
        { code: 'CL', name: 'Chile', phone_code: '+56' },
        { code: 'PE', name: 'Perú', phone_code: '+51' },
        { code: 'UY', name: 'Uruguay', phone_code: '+598' },
        { code: 'VE', name: 'Venezuela', phone_code: '+58' }
    ];
    
    // Sincronizar país seleccionado con países disponibles
    useEffect(() => {
        if (displayCountries.length > 0) {
            // Si no existe el país seleccionado en la lista
            const countryExists = displayCountries.some(c => c.code === selectedCountry);
            if (!countryExists) {
                // Usar el primer país disponible
                setSelectedCountry(displayCountries[0].code);
            }
        }
    }, [displayCountries, selectedCountry]);
    

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('es-CO', {
            style: 'currency',
            currency: 'COP',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0,
        }).format(amount);
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('es-CO', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    const calculateTimeLeft = (drawDate: string, drawTime: string) => {
        const now = new Date();
        const draw = new Date(`${drawDate} ${drawTime}`);
        const difference = draw.getTime() - now.getTime();
        
        if (difference > 0) {
            const days = Math.floor(difference / (1000 * 60 * 60 * 24));
            if (days > 0) {
                return `${days} día${days > 1 ? 's' : ''}`;
            } else {
                const hours = Math.floor(difference / (1000 * 60 * 60));
                return `${hours} hora${hours > 1 ? 's' : ''}`;
            }
        }
        return 'Finalizado';
    };

    const handleParticipate = (raffleId: number) => {
        // Aquí iría la lógica para participar en el sorteo
        console.log('Participate in raffle:', raffleId);
    };
    
    const handleCountryChange = (countryCode: string) => {
        setSelectedCountry(countryCode);
        console.log('Country changed to:', countryCode);
        // Aquí se puede implementar lógica para filtrar sorteos por país o cambiar configuración
    };
    
    const handleSearchClick = () => {
        // Lógica para abrir modal de búsqueda
        console.log('Search clicked');
    };

    return (
        <>
            <Head title="Todos los Sorteos - Gana Increíbles Premios">
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600" rel="stylesheet" />
            </Head>
            
            <div className="min-h-screen bg-slate-900 relative overflow-hidden">
                {/* Animated background */}
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(34,197,94,0.1),transparent)] opacity-70"></div>
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(245,158,11,0.1),transparent)] opacity-70"></div>
                
                {/* Floating Header */}
                <FloatingHeader 
                    onSearchClick={handleSearchClick}
                    isAuthenticated={false}
                    countries={displayCountries}
                    selectedCountry={selectedCountry}
                    onCountryChange={handleCountryChange}
                />
                
                {/* Header */}
                <header className="relative z-10 bg-slate-900/80 backdrop-blur-xl border-b border-slate-800 mt-20">
                    <div className="container mx-auto px-4 py-6">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4">
                                <Link 
                                    href="/"
                                    className="flex items-center text-white/70 hover:text-white transition-colors"
                                >
                                    <ArrowLeft className="h-5 w-5 mr-2" />
                                    Volver al Inicio
                                </Link>
                            </div>
                            
                            <div className="text-center">
                                <h1 className="text-3xl font-bold bg-gradient-to-r from-emerald-400 to-amber-400 bg-clip-text text-transparent">
                                    Todos los Sorteos
                                </h1>
                                <p className="text-white/60 mt-1">
                                    Explora todas las oportunidades disponibles
                                </p>
                            </div>
                            
                            <div className="w-32"></div> {/* Spacer for balance */}
                        </div>
                    </div>
                </header>

                {/* Stats Section */}
                <section className="relative z-10 py-8">
                    <div className="container mx-auto px-4">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            <Card className="bg-slate-800/50 border-emerald-500/20">
                                <CardContent className="p-4 text-center">
                                    <div className="flex items-center justify-center mb-2">
                                        <Ticket className="h-6 w-6 text-emerald-400" />
                                    </div>
                                    <div className="text-2xl font-bold text-white">{stats.total_raffles}</div>
                                    <div className="text-sm text-gray-400">Sorteos Activos</div>
                                </CardContent>
                            </Card>
                            
                            <Card className="bg-slate-800/50 border-amber-500/20">
                                <CardContent className="p-4 text-center">
                                    <div className="flex items-center justify-center mb-2">
                                        <DollarSign className="h-6 w-6 text-amber-400" />
                                    </div>
                                    <div className="text-2xl font-bold text-white">{formatCurrency(stats.total_prizes_value)}</div>
                                    <div className="text-sm text-gray-400">En Premios</div>
                                </CardContent>
                            </Card>
                            
                            <Card className="bg-slate-800/50 border-blue-500/20">
                                <CardContent className="p-4 text-center">
                                    <div className="flex items-center justify-center mb-2">
                                        <Users className="h-6 w-6 text-blue-400" />
                                    </div>
                                    <div className="text-2xl font-bold text-white">{stats.total_tickets_available.toLocaleString()}</div>
                                    <div className="text-sm text-gray-400">Tickets Disponibles</div>
                                </CardContent>
                            </Card>
                            
                            <Card className="bg-slate-800/50 border-purple-500/20">
                                <CardContent className="p-4 text-center">
                                    <div className="flex items-center justify-center mb-2">
                                        <Sparkles className="h-6 w-6 text-purple-400" />
                                    </div>
                                    <div className="text-2xl font-bold text-white">{stats.featured_raffles_count}</div>
                                    <div className="text-sm text-gray-400">Destacados</div>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </section>

                {/* Filters Section */}
                <section className="relative z-10 py-6">
                    <div className="container mx-auto px-4">
                        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
                            <div className="flex-1 max-w-md">
                                <div className="relative">
                                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                                    <Input
                                        type="text"
                                        placeholder="Buscar sorteos..."
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        className="pl-10 bg-slate-800/50 border-slate-700 text-white placeholder:text-gray-400"
                                    />
                                </div>
                            </div>
                            
                            <div className="flex gap-2">
                                <Button
                                    variant={selectedCategory === 'todos' ? 'default' : 'outline'}
                                    onClick={() => setSelectedCategory('todos')}
                                    className={selectedCategory === 'todos' ? 'bg-emerald-600 hover:bg-emerald-700' : 'border-slate-700 text-white hover:bg-slate-800'}
                                >
                                    Todos
                                </Button>
                                <Button
                                    variant={selectedCategory === 'destacados' ? 'default' : 'outline'}
                                    onClick={() => setSelectedCategory('destacados')}
                                    className={selectedCategory === 'destacados' ? 'bg-amber-600 hover:bg-amber-700' : 'border-slate-700 text-white hover:bg-slate-800'}
                                >
                                    <Sparkles className="h-4 w-4 mr-2" />
                                    Destacados
                                </Button>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Raffles Grid */}
                <main className="relative z-10 pb-16">
                    <div className="container mx-auto px-4">
                        {raffles.data.length > 0 ? (
                            <>
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {raffles.data.map((raffle) => (
                                        <Card key={raffle.id} className="group hover:shadow-2xl transition-all duration-500 bg-gradient-to-br from-slate-900/90 to-slate-800/90 backdrop-blur-xl border-emerald-500/20 hover:border-amber-400/40 overflow-hidden hover:scale-105">
                                            {/* Featured Image */}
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
                                                
                                                {/* Overlay */}
                                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                                                
                                                {/* Badges */}
                                                <div className="absolute top-4 right-4">
                                                    {raffle.is_featured && (
                                                        <Badge className="bg-amber-500/90 text-white backdrop-blur-sm border-0 mb-2">
                                                            <Sparkles className="h-3 w-3 mr-1" />
                                                            Destacado
                                                        </Badge>
                                                    )}
                                                </div>

                                                {/* Time left */}
                                                <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-sm rounded-lg px-3 py-1">
                                                    <div className="flex items-center text-white text-sm">
                                                        <Clock className="h-4 w-4 mr-2 text-amber-400" />
                                                        <span className="font-medium">{calculateTimeLeft(raffle.draw_date, raffle.draw_time)}</span>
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
                                                            <DollarSign className="h-4 w-4 mr-2" />
                                                            <span className="text-sm font-medium">Precio</span>
                                                        </div>
                                                        <p className="text-xl font-bold text-white mt-1">
                                                            {raffle.currency_symbol}{raffle.ticket_price}
                                                        </p>
                                                    </div>
                                                </div>

                                                {/* Progress bar */}
                                                <div className="space-y-2">
                                                    <div className="flex justify-between text-sm text-gray-300">
                                                        <span>Progreso de venta</span>
                                                        <span>{(((raffle.total_tickets - raffle.available_tickets) / raffle.total_tickets) * 100).toFixed(1)}%</span>
                                                    </div>
                                                    <div className="w-full bg-gray-700 rounded-full h-2 overflow-hidden">
                                                        <div 
                                                            className="bg-gradient-to-r from-emerald-500 to-amber-500 h-2 rounded-full transition-all duration-1000 ease-out"
                                                            style={{ width: `${((raffle.total_tickets - raffle.available_tickets) / raffle.total_tickets) * 100}%` }}
                                                        />
                                                    </div>
                                                </div>

                                                {/* Main Prize */}
                                                {raffle.prizes.length > 0 && (
                                                    <div className="bg-gradient-to-r from-gray-800/30 to-gray-900/30 rounded-lg border border-gray-600/20 p-3">
                                                        <div className="flex items-center justify-between">
                                                            <div className="flex items-center text-amber-400 mb-1">
                                                                <Trophy className="h-4 w-4 mr-2" />
                                                                <span className="text-sm font-medium">Premio Principal</span>
                                                            </div>
                                                        </div>
                                                        <div className="flex justify-between items-center">
                                                            <div>
                                                                <h5 className="text-sm font-bold text-white">{raffle.prizes[0].name}</h5>
                                                                <p className="text-xs text-gray-400">{raffle.prizes[0].description}</p>
                                                            </div>
                                                            <div className="text-lg font-bold text-amber-400">
                                                                {raffle.currency_symbol}{raffle.prizes[0].value.toLocaleString()}
                                                            </div>
                                                        </div>
                                                        {raffle.prizes.length > 1 && (
                                                            <p className="text-xs text-gray-500 mt-1">
                                                                +{raffle.prizes.length - 1} premio{raffle.prizes.length > 2 ? 's' : ''} más
                                                            </p>
                                                        )}
                                                    </div>
                                                )}

                                                {/* Action button */}
                                                <Button
                                                    onClick={() => handleParticipate(raffle.id)}
                                                    className="w-full bg-gradient-to-r from-emerald-500 to-amber-500 hover:from-emerald-600 hover:to-amber-600 text-white font-semibold px-6 py-3 rounded-xl shadow-lg hover:shadow-emerald-500/25 transition-all duration-300 transform hover:-translate-y-1"
                                                    disabled={raffle.available_tickets === 0}
                                                >
                                                    {raffle.available_tickets === 0 ? 'Agotado' : 'Ver Números'}
                                                </Button>
                                            </CardContent>
                                        </Card>
                                    ))}
                                </div>

                                {/* Pagination */}
                                {raffles.last_page > 1 && (
                                    <div className="mt-12 flex justify-center">
                                        <div className="bg-slate-800/50 backdrop-blur-sm rounded-lg border border-slate-700 p-4">
                                            <div className="flex items-center space-x-2 text-white text-sm">
                                                <span>Página {raffles.current_page} de {raffles.last_page}</span>
                                                <span className="text-gray-400">•</span>
                                                <span>{raffles.total} sorteos en total</span>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </>
                        ) : (
                            <div className="text-center py-16">
                                <Ticket className="h-16 w-16 mx-auto text-gray-400 mb-4" />
                                <h3 className="text-xl font-semibold text-white mb-2">No hay sorteos disponibles</h3>
                                <p className="text-gray-400 mb-6">Actualmente no hay sorteos activos</p>
                                <Link 
                                    href="/"
                                    className="inline-flex items-center bg-gradient-to-r from-emerald-500 to-amber-500 hover:from-emerald-600 hover:to-amber-600 text-white font-semibold px-6 py-3 rounded-xl shadow-lg hover:shadow-emerald-500/25 transition-all duration-300"
                                >
                                    <ArrowLeft className="h-4 w-4 mr-2" />
                                    Volver al Inicio
                                </Link>
                            </div>
                        )}
                    </div>
                </main>

                {/* Footer */}
                <footer className="relative border-t border-slate-800 bg-slate-900/50 backdrop-blur-sm py-8">
                    <div className="container mx-auto px-4 text-center">
                        <p className="text-white/60 text-sm">
                            © 2024 Sorteos. Todos los derechos reservados.
                        </p>
                    </div>
                </footer>
            </div>
        </>
    );
}
