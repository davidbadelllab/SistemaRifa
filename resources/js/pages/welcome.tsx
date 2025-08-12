import { useState, useEffect } from 'react';
import { type SharedData } from '@/types';
import { Head, usePage, router, Link } from '@inertiajs/react';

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
    countries: Array<{
        code_iso2: string;
        name: string;
        phone_code: string;
    }>;
}

export default function Welcome() {
    const { auth, raffles = [], countries = [] } = usePage<SharedData & WelcomeProps>().props;
    
    // Modal states
    const [showAuthModal, setShowAuthModal] = useState(false);
    const [showSearchModal, setShowSearchModal] = useState(false);
    const [showNumberSelector, setShowNumberSelector] = useState(false);
    const [selectedRaffle, setSelectedRaffle] = useState<typeof raffles[0] | null>(null);
    const [selectedCountry, setSelectedCountry] = useState<string>('CO'); // Inicial temporal
    
    // Países de respaldo si no hay datos
    const displayCountries = countries.length > 0 ? countries : [
        { code_iso2: 'US', name: 'Estados Unidos', phone_code: '+1' },
        { code_iso2: 'MX', name: 'México', phone_code: '+52' },
        { code_iso2: 'CO', name: 'Colombia', phone_code: '+57' },
        { code_iso2: 'AR', name: 'Argentina', phone_code: '+54' },
        { code_iso2: 'ES', name: 'España', phone_code: '+34' }
    ];
    
    // Sincronizar país seleccionado con países disponibles
    useEffect(() => {
        if (displayCountries.length > 0) {
            // Si no existe el país CO en la lista o selectedCountry está en su valor inicial
            const countryExists = displayCountries.some(c => c.code_iso2 === selectedCountry);
            if (!countryExists) {
                // Usar el primer país disponible
                setSelectedCountry(displayCountries[0].code_iso2);
            }
        }
    }, [displayCountries, selectedCountry]);
    
    // Usar datos reales de la base de datos
    const displayRaffles = raffles;
    const displayFeaturedRaffle = displayRaffles.find(r => r.is_featured) || displayRaffles[0];
    const displayRegularRaffles = displayRaffles.filter(r => !r.is_featured);
    
    // Event handlers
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
    
    const handleCountryChange = (countryCode: string) => {
        setSelectedCountry(countryCode);
        console.log('Country changed to:', countryCode);
        // Aquí podrías implementar lógica para filtrar sorteos por país o cambiar configuración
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
                    onSearchClick={handleSearchClick}
                    isAuthenticated={!!auth.user}
                    countries={displayCountries}
                    selectedCountry={selectedCountry}
                    onCountryChange={handleCountryChange}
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
                                    <p className="text-white/60 mb-6">
                                        Explora más oportunidades de ganar
                                    </p>
                                    <Link 
                                        href="/sorteos"
                                        className="inline-flex items-center bg-gradient-to-r from-emerald-500 to-amber-500 hover:from-emerald-600 hover:to-amber-600 text-white font-semibold px-6 py-3 rounded-xl shadow-lg hover:shadow-emerald-500/25 transition-all duration-300 transform hover:-translate-y-1 mb-8"
                                    >
                                        Ver Todos los Sorteos
                                    </Link>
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
                countries={displayCountries}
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
