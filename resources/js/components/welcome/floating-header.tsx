import { Link } from '@inertiajs/react';
import { Trophy, LogIn, Search, Globe, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useState, useEffect, useRef } from 'react';

interface Country {
    code_iso2: string;
    name: string;
    phone_code: string;
}

interface FloatingHeaderProps {
    onSearchClick: () => void;
    isAuthenticated?: boolean;
    countries?: Country[];
    selectedCountry?: string;
    onCountryChange?: (countryCode: string) => void;
}

export default function FloatingHeader({ 
    onSearchClick, 
    isAuthenticated = false,
    countries = [],
    selectedCountry = 'CO',
    onCountryChange
}: FloatingHeaderProps) {
    const [isCountryOpen, setIsCountryOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);
    
    
    // Buscar el país actual con validación robusta
    const getCurrentCountry = () => {
        if (!countries || countries.length === 0) return null;
        if (!selectedCountry) return countries[0] || null;
        return countries.find(c => c && c.code_iso2 === selectedCountry) || countries[0] || null;
    };
    
    const currentCountry = getCurrentCountry();
    
    
    const handleCountryChange = (countryCode: string) => {
        // Validar que el countryCode no sea undefined o null
        if (countryCode && countryCode !== 'undefined' && onCountryChange) {
            onCountryChange(countryCode);
        }
    };
    
    // Cerrar dropdown cuando se hace click fuera
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsCountryOpen(false);
            }
        };

        if (isCountryOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isCountryOpen]);
    return (
        <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-gradient-to-r from-emerald-500/20 to-amber-500/20 border-b border-white/10">
            <div className="container mx-auto px-4 py-4">
                <div className="flex items-center justify-between">
                    {/* Logo/Brand */}
                    <div className="flex items-center space-x-2">
                        <div className="bg-gradient-to-br from-emerald-400 to-amber-400 p-2 rounded-xl shadow-lg">
                            <Trophy className="h-6 w-6 text-white" />
                        </div>
                        <h1 className="text-2xl font-bold bg-gradient-to-r from-emerald-400 to-amber-400 bg-clip-text text-transparent">
                            GanaYa
                        </h1>
                    </div>

                    {/* Navigation */}
                    <nav className="hidden md:flex items-center space-x-6">
                        <Link 
                            href="/"
                            className="text-white/90 hover:text-white transition-colors font-medium"
                        >
                            Inicio
                        </Link>
                        
                        <Link 
                            href="/sorteos"
                            className="text-white/90 hover:text-white transition-colors font-medium"
                        >
                            Todos los Sorteos
                        </Link>
                        
                        <button
                            onClick={onSearchClick}
                            className="text-white/90 hover:text-white transition-colors font-medium flex items-center space-x-1"
                        >
                            <Search className="h-4 w-4" />
                            <span>Buscar Número</span>
                        </button>
                        
                        {/* Country Selector */}
                        {countries.length > 0 && (
                            <div className="relative" ref={dropdownRef}>
                                <div 
                                    onClick={() => setIsCountryOpen(!isCountryOpen)}
                                    className="flex items-center bg-white/10 border border-white/20 text-white rounded px-3 py-2 min-w-[140px] hover:bg-white/20 transition-colors cursor-pointer"
                                >
                                    <Globe className="h-4 w-4 mr-2 text-white/80" />
                                    <span className="flex-1 text-sm">{currentCountry?.name || 'País'}</span>
                                    <svg className={`w-4 h-4 ml-2 text-white transition-transform ${isCountryOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                    </svg>
                                </div>
                                
                                {isCountryOpen && (
                                    <div className="absolute top-full left-0 right-0 mt-1 bg-slate-800 border border-slate-700 rounded-md shadow-lg max-h-60 overflow-y-auto z-50">
                                        {countries.map((country, index) => (
                                            <div
                                                key={`${country.code_iso2}-${index}`}
                                                onClick={() => {
                                                    handleCountryChange(country.code_iso2);
                                                    setIsCountryOpen(false);
                                                }}
                                                className="px-3 py-2 text-white hover:bg-slate-700 cursor-pointer transition-colors"
                                            >
                                                <div className="font-medium">{country.name}</div>
                                                <div className="text-gray-400 text-xs">{country.phone_code}</div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}
                    </nav>

                    {/* Actions */}
                    <div className="flex items-center space-x-3">
                        {!isAuthenticated ? (
                            <Button
                                variant="ghost"
                                size="sm"
                                asChild
                                className="text-white/90 hover:text-white hover:bg-white/10 border border-white/20 backdrop-blur-sm"
                            >
                                <Link href="/login">
                                    <LogIn className="h-4 w-4 mr-2" />
                                    Iniciar Sesión
                                </Link>
                            </Button>
                        ) : (
                            <Button
                                variant="ghost"
                                size="sm"
                                asChild
                                className="text-white/90 hover:text-white hover:bg-white/10 border border-white/20 backdrop-blur-sm"
                            >
                                <Link href="/dashboard">
                                    <Trophy className="h-4 w-4 mr-2" />
                                    Mi Panel
                                </Link>
                            </Button>
                        )}
                        
                        {/* Mobile menu button */}
                        <button className="md:hidden text-white/90 hover:text-white">
                            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
}
