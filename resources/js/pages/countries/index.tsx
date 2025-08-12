import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Icon } from '@/components/icon';
import { Heading } from '@/components/heading';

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
    <>
      <Head title="Países" />
      
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <Heading>Países de Latinoamérica</Heading>
          <Link href={route('countries.create')}>
            <Button>
              <Icon name="heroicons:plus" className="mr-2 h-4 w-4" />
              Nuevo País
            </Button>
          </Link>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Lista de Países</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left p-2">País</th>
                    <th className="text-left p-2">Capital</th>
                    <th className="text-left p-2">Códigos</th>
                    <th className="text-left p-2">Monedas</th>
                    <th className="text-left p-2">Región</th>
                    <th className="text-left p-2">Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {countries.data.map((country) => (
                    <tr key={country.id} className="border-b hover:bg-gray-50">
                      <td className="p-2">
                        <div className="flex items-center space-x-2">
                          <span className="text-2xl">{country.flag_emoji}</span>
                          <div>
                            <div className="font-medium">{country.name}</div>
                            <div className="text-sm text-gray-500">{country.official_name}</div>
                          </div>
                        </div>
                      </td>
                      <td className="p-2">
                        <span className="text-sm">{country.capital}</span>
                      </td>
                      <td className="p-2">
                        <div className="space-y-1">
                          <div className="text-sm">
                            <span className="font-medium">ISO2:</span> {country.code_iso2}
                          </div>
                          <div className="text-sm">
                            <span className="font-medium">ISO3:</span> {country.code_iso3}
                          </div>
                          <div className="text-sm">
                            <span className="font-medium">Tel:</span> {country.phone_code}
                          </div>
                        </div>
                      </td>
                      <td className="p-2">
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
                      <td className="p-2">
                        <div className="text-sm">
                          <div>{country.region}</div>
                          <div className="text-gray-500">{country.subregion}</div>
                        </div>
                      </td>
                      <td className="p-2">
                        <div className="flex gap-2">
                          <Link href={route('countries.show', country.id)}>
                            <Button variant="outline" size="sm">
                              <Icon name="heroicons:eye" className="h-4 w-4" />
                            </Button>
                          </Link>
                          <Link href={route('countries.edit', country.id)}>
                            <Button variant="outline" size="sm">
                              <Icon name="heroicons:pencil-square" className="h-4 w-4" />
                            </Button>
                          </Link>
                          {!['MX', 'AR', 'BR', 'CL', 'CO', 'PE'].includes(country.code_iso2) && (
                            <Link href={route('countries.destroy', country.id)} method="delete" as="button">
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
            {countries.last_page > 1 && (
              <div className="mt-4 flex justify-center">
                <div className="flex gap-2">
                  {countries.current_page > 1 && (
                    <Link href={route('countries.index', { page: countries.current_page - 1 })}>
                      <Button variant="outline" size="sm">Anterior</Button>
                    </Link>
                  )}
                  
                  <span className="px-3 py-2 text-sm">
                    Página {countries.current_page} de {countries.last_page}
                  </span>
                  
                  {countries.current_page < countries.last_page && (
                    <Link href={route('countries.index', { page: countries.current_page + 1 })}>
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
