import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Globe, Plus, Eye, Edit2, Trash2 } from 'lucide-react';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
    },
    {
        title: 'Países',
        href: '/admin/countries',
    },
];

interface Currency {
  id: number;
  name: string;
  code: string;
  symbol: string;
  pivot: {
    is_primary: boolean;
  };
}

interface Country {
  id: number;
  name: string;
  official_name: string;
  code_iso2: string;
  code_iso3: string;
  phone_code: string;
  capital: string;
  region: string;
  subregion: string;
  flag_emoji: string;
  is_active: boolean;
  currencies: Currency[];
}

interface Props {
  countries: {
    data: Country[];
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
  };
}

export default function CountriesIndex({ countries }: Props) {
  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <Head title="Países - Gestión" />
      
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Países</h1>
            <p className="text-muted-foreground">
              Gestiona todos los países y sus configuraciones
            </p>
          </div>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Nuevo País
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Total Países
              </CardTitle>
              <Globe className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{countries.total}</div>
              <p className="text-xs text-muted-foreground">
                Países registrados
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Países Activos
              </CardTitle>
              <Globe className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {countries.data.filter(c => c.is_active).length}
              </div>
              <p className="text-xs text-muted-foreground">
                Disponibles para uso
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Latinoamérica
              </CardTitle>
              <Globe className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {countries.data.filter(c => c.region === 'Americas').length}
              </div>
              <p className="text-xs text-muted-foreground">
                Región principal
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Monedas Únicas
              </CardTitle>
              <Globe className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {new Set(countries.data.flatMap(c => c.currencies.map(curr => curr.code))).size}
              </div>
              <p className="text-xs text-muted-foreground">
                Diferentes monedas
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Countries Table */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Globe className="h-5 w-5 mr-2" />
              Lista de Países
            </CardTitle>
            <CardDescription>
              Administra todos los países registrados en el sistema
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left p-3 font-medium">País</th>
                    <th className="text-left p-3 font-medium">Capital</th>
                    <th className="text-left p-3 font-medium">Códigos</th>
                    <th className="text-left p-3 font-medium">Monedas</th>
                    <th className="text-left p-3 font-medium">Región</th>
                    <th className="text-center p-3 font-medium">Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {countries.data.map((country) => (
                    <tr key={country.id} className="border-b hover:bg-muted/50 transition-colors">
                      <td className="p-3">
                        <div className="flex items-center space-x-3">
                          <span className="text-2xl">{country.flag_emoji}</span>
                          <div>
                            <div className="font-medium">{country.name}</div>
                            <div className="text-sm text-muted-foreground">{country.official_name}</div>
                          </div>
                        </div>
                      </td>
                      <td className="p-3">
                        <span className="text-sm">{country.capital}</span>
                      </td>
                      <td className="p-3">
                        <div className="space-y-1">
                          <div className="text-sm">
                            <Badge variant="outline" className="text-xs">ISO2: {country.code_iso2}</Badge>
                          </div>
                          <div className="text-sm">
                            <Badge variant="outline" className="text-xs">ISO3: {country.code_iso3}</Badge>
                          </div>
                          <div className="text-sm">
                            <Badge variant="outline" className="text-xs">Tel: {country.phone_code}</Badge>
                          </div>
                        </div>
                      </td>
                      <td className="p-3">
                        <div className="flex flex-wrap gap-1">
                          {country.currencies.map((currency) => (
                            <Badge 
                              key={currency.id} 
                              variant={currency.pivot.is_primary ? "default" : "secondary"}
                              className="text-xs"
                            >
                              {currency.symbol} {currency.code}
                              {currency.pivot.is_primary && (
                                <span className="ml-1">★</span>
                              )}
                            </Badge>
                          ))}
                        </div>
                      </td>
                      <td className="p-3">
                        <div className="text-sm">
                          <div>{country.region}</div>
                          <div className="text-muted-foreground">{country.subregion}</div>
                        </div>
                      </td>
                      <td className="p-3">
                        <div className="flex justify-center gap-2">
                          <Button variant="outline" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Edit2 className="h-4 w-4" />
                          </Button>
                          {!['MX', 'AR', 'BR', 'CL', 'CO', 'PE'].includes(country.code_iso2) && (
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
            {countries.last_page > 1 && (
              <div className="mt-4 flex justify-center">
                <div className="flex gap-2">
                  {countries.current_page > 1 && (
                    <Button variant="outline" size="sm">Anterior</Button>
                  )}
                  
                  <span className="px-3 py-2 text-sm">
                    Página {countries.current_page} de {countries.last_page}
                  </span>
                  
                  {countries.current_page < countries.last_page && (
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
