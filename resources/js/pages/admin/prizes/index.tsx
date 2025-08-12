import { Head } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Gift, Plus, Search, Filter, Trophy, DollarSign } from 'lucide-react';
import { Input } from '@/components/ui/input';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
    },
    {
        title: 'Premios',
        href: '/admin/prizes',
    },
];

interface PrizeStats {
    total_prizes: number;
    total_value: number;
    prizes_awarded: number;
    highest_prize_value: number;
}

interface PrizesProps {
    prizes?: any;
    stats: PrizeStats;
}

export default function PrizesIndex({ prizes, stats }: PrizesProps) {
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
            <Head title="Premios - Gestión" />
            
            <div className="space-y-6">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">Premios</h1>
                        <p className="text-muted-foreground">
                            Gestiona todos los premios disponibles para los sorteos
                        </p>
                    </div>
                    <Button>
                        <Plus className="h-4 w-4 mr-2" />
                        Nuevo Premio
                    </Button>
                </div>
                
                {/* Stats Cards */}
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                Premios Disponibles
                            </CardTitle>
                            <Gift className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stats.total_prizes}</div>
                            <p className="text-xs text-muted-foreground">
                                Premios en el sistema
                            </p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                Valor Total
                            </CardTitle>
                            <DollarSign className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{formatCurrency(stats.total_value)}</div>
                            <p className="text-xs text-muted-foreground">
                                Valor total estimado
                            </p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                Premios Entregados
                            </CardTitle>
                            <Trophy className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stats.prizes_awarded}</div>
                            <p className="text-xs text-muted-foreground">
                                Premios ya entregados
                            </p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                Premio Mayor
                            </CardTitle>
                            <Trophy className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{formatCurrency(stats.highest_prize_value)}</div>
                            <p className="text-xs text-muted-foreground">
                                Mayor valor de premio
                            </p>
                        </CardContent>
                    </Card>
                </div>
                
                {/* Actions */}
                <div className="flex items-center space-x-2">
                    <div className="relative flex-1 max-w-sm">
                        <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input
                            placeholder="Buscar premios..."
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
                            <Gift className="h-5 w-5 mr-2" />
                            Lista de Premios
                        </CardTitle>
                        <CardDescription>
                            Administra todos los premios, sus valores y disponibilidad
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        {prizes && prizes.data && prizes.data.length > 0 ? (
                            <div className="space-y-4">
                                {prizes.data.map((prize: any) => (
                                    <div key={prize.id} className="flex items-center justify-between p-4 border rounded-lg">
                                        <div className="flex-1">
                                            <h4 className="font-medium">{prize.title}</h4>
                                            <p className="text-sm text-muted-foreground">
                                                Sorteo: {prize.raffle?.title || 'Sin asignar'} | 
                                                Valor: {formatCurrency(prize.value || 0)} |
                                                Estado: <span className={`capitalize ${
                                                    prize.status === 'available' ? 'text-green-600' : 
                                                    prize.status === 'awarded' ? 'text-blue-600' : 
                                                    'text-gray-600'
                                                }`}>{prize.status || 'disponible'}</span>
                                            </p>
                                            {prize.description && (
                                                <p className="text-xs text-muted-foreground mt-1">
                                                    {prize.description.substring(0, 100)}...
                                                </p>
                                            )}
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
                                
                                {prizes.links && (
                                    <div className="flex justify-center mt-6">
                                        <div className="text-sm text-muted-foreground">
                                            Página {prizes.current_page} de {prizes.last_page} | 
                                            Total: {prizes.total} premios
                                        </div>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <div className="text-center py-12">
                                <Gift className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                                <h3 className="text-lg font-medium mb-2">No hay premios</h3>
                                <p className="text-muted-foreground mb-4">
                                    Crea tu primer premio para los sorteos
                                </p>
                                <Button>
                                    <Plus className="h-4 w-4 mr-2" />
                                    Crear primer premio
                                </Button>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
