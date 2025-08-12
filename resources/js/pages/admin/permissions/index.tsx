import { Head } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Key, Plus, Search, Filter, Shield } from 'lucide-react';
import { Input } from '@/components/ui/input';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
    },
    {
        title: 'Permisos',
        href: '/admin/permissions',
    },
];

interface PermissionStats {
    total_permissions: number;
    total_roles: number;
}

interface PermissionsProps {
    permissions?: any;
    stats: PermissionStats;
}

export default function PermissionsIndex({ permissions, stats }: PermissionsProps) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Permisos - Administración" />
            
            <div className="space-y-6">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">Permisos</h1>
                        <p className="text-muted-foreground">
                            Define y gestiona los permisos específicos del sistema
                        </p>
                    </div>
                    <Button>
                        <Plus className="h-4 w-4 mr-2" />
                        Nuevo Permiso
                    </Button>
                </div>
                
                {/* Stats Cards */}
                <div className="grid gap-4 md:grid-cols-2">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                Total Permisos
                            </CardTitle>
                            <Key className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stats.total_permissions}</div>
                            <p className="text-xs text-muted-foreground">
                                Permisos definidos
                            </p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                Roles con Permisos
                            </CardTitle>
                            <Shield className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stats.total_roles}</div>
                            <p className="text-xs text-muted-foreground">
                                Roles que usan permisos
                            </p>
                        </CardContent>
                    </Card>
                </div>
                
                {/* Actions */}
                <div className="flex items-center space-x-2">
                    <div className="relative flex-1 max-w-sm">
                        <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input
                            placeholder="Buscar permisos..."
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
                            <Key className="h-5 w-5 mr-2" />
                            Lista de Permisos
                        </CardTitle>
                        <CardDescription>
                            Gestiona todos los permisos disponibles en el sistema
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        {permissions && permissions.data && permissions.data.length > 0 ? (
                            <div className="space-y-4">
                                {permissions.data.map((permission: any) => (
                                    <div key={permission.id} className="flex items-center justify-between p-4 border rounded-lg">
                                        <div className="flex-1">
                                            <h4 className="font-medium">{permission.name}</h4>
                                            <p className="text-sm text-muted-foreground">
                                                Área: {permission.name.split('.')[0] || 'General'} | 
                                                Acción: {permission.name.split('.')[1] || 'General'}
                                            </p>
                                            {permission.description && (
                                                <p className="text-xs text-muted-foreground mt-1">
                                                    {permission.description}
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
                                
                                {permissions.links && (
                                    <div className="flex justify-center mt-6">
                                        <div className="text-sm text-muted-foreground">
                                            Página {permissions.current_page} de {permissions.last_page} | 
                                            Total: {permissions.total} permisos
                                        </div>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <div className="text-center py-12">
                                <Key className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                                <h3 className="text-lg font-medium mb-2">No hay permisos</h3>
                                <p className="text-muted-foreground mb-4">
                                    Define permisos para controlar el acceso
                                </p>
                                <Button>
                                    <Plus className="h-4 w-4 mr-2" />
                                    Definir primer permiso
                                </Button>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
