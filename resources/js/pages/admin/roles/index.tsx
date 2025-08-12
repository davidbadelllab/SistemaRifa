import { Head } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Shield, Plus, Search, Filter, Users } from 'lucide-react';
import { Input } from '@/components/ui/input';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
    },
    {
        title: 'Roles',
        href: '/admin/roles',
    },
];

interface RoleStats {
    total_roles: number;
    total_permissions: number;
}

interface RolesProps {
    roles?: any;
    stats: RoleStats;
}

export default function RolesIndex({ roles, stats }: RolesProps) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Roles - Administración" />
            
            <div className="space-y-6">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">Roles</h1>
                        <p className="text-muted-foreground">
                            Gestiona los roles del sistema y sus permisos asociados
                        </p>
                    </div>
                    <Button>
                        <Plus className="h-4 w-4 mr-2" />
                        Nuevo Rol
                    </Button>
                </div>
                
                {/* Stats Cards */}
                <div className="grid gap-4 md:grid-cols-2">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                Total Roles
                            </CardTitle>
                            <Shield className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stats.total_roles}</div>
                            <p className="text-xs text-muted-foreground">
                                Roles definidos
                            </p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                Total Permisos
                            </CardTitle>
                            <Shield className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stats.total_permissions}</div>
                            <p className="text-xs text-muted-foreground">
                                Permisos disponibles
                            </p>
                        </CardContent>
                    </Card>
                </div>
                
                {/* Actions */}
                <div className="flex items-center space-x-2">
                    <div className="relative flex-1 max-w-sm">
                        <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input
                            placeholder="Buscar roles..."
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
                            <Shield className="h-5 w-5 mr-2" />
                            Lista de Roles
                        </CardTitle>
                        <CardDescription>
                            Administra los roles del sistema y asigna permisos específicos
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        {roles && roles.data && roles.data.length > 0 ? (
                            <div className="space-y-4">
                                {roles.data.map((role: any) => (
                                    <div key={role.id} className="flex items-center justify-between p-4 border rounded-lg">
                                        <div className="flex-1">
                                            <h4 className="font-medium">{role.name}</h4>
                                            <p className="text-sm text-muted-foreground">
                                                Usuarios: {role.users_count || 0} | 
                                                Permisos: {role.permissions?.length || 0}
                                            </p>
                                            {role.description && (
                                                <p className="text-xs text-muted-foreground mt-1">
                                                    {role.description}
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
                                
                                {roles.links && (
                                    <div className="flex justify-center mt-6">
                                        <div className="text-sm text-muted-foreground">
                                            Página {roles.current_page} de {roles.last_page} | 
                                            Total: {roles.total} roles
                                        </div>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <div className="text-center py-12">
                                <Shield className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                                <h3 className="text-lg font-medium mb-2">No hay roles</h3>
                                <p className="text-muted-foreground mb-4">
                                    Crea roles para organizar permisos
                                </p>
                                <Button>
                                    <Plus className="h-4 w-4 mr-2" />
                                    Crear primer rol
                                </Button>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
