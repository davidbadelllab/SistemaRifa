import { useState, useEffect } from 'react';
import { type SharedData } from '@/types';
import { Head, usePage, router } from '@inertiajs/react';

// Import all components
import FloatingHeader from '@/components/welcome/floating-header';
import FeaturedBanner from '@/components/welcome/featured-banner';
import AvailableNumbersCard from '@/components/welcome/available-numbers-card';
import AuthModal from '@/components/welcome/auth-modal';
import SearchModal from '@/components/welcome/search-modal';
import NumberSelector from '@/components/welcome/number-selector';

interface WelcomeProps {
    raffles: Array<{
        id: number;
        title: string;
        description: string;
        slug: string;
        total_tickets: number;
        available_tickets: number;
        ticket_price: number;
        currency_code: string;
        draw_date: string;
        featured_image?: string;
        is_featured: boolean;
        prizes: Array<{
            id: number;
            name: string;
            description: string;
            value: number;
        }>;
    }>;
    countries: Array<{
        code: string;
        name: string;
        phone_code: string;
        flag: string;
    }>;
}

export default function Welcome() {
    const { auth, raffles = [], countries = [] } = usePage<SharedData & WelcomeProps>().props;
    
    // Modal states
    const [showAuthModal, setShowAuthModal] = useState(false);
    const [showSearchModal, setShowSearchModal] = useState(false);
    const [showNumberSelector, setShowNumberSelector] = useState(false);
    const [selectedRaffle, setSelectedRaffle] = useState<typeof raffles[0] | null>(null);
    
    // Mock countries if not provided
    const mockCountries = countries.length > 0 ? countries : [
        { code: 'US', name: 'Estados Unidos', phone_code: '+1', flag: '🇺🇸' },
        { code: 'MX', name: 'México', phone_code: '+52', flag: '🇲🇽' },
        { code: 'CO', name: 'Colombia', phone_code: '+57', flag: '🇨🇴' },
        { code: 'AR', name: 'Argentina', phone_code: '+54', flag: '🇦🇷' },
        { code: 'ES', name: 'España', phone_code: '+34', flag: '🇪🇸' }
    ];
    
    // Mock raffles if not provided
    const mockRaffles = raffles.length > 0 ? raffles : [
        {
            id: 1,
            title: 'Gran Sorteo Navideño 2024',
            description: 'Participa en el sorteo más grande del año con increíbles premios incluyendo un auto último modelo, viajes y efectivo.',
            slug: 'gran-sorteo-navideno-2024',
            total_tickets: 10000,
            available_tickets: 7500,
            ticket_price: 25.00,
            currency_code: 'USD',
            draw_date: '2024-12-25T20:00:00Z',
            is_featured: true,
            prizes: [
                { id: 1, name: 'Auto Honda Civic 2024', description: 'Vehículo nuevo', value: 25000 },
                { id: 2, name: 'Viaje a Europa', description: 'Para 2 personas', value: 5000 },
                { id: 3, name: '$10,000 en efectivo', description: 'Premio en efectivo', value: 10000 }
            ]
        },
        {
            id: 2,
            title: 'Sorteo Casa de Ensueño',
            description: 'Gana una hermosa casa completamente amueblada en la mejor zona de la ciudad.',
            slug: 'sorteo-casa-ensueno',
            total_tickets: 5000,
            available_tickets: 3200,
            ticket_price: 50.00,
            currency_code: 'USD',
            draw_date: '2024-11-30T19:00:00Z',
            is_featured: false,
            prizes: [
                { id: 4, name: 'Casa de 3 habitaciones', description: 'Completamente amueblada', value: 150000 },
                { id: 5, name: '$5,000 en efectivo', description: 'Premio consolación', value: 5000 }
            ]
        },
        {
            id: 3,
            title: 'Motocicletas del Año',
            description: 'Sorteo especial de motocicletas deportivas y de aventura para los amantes de las dos ruedas.',
            slug: 'motocicletas-del-ano',
            total_tickets: 2000,
            available_tickets: 1850,
            ticket_price: 15.00,
            currency_code: 'USD',
            draw_date: '2024-12-15T18:00:00Z',
            is_featured: false,
            prizes: [
                { id: 6, name: 'Yamaha R6 2024', description: 'Motocicleta deportiva', value: 12000 },
                { id: 7, name: 'Honda CB650R', description: 'Naked premium', value: 9000 }
            ]
        }
    ];
    
    const displayRaffles = mockRaffles;
    const displayFeaturedRaffle = displayRaffles.find(r => r.is_featured) || displayRaffles[0];
    const displayRegularRaffles = displayRaffles.filter(r => !r.is_featured);
    
    // Event handlers
    const handleLoginClick = () => {
        if (auth.user) {
            router.visit('/dashboard');
        } else {
            setShowAuthModal(true);
        }
    };
    
    const handleSearchClick = () => {
        setShowSearchModal(true);
    };
    
    const handleParticipate = (raffleId: number) => {
        const raffle = displayRaffles.find(r => r.id === raffleId);
        if (raffle) {
            setSelectedRaffle(raffle);
            if (auth.user) {
                setShowNumberSelector(true);
            } else {
                setShowAuthModal(true);
            }
        }
    };
    
    const handleAuthSubmit = (data: any) => {
        console.log('Auth data:', data);
        // Here you would normally submit to your auth endpoint
        setShowAuthModal(false);
        if (selectedRaffle) {
            setShowNumberSelector(true);
        }
    };
    
    const handleSearch = (query: string, type: string) => {
        console.log('Search:', { query, type });
        // Handle search logic here
    };
    
    const handleNumberSelect = (number: string) => {
        console.log('Selected number:', number);
        // Handle number selection logic here
        setShowNumberSelector(false);
        setSelectedRaffle(null);
    };
    
    return (
        <>
            <Head title="Sorteos - Gana Increíbles Premios">
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600" rel="stylesheet" />
            </Head>
            
            {/* Background with animated elements */}
            <div className="min-h-screen bg-slate-900 relative overflow-hidden">
                {/* Animated background */}
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(34,197,94,0.1),transparent)] opacity-70"></div>
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(245,158,11,0.1),transparent)] opacity-70"></div>
                
                {/* Floating particles */}
                <div className="absolute inset-0 overflow-hidden">
                    <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-emerald-400 rounded-full opacity-30 animate-pulse"></div>
                    <div className="absolute top-3/4 right-1/4 w-1 h-1 bg-amber-400 rounded-full opacity-40 animate-bounce"></div>
                    <div className="absolute top-1/2 left-3/4 w-3 h-3 bg-emerald-300 rounded-full opacity-20 animate-ping"></div>
                </div>
                
                {/* Floating Header */}
                <FloatingHeader 
                    onLoginClick={handleLoginClick}
                    onSearchClick={handleSearchClick}
                />
                
                {/* Main Content */}
                <main className="relative pt-20 pb-12">
                    <div className="container mx-auto px-4 space-y-12">
                        {/* Hero Section */}
                        <section className="text-center py-12">
                            <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-emerald-400 via-teal-400 to-amber-400 bg-clip-text text-transparent mb-6">
                                ¡Gana Increíbles Premios!
                            </h1>
                            <p className="text-xl text-white/80 max-w-3xl mx-auto mb-8">
                                Participa en nuestros sorteos y ten la oportunidad de ganar autos, casas, 
                                efectivo y mucho más. ¡Tu sueño puede hacerse realidad hoy!
                            </p>
                        </section>
                        
                        {/* Featured Raffle Banner */}
                        {displayFeaturedRaffle && (
                            <section>
                                <FeaturedBanner 
                                    raffle={displayFeaturedRaffle}
                                    onParticipate={handleParticipate}
                                />
                            </section>
                        )}
                        
                        {/* Other Raffles */}
                        {displayRegularRaffles.length > 0 && (
                            <section className="space-y-8">
                                <div className="text-center">
                                    <h2 className="text-3xl font-bold text-white mb-4">
                                        Otros Sorteos Disponibles
                                    </h2>
                                    <p className="text-white/60">
                                        Explora más oportunidades de ganar
                                    </p>
                                </div>
                                
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {displayRegularRaffles.map((raffle) => (
                                        <AvailableNumbersCard
                                            key={raffle.id}
                                            raffle={raffle}
                                            onSelectNumber={handleParticipate}
                                        />
                                    ))}
                                </div>
                            </section>
                        )}
                        
                        {/* Call to Action Section */}
                        <section className="text-center py-16">
                            <div className="bg-gradient-to-br from-slate-800/70 to-slate-900/70 backdrop-blur-xl rounded-2xl border border-emerald-500/20 p-8 max-w-4xl mx-auto">
                                <h3 className="text-2xl font-bold text-white mb-4">
                                    ¿No encuentras tu número?
                                </h3>
                                <p className="text-white/80 mb-6">
                                    Busca tu participación por número de ticket, teléfono o email
                                </p>
                                <button
                                    onClick={handleSearchClick}
                                    className="bg-gradient-to-r from-emerald-500 to-amber-500 hover:from-emerald-600 hover:to-amber-600 text-white font-semibold px-8 py-3 rounded-xl shadow-lg hover:shadow-emerald-500/25 transition-all duration-300 transform hover:-translate-y-1"
                                >
                                    Buscar mi Participación
                                </button>
                            </div>
                        </section>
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
            
            {/* Modals */}
            <AuthModal
                isOpen={showAuthModal}
                onClose={() => setShowAuthModal(false)}
                onSubmit={handleAuthSubmit}
                countries={mockCountries}
                selectedRaffleTitle={selectedRaffle?.title}
            />
            
            <SearchModal
                isOpen={showSearchModal}
                onClose={() => setShowSearchModal(false)}
                onSearch={handleSearch}
            />
            
            <NumberSelector
                isOpen={showNumberSelector}
                onClose={() => setShowNumberSelector(false)}
                onSelect={handleNumberSelect}
                raffleId={selectedRaffle?.id || 0}
                raffleName={selectedRaffle?.title || ''}
            />
        </>
    );
}
