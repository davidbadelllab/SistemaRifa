import { Head } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, Plus, Search, Filter } from 'lucide-react';
import { Input } from '@/components/ui/input';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
    },
    {
        title: 'Usuarios',
        href: '/admin/users',
    },
];

interface UserStats {
    total_users: number;
    active_users: number;
    new_users_this_month: number;
}

interface UsersProps {
    users?: any;
    stats: UserStats;
}

export default function UsersIndex({ users, stats }: UsersProps) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Usuarios - Administración" />
            
            <div className="space-y-6">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">Usuarios</h1>
                        <p className="text-muted-foreground">
                            Gestiona los usuarios del sistema y sus permisos
                        </p>
                    </div>
                    <Button>
                        <Plus className="h-4 w-4 mr-2" />
                        Nuevo Usuario
                    </Button>
                </div>
                
                {/* Stats Cards */}
                <div className="grid gap-4 md:grid-cols-3">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                Total Usuarios
                            </CardTitle>
                            <Users className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stats.total_users}</div>
                            <p className="text-xs text-muted-foreground">
                                Usuarios registrados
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
                            <div className="text-2xl font-bold">{stats.active_users}</div>
                            <p className="text-xs text-muted-foreground">
                                Últimos 30 días
                            </p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                Nuevos Este Mes
                            </CardTitle>
                            <Users className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stats.new_users_this_month}</div>
                            <p className="text-xs text-muted-foreground">
                                Registros recientes
                            </p>
                        </CardContent>
                    </Card>
                </div>
                
                {/* Actions */}
                <div className="flex items-center space-x-2">
                    <div className="relative flex-1 max-w-sm">
                        <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input
                            placeholder="Buscar usuarios..."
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
                            <Users className="h-5 w-5 mr-2" />
                            Lista de Usuarios
                        </CardTitle>
                        <CardDescription>
                            Administra todos los usuarios registrados en el sistema
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        {users && users.data && users.data.length > 0 ? (
                            <div className="space-y-4">
                                {users.data.map((user: any) => (
                                    <div key={user.id} className="flex items-center justify-between p-4 border rounded-lg">
                                        <div className="flex-1">
                                            <h4 className="font-medium">{user.name}</h4>
                                            <p className="text-sm text-muted-foreground">
                                                Email: {user.email} | 
                                                Roles: {user.roles?.map((role: any) => role.name).join(', ') || 'Sin rol'}
                                            </p>
                                            <p className="text-xs text-muted-foreground">
                                                Registrado: {new Date(user.created_at).toLocaleDateString('es-CO')} | 
                                                Último acceso: {user.last_login_at ? new Date(user.last_login_at).toLocaleDateString('es-CO') : 'Nunca'}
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
                                
                                {users.links && (
                                    <div className="flex justify-center mt-6">
                                        <div className="text-sm text-muted-foreground">
                                            Página {users.current_page} de {users.last_page} | 
                                            Total: {users.total} usuarios
                                        </div>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <div className="text-center py-12">
                                <Users className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                                <h3 className="text-lg font-medium mb-2">No hay usuarios</h3>
                                <p className="text-muted-foreground mb-4">
                                    Los usuarios aparecerán aquí cuando se registren
                                </p>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
