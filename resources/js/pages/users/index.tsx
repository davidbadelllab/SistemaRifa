import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Icon } from '@/components/icon';
import { Heading } from '@/components/heading';

interface User {
  id: number;
  name: string;
  email: string;
  roles: Array<{
    id: number;
    name: string;
    display_name: string;
  }>;
}

interface Props {
  users: {
    data: User[];
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
  };
  roles: Array<{
    id: number;
    name: string;
    display_name: string;
  }>;
}

export default function UsersIndex({ users, roles }: Props) {
  return (
    <>
      <Head title="Usuarios" />
      
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <Heading>Usuarios</Heading>
          <Link href={route('users.create')}>
            <Button>
              <Icon name="heroicons:plus" className="mr-2 h-4 w-4" />
              Nuevo Usuario
            </Button>
          </Link>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Lista de Usuarios</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left p-2">Nombre</th>
                    <th className="text-left p-2">Email</th>
                    <th className="text-left p-2">Roles</th>
                    <th className="text-left p-2">Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {users.data.map((user) => (
                    <tr key={user.id} className="border-b hover:bg-gray-50">
                      <td className="p-2">{user.name}</td>
                      <td className="p-2">{user.email}</td>
                      <td className="p-2">
                        <div className="flex gap-1">
                          {user.roles.map((role) => (
                            <Badge key={role.id} variant="secondary">
                              {role.display_name}
                            </Badge>
                          ))}
                        </div>
                      </td>
                      <td className="p-2">
                        <div className="flex gap-2">
                          <Link href={route('users.show', user.id)}>
                            <Button variant="outline" size="sm">
                              <Icon name="heroicons:eye" className="h-4 w-4" />
                            </Button>
                          </Link>
                          <Link href={route('users.edit', user.id)}>
                            <Button variant="outline" size="sm">
                              <Icon name="heroicons:pencil-square" className="h-4 w-4" />
                            </Button>
                          </Link>
                          <Link href={route('users.destroy', user.id)} method="delete" as="button">
                            <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700">
                              <Icon name="heroicons:trash" className="h-4 w-4" />
                            </Button>
                          </Link>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Paginación básica */}
            {users.last_page > 1 && (
              <div className="mt-4 flex justify-center">
                <div className="flex gap-2">
                  {users.current_page > 1 && (
                    <Link href={route('users.index', { page: users.current_page - 1 })}>
                      <Button variant="outline" size="sm">Anterior</Button>
                    </Link>
                  )}
                  
                  <span className="px-3 py-2 text-sm">
                    Página {users.current_page} de {users.last_page}
                  </span>
                  
                  {users.current_page < users.last_page && (
                    <Link href={route('users.index', { page: users.current_page + 1 })}>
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
