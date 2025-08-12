import { Head } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Settings, Save, Globe, Bell, Shield, Database, Mail, Palette } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
    },
    {
        title: 'Configuración',
        href: '/admin/settings',
    },
];

export default function SettingsIndex() {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Configuración - Gestión" />
            
            <div className="space-y-6">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">Configuración</h1>
                        <p className="text-muted-foreground">
                            Configura las opciones generales del sistema
                        </p>
                    </div>
                    <Button>
                        <Save className="h-4 w-4 mr-2" />
                        Guardar Cambios
                    </Button>
                </div>
                
                <div className="grid gap-6 lg:grid-cols-3">
                    {/* Settings Categories */}
                    <div className="lg:col-span-1">
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-sm font-medium">Categorías</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-2">
                                <Button variant="ghost" className="w-full justify-start">
                                    <Globe className="h-4 w-4 mr-2" />
                                    General
                                </Button>
                                <Button variant="ghost" className="w-full justify-start">
                                    <Bell className="h-4 w-4 mr-2" />
                                    Notificaciones
                                </Button>
                                <Button variant="ghost" className="w-full justify-start">
                                    <Shield className="h-4 w-4 mr-2" />
                                    Seguridad
                                </Button>
                                <Button variant="ghost" className="w-full justify-start">
                                    <Mail className="h-4 w-4 mr-2" />
                                    Email
                                </Button>
                                <Button variant="ghost" className="w-full justify-start">
                                    <Database className="h-4 w-4 mr-2" />
                                    Base de Datos
                                </Button>
                                <Button variant="ghost" className="w-full justify-start">
                                    <Palette className="h-4 w-4 mr-2" />
                                    Apariencia
                                </Button>
                            </CardContent>
                        </Card>
                    </div>
                    
                    {/* Settings Content */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* General Settings */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center">
                                    <Globe className="h-5 w-5 mr-2" />
                                    Configuración General
                                </CardTitle>
                                <CardDescription>
                                    Configuración básica del sistema
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="site-name">Nombre del sitio</Label>
                                    <Input id="site-name" placeholder="Mi Sitio de Sorteos" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="site-description">Descripción</Label>
                                    <Input id="site-description" placeholder="La mejor plataforma de sorteos" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="contact-email">Email de contacto</Label>
                                    <Input id="contact-email" type="email" placeholder="contacto@ejemplo.com" />
                                </div>
                            </CardContent>
                        </Card>
                        
                        {/* Notification Settings */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center">
                                    <Bell className="h-5 w-5 mr-2" />
                                    Notificaciones
                                </CardTitle>
                                <CardDescription>
                                    Gestiona las notificaciones del sistema
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div className="flex items-center justify-between">
                                    <div className="space-y-0.5">
                                        <Label className="text-base">Notificaciones por email</Label>
                                        <p className="text-sm text-muted-foreground">
                                            Enviar notificaciones importantes por correo
                                        </p>
                                    </div>
                                    <Switch />
                                </div>
                                <Separator />
                                <div className="flex items-center justify-between">
                                    <div className="space-y-0.5">
                                        <Label className="text-base">Notificaciones push</Label>
                                        <p className="text-sm text-muted-foreground">
                                            Mostrar notificaciones en el navegador
                                        </p>
                                    </div>
                                    <Switch />
                                </div>
                                <Separator />
                                <div className="flex items-center justify-between">
                                    <div className="space-y-0.5">
                                        <Label className="text-base">Notificar nuevos sorteos</Label>
                                        <p className="text-sm text-muted-foreground">
                                            Avisar a los usuarios sobre nuevos sorteos
                                        </p>
                                    </div>
                                    <Switch defaultChecked />
                                </div>
                            </CardContent>
                        </Card>
                        
                        {/* Security Settings */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center">
                                    <Shield className="h-5 w-5 mr-2" />
                                    Seguridad
                                </CardTitle>
                                <CardDescription>
                                    Configuración de seguridad del sistema
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div className="flex items-center justify-between">
                                    <div className="space-y-0.5">
                                        <Label className="text-base">Autenticación de dos factores</Label>
                                        <p className="text-sm text-muted-foreground">
                                            Requerir 2FA para administradores
                                        </p>
                                    </div>
                                    <Switch />
                                </div>
                                <Separator />
                                <div className="flex items-center justify-between">
                                    <div className="space-y-0.5">
                                        <Label className="text-base">Forzar HTTPS</Label>
                                        <p className="text-sm text-muted-foreground">
                                            Redirigir todo el tráfico a HTTPS
                                        </p>
                                    </div>
                                    <Switch defaultChecked />
                                </div>
                                <Separator />
                                <div className="space-y-2">
                                    <Label htmlFor="session-timeout">Tiempo de sesión (minutos)</Label>
                                    <Input id="session-timeout" type="number" placeholder="120" />
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
