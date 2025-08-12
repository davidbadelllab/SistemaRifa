import { Head } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Ticket, Plus, Search, Filter, Calendar, DollarSign } from 'lucide-react';
import { Input } from '@/components/ui/input';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
    },
    {
        title: 'Sorteos',
        href: '/admin/raffles',
    },
];

interface RaffleStats {
    active_raffles: number;
    total_revenue: number;
    tickets_sold: number;
    next_draw_days: number;
}

interface RafflesProps {
    raffles?: any;
    stats: RaffleStats;
}

export default function RafflesIndex({ raffles, stats }: RafflesProps) {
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
            <Head title="Sorteos - Gestión" />
            
            <div className="space-y-6">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">Sorteos</h1>
                        <p className="text-muted-foreground">
                            Gestiona todos los sorteos, rifas y sus configuraciones
                        </p>
                    </div>
                    <Button>
                        <Plus className="h-4 w-4 mr-2" />
                        Nuevo Sorteo
                    </Button>
                </div>
                
                {/* Stats Cards */}
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                Sorteos Activos
                            </CardTitle>
                            <Ticket className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stats.active_raffles}</div>
                            <p className="text-xs text-muted-foreground">
                                En estado activo
                            </p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                Ingresos Totales
                            </CardTitle>
                            <DollarSign className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{formatCurrency(stats.total_revenue)}</div>
                            <p className="text-xs text-muted-foreground">
                                Ingresos totales
                            </p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                Tickets Vendidos
                            </CardTitle>
                            <Ticket className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stats.tickets_sold.toLocaleString()}</div>
                            <p className="text-xs text-muted-foreground">
                                En todos los sorteos
                            </p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                Próximo Sorteo
                            </CardTitle>
                            <Calendar className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stats.next_draw_days > 0 ? `${stats.next_draw_days} días` : 'Hoy'}</div>
                            <p className="text-xs text-muted-foreground">
                                {stats.next_draw_days > 0 ? 'Próximo sorteo' : 'Sorteo programado'}
                            </p>
                        </CardContent>
                    </Card>
                </div>
                
                {/* Actions */}
                <div className="flex items-center space-x-2">
                    <div className="relative flex-1 max-w-sm">
                        <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input
                            placeholder="Buscar sorteos..."
                            className="pl-8"
                        />
                    </div>
                    <Button variant="outline">
                        <Filter className="h-4 w-4 mr-2" />
                        Filtros
                    </Button>
                </div>
                
                {/* Content */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center">
                            <Ticket className="h-5 w-5 mr-2" />
                            Lista de Sorteos
                        </CardTitle>
                        <CardDescription>
                            Administra todos los sorteos, sus configuraciones y estados
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        {raffles && raffles.data && raffles.data.length > 0 ? (
                            <div className="space-y-4">
                                {raffles.data.map((raffle: any) => (
                                    <div key={raffle.id} className="flex items-center justify-between p-4 border rounded-lg">
                                        <div className="flex-1">
                                            <h4 className="font-medium">{raffle.title}</h4>
                                            <p className="text-sm text-muted-foreground">
                                                Precio: {raffle.currency?.symbol || '$'}{raffle.ticket_price} | 
                                                Tickets: {raffle.total_tickets_count || raffle.total_tickets} | 
                                                Vendidos: {raffle.sold_tickets_count || 0} | 
                                                Estado: <span className={`capitalize ${
                                                    raffle.status === 'active' ? 'text-green-600' : 
                                                    raffle.status === 'draft' ? 'text-yellow-600' : 
                                                    'text-gray-600'
                                                }`}>{raffle.status}</span>
                                            </p>
                                            <p className="text-xs text-muted-foreground">
                                                Sorteo: {new Date(raffle.draw_date).toLocaleDateString('es-CO')} a las {raffle.draw_time}
                                            </p>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <Button variant="outline" size="sm">
                                                Ver
                                            </Button>
                                            <Button variant="outline" size="sm">
                                                Editar
                                            </Button>
                                        </div>
                                    </div>
                                ))}
                                
                                {raffles.links && (
                                    <div className="flex justify-center mt-6">
                                        <div className="text-sm text-muted-foreground">
                                            Página {raffles.current_page} de {raffles.last_page} | 
                                            Total: {raffles.total} sorteos
                                        </div>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <div className="text-center py-12">
                                <Ticket className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                                <h3 className="text-lg font-medium mb-2">No hay sorteos</h3>
                                <p className="text-muted-foreground mb-4">
                                    Crea tu primer sorteo para comenzar
                                </p>
                                <Button>
                                    <Plus className="h-4 w-4 mr-2" />
                                    Crear primer sorteo
                                </Button>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
