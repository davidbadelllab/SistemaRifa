import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Coins, Plus, Eye, Edit2, Trash2, DollarSign } from 'lucide-react';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
    },
    {
        title: 'Monedas',
        href: '/admin/currencies',
    },
];

interface Country {
  id: number;
  name: string;
  code_iso2: string;
  flag_emoji: string;
  pivot: {
    is_primary: boolean;
  };
}

interface Currency {
  id: number;
  name: string;
  code: string;
  symbol: string;
  symbol_native: string;
  decimal_digits: number;
  rounding: number;
  name_plural: string;
  is_active: boolean;
  countries: Country[];
}

interface Props {
  currencies: {
    data: Currency[];
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
  };
}

export default function CurrenciesIndex({ currencies }: Props) {
  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <Head title="Monedas - Gestión" />
      
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Monedas</h1>
            <p className="text-muted-foreground">
              Gestiona todas las monedas y sus configuraciones
            </p>
          </div>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Nueva Moneda
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Total Monedas
              </CardTitle>
              <Coins className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{currencies.total}</div>
              <p className="text-xs text-muted-foreground">
                Monedas registradas
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Monedas Activas
              </CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {currencies.data.filter(c => c.is_active).length}
              </div>
              <p className="text-xs text-muted-foreground">
                Disponibles para uso
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Países Asociados
              </CardTitle>
              <Coins className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {new Set(currencies.data.flatMap(c => c.countries.map(country => country.id))).size}
              </div>
              <p className="text-xs text-muted-foreground">
                Países únicos
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Monedas Principales
              </CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {currencies.data.filter(c => 
                  c.countries.some(country => country.pivot.is_primary)
                ).length}
              </div>
              <p className="text-xs text-muted-foreground">
                Monedas primarias
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Currencies Table */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Coins className="h-5 w-5 mr-2" />
              Lista de Monedas
            </CardTitle>
            <CardDescription>
              Administra todas las monedas registradas en el sistema
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left p-3 font-medium">Moneda</th>
                    <th className="text-left p-3 font-medium">Símbolos</th>
                    <th className="text-left p-3 font-medium">Configuración</th>
                    <th className="text-left p-3 font-medium">Países</th>
                    <th className="text-left p-3 font-medium">Estado</th>
                    <th className="text-center p-3 font-medium">Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {currencies.data.map((currency) => (
                    <tr key={currency.id} className="border-b hover:bg-muted/50 transition-colors">
                      <td className="p-3">
                        <div>
                          <div className="font-medium">{currency.name}</div>
                          <div className="text-sm text-muted-foreground font-mono">{currency.code}</div>
                          {currency.name_plural && (
                            <div className="text-xs text-muted-foreground">{currency.name_plural}</div>
                          )}
                        </div>
                      </td>
                      <td className="p-3">
                        <div className="space-y-1">
                          <div className="text-sm">
                            <Badge variant="outline" className="text-xs font-mono">
                              {currency.symbol}
                            </Badge>
                          </div>
                          <div className="text-sm">
                            <Badge variant="secondary" className="text-xs font-mono">
                              Nativo: {currency.symbol_native}
                            </Badge>
                          </div>
                        </div>
                      </td>
                      <td className="p-3">
                        <div className="space-y-1">
                          <div className="text-sm">
                            <Badge variant="outline" className="text-xs">
                              {currency.decimal_digits} decimales
                            </Badge>
                          </div>
                          <div className="text-sm">
                            <Badge variant="outline" className="text-xs">
                              Redondeo: {currency.rounding}
                            </Badge>
                          </div>
                        </div>
                      </td>
                      <td className="p-3">
                        <div className="flex flex-wrap gap-1 max-w-xs">
                          {currency.countries.slice(0, 3).map((country) => (
                            <Badge 
                              key={country.id} 
                              variant={country.pivot.is_primary ? "default" : "secondary"}
                              className="text-xs"
                            >
                              {country.flag_emoji} {country.code_iso2}
                              {country.pivot.is_primary && (
                                <span className="ml-1">★</span>
                              )}
                            </Badge>
                          ))}
                          {currency.countries.length > 3 && (
                            <Badge variant="outline" className="text-xs">
                              +{currency.countries.length - 3} más
                            </Badge>
                          )}
                        </div>
                      </td>
                      <td className="p-3">
                        <Badge variant={currency.is_active ? "default" : "secondary"}>
                          {currency.is_active ? 'Activa' : 'Inactiva'}
                        </Badge>
                      </td>
                      <td className="p-3">
                        <div className="flex justify-center gap-2">
                          <Button variant="outline" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Edit2 className="h-4 w-4" />
                          </Button>
                          {!['USD', 'EUR', 'MXN', 'ARS', 'BRL', 'CLP', 'COP', 'PEN'].includes(currency.code) && (
                            <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {currencies.last_page > 1 && (
              <div className="mt-4 flex justify-center">
                <div className="flex gap-2">
                  {currencies.current_page > 1 && (
                    <Button variant="outline" size="sm">Anterior</Button>
                  )}
                  
                  <span className="px-3 py-2 text-sm">
                    Página {currencies.current_page} de {currencies.last_page}
                  </span>
                  
                  {currencies.current_page < currencies.last_page && (
                    <Button variant="outline" size="sm">Siguiente</Button>
                  )}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
