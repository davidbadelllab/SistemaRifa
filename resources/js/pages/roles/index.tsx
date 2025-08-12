import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Icon } from '@/components/icon';
import { Heading } from '@/components/heading';

interface Permission {
  id: number;
  name: string;
  display_name: string;
}

interface Role {
  id: number;
  name: string;
  display_name: string;
  description: string;
  is_active: boolean;
  permissions: Permission[];
}

interface Props {
  roles: {
    data: Role[];
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
  };
}

export default function RolesIndex({ roles }: Props) {
  return (
    <>
      <Head title="Roles" />
      
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <Heading>Roles</Heading>
          <Link href={route('roles.create')}>
            <Button>
              <Icon name="heroicons:plus" className="mr-2 h-4 w-4" />
              Nuevo Rol
            </Button>
          </Link>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Lista de Roles</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left p-2">Nombre</th>
                    <th className="text-left p-2">Descripción</th>
                    <th className="text-left p-2">Permisos</th>
                    <th className="text-left p-2">Estado</th>
                    <th className="text-left p-2">Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {roles.data.map((role) => (
                    <tr key={role.id} className="border-b hover:bg-gray-50">
                      <td className="p-2">
                        <div>
                          <div className="font-medium">{role.display_name}</div>
                          <div className="text-sm text-gray-500">{role.name}</div>
                        </div>
                      </td>
                      <td className="p-2">
                        <span className="text-sm text-gray-600">
                          {role.description || 'Sin descripción'}
                        </span>
                      </td>
                      <td className="p-2">
                        <div className="flex flex-wrap gap-1">
                          {role.permissions.slice(0, 3).map((permission) => (
                            <Badge key={permission.id} variant="outline" className="text-xs">
                              {permission.display_name}
                            </Badge>
                          ))}
                          {role.permissions.length > 3 && (
                            <Badge variant="outline" className="text-xs">
                              +{role.permissions.length - 3} más
                            </Badge>
                          )}
                        </div>
                      </td>
                      <td className="p-2">
                        <Badge variant={role.is_active ? "default" : "secondary"}>
                          {role.is_active ? 'Activo' : 'Inactivo'}
                        </Badge>
                      </td>
                      <td className="p-2">
                        <div className="flex gap-2">
                          <Link href={route('roles.show', role.id)}>
                            <Button variant="outline" size="sm">
                              <Icon name="heroicons:eye" className="h-4 w-4" />
                            </Button>
                          </Link>
                          <Link href={route('roles.edit', role.id)}>
                            <Button variant="outline" size="sm">
                              <Icon name="heroicons:pencil-square" className="h-4 w-4" />
                            </Button>
                          </Link>
                          {!['admin', 'cliente'].includes(role.name) && (
                            <Link href={route('roles.destroy', role.id)} method="delete" as="button">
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
            {roles.last_page > 1 && (
              <div className="mt-4 flex justify-center">
                <div className="flex gap-2">
                  {roles.current_page > 1 && (
                    <Link href={route('roles.index', { page: roles.current_page - 1 })}>
                      <Button variant="outline" size="sm">Anterior</Button>
                    </Link>
                  )}
                  
                  <span className="px-3 py-2 text-sm">
                    Página {roles.current_page} de {roles.last_page}
                  </span>
                  
                  {roles.current_page < roles.last_page && (
                    <Link href={route('roles.index', { page: roles.current_page + 1 })}>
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
