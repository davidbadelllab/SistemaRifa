import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Icon } from '@/components/icon';
import { Heading } from '@/components/heading';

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
    <>
      <Head title="Monedas" />
      
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <Heading>Monedas de Latinoamérica</Heading>
          <Link href={route('currencies.create')}>
            <Button>
              <Icon name="heroicons:plus" className="mr-2 h-4 w-4" />
              Nueva Moneda
            </Button>
          </Link>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Lista de Monedas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left p-2">Moneda</th>
                    <th className="text-left p-2">Símbolos</th>
                    <th className="text-left p-2">Configuración</th>
                    <th className="text-left p-2">Países</th>
                    <th className="text-left p-2">Estado</th>
                    <th className="text-left p-2">Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {currencies.data.map((currency) => (
                    <tr key={currency.id} className="border-b hover:bg-gray-50">
                      <td className="p-2">
                        <div>
                          <div className="font-medium">{currency.name}</div>
                          <div className="text-sm text-gray-500">{currency.code}</div>
                          {currency.name_plural && (
                            <div className="text-xs text-gray-400">{currency.name_plural}</div>
                          )}
                        </div>
                      </td>
                      <td className="p-2">
                        <div className="space-y-1">
                          <div className="text-sm">
                            <span className="font-medium">Símbolo:</span> {currency.symbol}
                          </div>
                          <div className="text-sm">
                            <span className="font-medium">Nativo:</span> {currency.symbol_native}
                          </div>
                        </div>
                      </td>
                      <td className="p-2">
                        <div className="space-y-1">
                          <div className="text-sm">
                            <span className="font-medium">Decimales:</span> {currency.decimal_digits}
                          </div>
                          <div className="text-sm">
                            <span className="font-medium">Redondeo:</span> {currency.rounding}
                          </div>
                        </div>
                      </td>
                      <td className="p-2">
                        <div className="flex flex-wrap gap-1">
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
                      <td className="p-2">
                        <Badge variant={currency.is_active ? "default" : "secondary"}>
                          {currency.is_active ? 'Activa' : 'Inactiva'}
                        </Badge>
                      </td>
                      <td className="p-2">
                        <div className="flex gap-2">
                          <Link href={route('currencies.show', currency.id)}>
                            <Button variant="outline" size="sm">
                              <Icon name="heroicons:eye" className="h-4 w-4" />
                            </Button>
                          </Link>
                          <Link href={route('currencies.edit', currency.id)}>
                            <Button variant="outline" size="sm">
                              <Icon name="heroicons:pencil-square" className="h-4 w-4" />
                            </Button>
                          </Link>
                          {!['USD', 'EUR', 'MXN', 'ARS', 'BRL', 'CLP', 'COP', 'PEN'].includes(currency.code) && (
                            <Link href={route('currencies.destroy', currency.id)} method="delete" as="button">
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
            {currencies.last_page > 1 && (
              <div className="mt-4 flex justify-center">
                <div className="flex gap-2">
                  {currencies.current_page > 1 && (
                    <Link href={route('currencies.index', { page: currencies.current_page - 1 })}>
                      <Button variant="outline" size="sm">Anterior</Button>
                    </Link>
                  )}
                  
                  <span className="px-3 py-2 text-sm">
                    Página {currencies.current_page} de {currencies.last_page}
                  </span>
                  
                  {currencies.current_page < currencies.last_page && (
                    <Link href={route('currencies.index', { page: currencies.current_page + 1 })}>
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
