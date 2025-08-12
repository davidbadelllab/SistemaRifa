import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Mail, Phone, MapPin, Lock, User, Check } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface AuthModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (data: AuthData) => void;
    countries: Array<{
        code: string;
        name: string;
        phone_code: string;
        flag: string;
    }>;
    selectedRaffleTitle?: string;
}

interface AuthData {
    contactType: 'email' | 'phone';
    email?: string;
    phone?: string;
    country_code?: string;
    name: string;
}

export default function AuthModal({ isOpen, onClose, onSubmit, countries, selectedRaffleTitle }: AuthModalProps) {
    const [contactType, setContactType] = useState<'email' | 'phone'>('email');
    const [formData, setFormData] = useState<AuthData>({
        contactType: 'email',
        name: '',
        email: '',
        phone: '',
        country_code: 'US'
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            await onSubmit({
                ...formData,
                contactType
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    const resetForm = () => {
        setFormData({
            contactType: 'email',
            name: '',
            email: '',
            phone: '',
            country_code: 'US'
        });
        setContactType('email');
    };

    const handleClose = () => {
        resetForm();
        onClose();
    };

    return (
        <Dialog open={isOpen} onOpenChange={handleClose}>
            <DialogContent className="sm:max-w-md bg-gradient-to-br from-slate-900 to-slate-800 border-emerald-500/20 text-white">
                <DialogHeader className="text-center space-y-4">
                    <div className="mx-auto bg-gradient-to-br from-emerald-400 to-amber-400 p-3 rounded-xl shadow-lg w-fit">
                        <Lock className="h-6 w-6 text-white" />
                    </div>
                    <DialogTitle className="text-xl font-bold bg-gradient-to-r from-emerald-400 to-amber-400 bg-clip-text text-transparent">
                        Completa tus datos
                    </DialogTitle>
                    {selectedRaffleTitle && (
                        <Badge className="mx-auto bg-emerald-500/20 text-emerald-400 border-emerald-500/30">
                            {selectedRaffleTitle}
                        </Badge>
                    )}
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Contact Type Selection */}
                    <div className="flex rounded-lg bg-slate-800/50 p-1 border border-slate-700">
                        <button
                            type="button"
                            onClick={() => setContactType('email')}
                            className={`flex-1 flex items-center justify-center space-x-2 py-3 px-4 rounded-md font-medium transition-all duration-200 ${
                                contactType === 'email'
                                    ? 'bg-emerald-500 text-white shadow-lg'
                                    : 'text-gray-400 hover:text-white hover:bg-slate-700/50'
                            }`}
                        >
                            <Mail className="h-4 w-4" />
                            <span>Email</span>
                            {contactType === 'email' && <Check className="h-4 w-4" />}
                        </button>
                        <button
                            type="button"
                            onClick={() => setContactType('phone')}
                            className={`flex-1 flex items-center justify-center space-x-2 py-3 px-4 rounded-md font-medium transition-all duration-200 ${
                                contactType === 'phone'
                                    ? 'bg-emerald-500 text-white shadow-lg'
                                    : 'text-gray-400 hover:text-white hover:bg-slate-700/50'
                            }`}
                        >
                            <Phone className="h-4 w-4" />
                            <span>Teléfono</span>
                            {contactType === 'phone' && <Check className="h-4 w-4" />}
                        </button>
                    </div>

                    {/* Name Field */}
                    <div className="space-y-2">
                        <Label htmlFor="name" className="flex items-center text-gray-300">
                            <User className="h-4 w-4 mr-2" />
                            Nombre completo
                        </Label>
                        <Input
                            id="name"
                            type="text"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className="bg-slate-800/50 border-slate-600 text-white placeholder:text-gray-400 focus:border-emerald-500 focus:ring-emerald-500/20"
                            placeholder="Tu nombre completo"
                            required
                        />
                    </div>

                    {/* Contact Field */}
                    {contactType === 'email' ? (
                        <div className="space-y-2">
                            <Label htmlFor="email" className="flex items-center text-gray-300">
                                <Mail className="h-4 w-4 mr-2" />
                                Correo electrónico
                            </Label>
                            <Input
                                id="email"
                                type="email"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                className="bg-slate-800/50 border-slate-600 text-white placeholder:text-gray-400 focus:border-emerald-500 focus:ring-emerald-500/20"
                                placeholder="tu@email.com"
                                required
                            />
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {/* Country Selection */}
                            <div className="space-y-2">
                                <Label className="flex items-center text-gray-300">
                                    <MapPin className="h-4 w-4 mr-2" />
                                    País
                                </Label>
                                <Select
                                    value={formData.country_code}
                                    onValueChange={(value) => setFormData({ ...formData, country_code: value })}
                                >
                                    <SelectTrigger className="bg-slate-800/50 border-slate-600 text-white focus:border-emerald-500 focus:ring-emerald-500/20">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent className="bg-slate-800 border-slate-600">
                                        {countries.map((country) => (
                                            <SelectItem
                                                key={country.code}
                                                value={country.code}
                                                className="text-white hover:bg-slate-700 focus:bg-slate-700"
                                            >
                                                <div className="flex items-center space-x-2">
                                                    <span>{country.flag}</span>
                                                    <span>{country.name}</span>
                                                    <span className="text-gray-400">({country.phone_code})</span>
                                                </div>
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            {/* Phone Field */}
                            <div className="space-y-2">
                                <Label htmlFor="phone" className="flex items-center text-gray-300">
                                    <Phone className="h-4 w-4 mr-2" />
                                    Número de teléfono
                                </Label>
                                <div className="flex">
                                    <div className="flex items-center px-3 bg-slate-800/50 border border-r-0 border-slate-600 rounded-l-md text-gray-400 text-sm">
                                        {countries.find(c => c.code === formData.country_code)?.phone_code || '+1'}
                                    </div>
                                    <Input
                                        id="phone"
                                        type="tel"
                                        value={formData.phone}
                                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                        className="bg-slate-800/50 border-slate-600 text-white placeholder:text-gray-400 focus:border-emerald-500 focus:ring-emerald-500/20 rounded-l-none"
                                        placeholder="1234567890"
                                        required
                                    />
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Action Buttons */}
                    <div className="flex space-x-3 pt-4">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={handleClose}
                            className="flex-1 border-slate-600 text-gray-300 hover:bg-slate-700 hover:text-white"
                            disabled={isSubmitting}
                        >
                            Cancelar
                        </Button>
                        <Button
                            type="submit"
                            className="flex-1 bg-gradient-to-r from-emerald-500 to-amber-500 hover:from-emerald-600 hover:to-amber-600 text-white font-semibold shadow-lg hover:shadow-emerald-500/25 transition-all duration-300"
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? (
                                <div className="flex items-center space-x-2">
                                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                    <span>Procesando...</span>
                                </div>
                            ) : (
                                'Continuar'
                            )}
                        </Button>
                    </div>
                </form>

                {/* Trust indicators */}
                <div className="flex items-center justify-center space-x-4 pt-4 text-xs text-gray-400 border-t border-slate-700">
                    <div className="flex items-center space-x-1">
                        <Lock className="h-3 w-3" />
                        <span>Datos seguros</span>
                    </div>
                    <div className="h-3 w-px bg-slate-600" />
                    <div className="flex items-center space-x-1">
                        <Check className="h-3 w-3" />
                        <span>Proceso rápido</span>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}
