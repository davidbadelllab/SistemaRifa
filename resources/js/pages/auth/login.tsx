import { Head, useForm, Link } from '@inertiajs/react';
import { LoaderCircle, Trophy, Mail, Lock, Eye, EyeOff, ArrowLeft, Sparkles } from 'lucide-react';
import { FormEventHandler, useState } from 'react';

import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

type LoginForm = {
    email: string;
    password: string;
    remember: boolean;
};

interface LoginProps {
    status?: string;
    canResetPassword: boolean;
}

export default function Login({ status, canResetPassword }: LoginProps) {
    const { data, setData, post, processing, errors, reset } = useForm<Required<LoginForm>>({
        email: '',
        password: '',
        remember: false,
    });
    
    const [showPassword, setShowPassword] = useState(false);

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('login'), {
            onFinish: () => reset('password'),
        });
    };

    return (
        <>
            <Head title="Iniciar Sesión - Sorteos" >
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600" rel="stylesheet" />
            </Head>
            
            <div className="min-h-screen bg-slate-900 relative overflow-hidden flex items-center justify-center">
                {/* Animated background - same as welcome */}
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(34,197,94,0.1),transparent)] opacity-70"></div>
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(245,158,11,0.1),transparent)] opacity-70"></div>
                
                {/* Floating particles */}
                <div className="absolute inset-0 overflow-hidden">
                    <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-emerald-400 rounded-full opacity-30 animate-pulse"></div>
                    <div className="absolute top-3/4 right-1/4 w-1 h-1 bg-amber-400 rounded-full opacity-40 animate-bounce"></div>
                    <div className="absolute top-1/2 left-3/4 w-3 h-3 bg-emerald-300 rounded-full opacity-20 animate-ping"></div>
                    <div className="absolute top-1/3 right-1/3 w-2 h-2 bg-amber-300 rounded-full opacity-25 animate-pulse"></div>
                    <div className="absolute bottom-1/4 left-1/3 w-1.5 h-1.5 bg-emerald-500 rounded-full opacity-30 animate-bounce"></div>
                </div>

                {/* Back to home button */}
                <Link 
                    href="/" 
                    className="absolute top-6 left-6 flex items-center space-x-2 text-white/80 hover:text-white transition-colors group"
                >
                    <ArrowLeft className="h-5 w-5 group-hover:-translate-x-1 transition-transform" />
                    <span className="text-sm font-medium">Volver al inicio</span>
                </Link>

                {/* Main login form */}
                <div className="relative z-10 w-full max-w-md mx-auto p-6">
                    <div className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-xl rounded-2xl border border-emerald-500/20 p-8 shadow-2xl">
                        {/* Header */}
                        <div className="text-center mb-8">
                            <div className="flex items-center justify-center mb-6">
                                <div className="bg-gradient-to-br from-emerald-400 to-amber-400 p-3 rounded-xl shadow-lg">
                                    <Trophy className="h-8 w-8 text-white" />
                                </div>
                            </div>
                            <h1 className="text-3xl font-bold bg-gradient-to-r from-emerald-400 to-amber-400 bg-clip-text text-transparent mb-2">
                                ¡Bienvenido de vuelta!
                            </h1>
                            <p className="text-white/60 text-sm">
                                Inicia sesión para acceder a tus sorteos y participaciones
                            </p>
                        </div>

                        {/* Status message */}
                        {status && (
                            <div className="mb-6 p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-lg">
                                <div className="flex items-center space-x-2">
                                    <Sparkles className="h-4 w-4 text-emerald-400" />
                                    <span className="text-sm text-emerald-400 font-medium">{status}</span>
                                </div>
                            </div>
                        )}

                        {/* Login form */}
                        <form onSubmit={submit} className="space-y-6">
                            {/* Email field */}
                            <div className="space-y-2">
                                <Label htmlFor="email" className="text-white font-medium flex items-center space-x-2">
                                    <Mail className="h-4 w-4 text-emerald-400" />
                                    <span>Correo electrónico</span>
                                </Label>
                                <div className="relative">
                                    <Input
                                        id="email"
                                        type="email"
                                        required
                                        autoFocus
                                        tabIndex={1}
                                        autoComplete="email"
                                        value={data.email}
                                        onChange={(e) => setData('email', e.target.value)}
                                        placeholder="correo@ejemplo.com"
                                        className="bg-slate-700/50 border-slate-600/50 text-white placeholder:text-white/40 focus:border-emerald-400/50 focus:ring-emerald-400/20 pl-4 pr-4 py-3 rounded-xl"
                                    />
                                </div>
                                <InputError message={errors.email} />
                            </div>

                            {/* Password field */}
                            <div className="space-y-2">
                                <div className="flex items-center justify-between">
                                    <Label htmlFor="password" className="text-white font-medium flex items-center space-x-2">
                                        <Lock className="h-4 w-4 text-emerald-400" />
                                        <span>Contraseña</span>
                                    </Label>
                                    {canResetPassword && (
                                        <Link 
                                            href={route('password.request')} 
                                            className="text-sm text-emerald-400 hover:text-emerald-300 transition-colors"
                                            tabIndex={5}
                                        >
                                            ¿Olvidaste tu contraseña?
                                        </Link>
                                    )}
                                </div>
                                <div className="relative">
                                    <Input
                                        id="password"
                                        type={showPassword ? 'text' : 'password'}
                                        required
                                        tabIndex={2}
                                        autoComplete="current-password"
                                        value={data.password}
                                        onChange={(e) => setData('password', e.target.value)}
                                        placeholder="••••••••"
                                        className="bg-slate-700/50 border-slate-600/50 text-white placeholder:text-white/40 focus:border-emerald-400/50 focus:ring-emerald-400/20 pl-4 pr-12 py-3 rounded-xl"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-white/60 hover:text-white/80 transition-colors"
                                    >
                                        {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                                    </button>
                                </div>
                                <InputError message={errors.password} />
                            </div>

                            {/* Remember me */}
                            <div className="flex items-center space-x-3">
                                <Checkbox
                                    id="remember"
                                    name="remember"
                                    checked={data.remember}
                                    onCheckedChange={(checked) => setData('remember', checked as boolean)}
                                    tabIndex={3}
                                    className="border-slate-600 text-emerald-400 focus:ring-emerald-400/20"
                                />
                                <Label htmlFor="remember" className="text-white/80 text-sm cursor-pointer">
                                    Recordarme en este dispositivo
                                </Label>
                            </div>

                            {/* Submit button */}
                            <Button 
                                type="submit" 
                                className="w-full bg-gradient-to-r from-emerald-500 to-amber-500 hover:from-emerald-600 hover:to-amber-600 text-white font-semibold py-3 px-6 rounded-xl shadow-lg hover:shadow-emerald-500/25 transition-all duration-300 transform hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none" 
                                tabIndex={4} 
                                disabled={processing}
                            >
                                {processing ? (
                                    <div className="flex items-center justify-center space-x-2">
                                        <LoaderCircle className="h-5 w-5 animate-spin" />
                                        <span>Iniciando sesión...</span>
                                    </div>
                                ) : (
                                    <span>Iniciar Sesión</span>
                                )}
                            </Button>
                        </form>

                        {/* Register link */}
                        <div className="mt-8 pt-6 border-t border-slate-700/50 text-center">
                            <p className="text-white/60 text-sm">
                                ¿No tienes una cuenta?{' '}
                                <Link 
                                    href={route('register')} 
                                    className="text-emerald-400 hover:text-emerald-300 font-medium transition-colors"
                                    tabIndex={6}
                                >
                                    Regístrate aquí
                                </Link>
                            </p>
                        </div>
                    </div>
                    
                    {/* Footer text */}
                    <div className="text-center mt-6">
                        <p className="text-white/40 text-xs">
                            Al iniciar sesión, aceptas nuestros términos de servicio y política de privacidad.
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
}
