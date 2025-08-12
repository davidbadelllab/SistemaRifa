import { Head } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart3, Download, Filter, TrendingUp, Users, DollarSign } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
    },
    {
        title: 'Reportes',
        href: '/admin/reports',
    },
];

interface ReportsStats {
    monthly_sales: number;
    active_users: number;
    conversion_rate: number;
    active_raffles: number;
    total_tickets_sold: number;
    total_revenue: number;
    raffles_list: any[];
}

interface ReportsProps {
    stats: ReportsStats;
}

export default function ReportsIndex({ stats }: ReportsProps) {
    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('es-CO', {
            style: 'currency',
            currency: 'COP',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0,
        }).format(amount);
    };
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Reportes - Gestión" />
            
            <div className="space-y-6">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">Reportes</h1>
                        <p className="text-muted-foreground">
                            Visualiza estadísticas y métricas del sistema
                        </p>
                    </div>
                    <Button>
                        <Download className="h-4 w-4 mr-2" />
                        Exportar
                    </Button>
                </div>
                
                {/* Quick Stats */}
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                Ventas del Mes
                            </CardTitle>
                            <DollarSign className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{formatCurrency(stats.monthly_sales)}</div>
                            <p className="text-xs text-muted-foreground">
                                Ventas del mes actual
                            </p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                Usuarios Activos
                            </CardTitle>
                            <Users className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stats.active_users.toLocaleString()}</div>
                            <p className="text-xs text-muted-foreground">
                                Activos en los últimos 30 días
                            </p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                Conversión
                            </CardTitle>
                            <TrendingUp className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stats.conversion_rate}%</div>
                            <p className="text-xs text-muted-foreground">
                                Tasa de conversión de tickets
                            </p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                Sorteos Activos
                            </CardTitle>
                            <BarChart3 className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stats.active_raffles}</div>
                            <p className="text-xs text-muted-foreground">
                                Sorteos en estado activo
                            </p>
                        </CardContent>
                    </Card>
                </div>
                
                {/* Filters */}
                <div className="flex items-center space-x-4">
                    <Select defaultValue="30d">
                        <SelectTrigger className="w-[180px]">
                            <SelectValue placeholder="Período" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="7d">Últimos 7 días</SelectItem>
                            <SelectItem value="30d">Últimos 30 días</SelectItem>
                            <SelectItem value="90d">Últimos 3 meses</SelectItem>
                            <SelectItem value="1y">Último año</SelectItem>
                        </SelectContent>
                    </Select>
                    
                    <Select defaultValue="all">
                        <SelectTrigger className="w-[180px]">
                            <SelectValue placeholder="Sorteo" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">Todos los sorteos</SelectItem>
                            {stats.raffles_list.map((raffle: any) => (
                                <SelectItem key={raffle.id} value={raffle.slug}>
                                    {raffle.title}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                    
                    <Button variant="outline">
                        <Filter className="h-4 w-4 mr-2" />
                        Más filtros
                    </Button>
                </div>
                
                {/* Reports Grid */}
                <div className="grid gap-6 md:grid-cols-2">
                    {/* Sales Report */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center">
                                <DollarSign className="h-5 w-5 mr-2" />
                                Reporte de Ventas
                            </CardTitle>
                            <CardDescription>
                                Análisis detallado de ingresos y ventas
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="text-center py-12">
                            <BarChart3 className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                            <p className="text-muted-foreground">
                                Gráfico de ventas por período
                            </p>
                        </CardContent>
                    </Card>
                    
                    {/* User Activity */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center">
                                <Users className="h-5 w-5 mr-2" />
                                Actividad de Usuarios
                            </CardTitle>
                            <CardDescription>
                                Métricas de participación y engagement
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="text-center py-12">
                            <TrendingUp className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                            <p className="text-muted-foreground">
                                Gráfico de actividad de usuarios
                            </p>
                        </CardContent>
                    </Card>
                    
                    {/* Raffle Performance */}
                    <Card className="md:col-span-2">
                        <CardHeader>
                            <CardTitle className="flex items-center">
                                <BarChart3 className="h-5 w-5 mr-2" />
                                Rendimiento de Sorteos
                            </CardTitle>
                            <CardDescription>
                                Comparativa de performance entre sorteos
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="text-center py-12">
                            <BarChart3 className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
                            <h3 className="text-lg font-medium mb-2">Análisis detallado</h3>
                            <p className="text-muted-foreground mb-4">
                                Visualiza el rendimiento de cada sorteo y compara métricas clave
                            </p>
                            <Button>
                                Ver reporte completo
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AppLayout>
    );
}
