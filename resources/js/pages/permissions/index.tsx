import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Icon } from '@/components/icon';
import { Heading } from '@/components/heading';

interface Role {
  id: number;
  name: string;
  display_name: string;
}

interface Permission {
  id: number;
  name: string;
  display_name: string;
  description: string;
  guard_name: string;
  is_active: boolean;
  roles: Role[];
}

interface Props {
  permissions: {
    data: Permission[];
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
  };
}

export default function PermissionsIndex({ permissions }: Props) {
  return (
    <>
      <Head title="Permisos" />
      
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <Heading>Permisos</Heading>
          <Link href={route('permissions.create')}>
            <Button>
              <Icon name="heroicons:plus" className="mr-2 h-4 w-4" />
              Nuevo Permiso
            </Button>
          </Link>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Lista de Permisos</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left p-2">Nombre</th>
                    <th className="text-left p-2">Descripción</th>
                    <th className="text-left p-2">Guard</th>
                    <th className="text-left p-2">Roles</th>
                    <th className="text-left p-2">Estado</th>
                    <th className="text-left p-2">Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {permissions.data.map((permission) => (
                    <tr key={permission.id} className="border-b hover:bg-gray-50">
                      <td className="p-2">
                        <div>
                          <div className="font-medium">{permission.display_name}</div>
                          <div className="text-sm text-gray-500">{permission.name}</div>
                        </div>
                      </td>
                      <td className="p-2">
                        <span className="text-sm text-gray-600">
                          {permission.description || 'Sin descripción'}
                        </span>
                      </td>
                      <td className="p-2">
                        <Badge variant="outline">{permission.guard_name}</Badge>
                      </td>
                      <td className="p-2">
                        <div className="flex flex-wrap gap-1">
                          {permission.roles.slice(0, 3).map((role) => (
                            <Badge key={role.id} variant="secondary" className="text-xs">
                              {role.display_name}
                            </Badge>
                          ))}
                          {permission.roles.length > 3 && (
                            <Badge variant="secondary" className="text-xs">
                              +{permission.roles.length - 3} más
                            </Badge>
                          )}
                        </div>
                      </td>
                      <td className="p-2">
                        <Badge variant={permission.is_active ? "default" : "secondary"}>
                          {permission.is_active ? 'Activo' : 'Inactivo'}
                        </Badge>
                      </td>
                      <td className="p-2">
                        <div className="flex gap-2">
                          <Link href={route('permissions.show', permission.id)}>
                            <Button variant="outline" size="sm">
                              <Icon name="heroicons:eye" className="h-4 w-4" />
                            </Button>
                          </Link>
                          <Link href={route('permissions.edit', permission.id)}>
                            <Button variant="outline" size="sm">
                              <Icon name="heroicons:pencil-square" className="h-4 w-4" />
                            </Button>
                          </Link>
                          {!['users.view', 'dashboard.view'].includes(permission.name) && (
                            <Link href={route('permissions.destroy', permission.id)} method="delete" as="button">
                              <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700">
                                <Icon name="heroicons:trash" className="h-4 w-4" />
                              </Button>
                            </Link>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Paginación básica */}
            {permissions.last_page > 1 && (
              <div className="mt-4 flex justify-center">
                <div className="flex gap-2">
                  {permissions.current_page > 1 && (
                    <Link href={route('permissions.index', { page: permissions.current_page - 1 })}>
                      <Button variant="outline" size="sm">Anterior</Button>
                    </Link>
                  )}
                  
                  <span className="px-3 py-2 text-sm">
                    Página {permissions.current_page} de {permissions.last_page}
                  </span>
                  
                  {permissions.current_page < permissions.last_page && (
                    <Link href={route('permissions.index', { page: permissions.current_page + 1 })}>
                      <Button variant="outline" size="sm">Siguiente</Button>
                    </Link>
                  )}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </>
  );
}
