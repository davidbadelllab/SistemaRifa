<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Country;
use App\Models\Currency;

class LatinAmericaSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Crear monedas de Latinoamérica
        $currencies = [
            [
                'name' => 'Peso Mexicano',
                'code' => 'MXN',
                'symbol' => '$',
                'symbol_native' => '$',
                'decimal_digits' => 2,
                'rounding' => 0.00,
                'name_plural' => 'Pesos Mexicanos'
            ],
            [
                'name' => 'Peso Argentino',
                'code' => 'ARS',
                'symbol' => '$',
                'symbol_native' => '$',
                'decimal_digits' => 2,
                'rounding' => 0.00,
                'name_plural' => 'Pesos Argentinos'
            ],
            [
                'name' => 'Real Brasileño',
                'code' => 'BRL',
                'symbol' => 'R$',
                'symbol_native' => 'R$',
                'decimal_digits' => 2,
                'rounding' => 0.00,
                'name_plural' => 'Reales Brasileños'
            ],
            [
                'name' => 'Peso Chileno',
                'code' => 'CLP',
                'symbol' => '$',
                'symbol_native' => '$',
                'decimal_digits' => 0,
                'rounding' => 0.00,
                'name_plural' => 'Pesos Chilenos'
            ],
            [
                'name' => 'Peso Colombiano',
                'code' => 'COP',
                'symbol' => '$',
                'symbol_native' => '$',
                'decimal_digits' => 0,
                'rounding' => 0.00,
                'name_plural' => 'Pesos Colombianos'
            ],
            [
                'name' => 'Sol Peruano',
                'code' => 'PEN',
                'symbol' => 'S/',
                'symbol_native' => 'S/',
                'decimal_digits' => 2,
                'rounding' => 0.00,
                'name_plural' => 'Soles Peruanos'
            ],
            [
                'name' => 'Peso Uruguayo',
                'code' => 'UYU',
                'symbol' => '$',
                'symbol_native' => '$',
                'decimal_digits' => 2,
                'rounding' => 0.00,
                'name_plural' => 'Pesos Uruguayos'
            ],
            [
                'name' => 'Bolívar Venezolano',
                'code' => 'VES',
                'symbol' => 'Bs.',
                'symbol_native' => 'Bs.',
                'decimal_digits' => 2,
                'rounding' => 0.00,
                'name_plural' => 'Bolívares Venezolanos'
            ],
            [
                'name' => 'Quetzal Guatemalteco',
                'code' => 'GTQ',
                'symbol' => 'Q',
                'symbol_native' => 'Q',
                'decimal_digits' => 2,
                'rounding' => 0.00,
                'name_plural' => 'Quetzales Guatemaltecos'
            ],
            [
                'name' => 'Lempira Hondureño',
                'code' => 'HNL',
                'symbol' => 'L',
                'symbol_native' => 'L',
                'decimal_digits' => 2,
                'rounding' => 0.00,
                'name_plural' => 'Lempiras Hondureños'
            ],
            [
                'name' => 'Córdoba Nicaragüense',
                'code' => 'NIO',
                'symbol' => 'C$',
                'symbol_native' => 'C$',
                'decimal_digits' => 2,
                'rounding' => 0.00,
                'name_plural' => 'Córdobas Nicaragüenses'
            ],
            [
                'name' => 'Colón Costarricense',
                'code' => 'CRC',
                'symbol' => '₡',
                'symbol_native' => '₡',
                'decimal_digits' => 2,
                'rounding' => 0.00,
                'name_plural' => 'Colones Costarricenses'
            ],
            [
                'name' => 'Balboa Panameño',
                'code' => 'PAB',
                'symbol' => 'B/.',
                'symbol_native' => 'B/.',
                'decimal_digits' => 2,
                'rounding' => 0.00,
                'name_plural' => 'Balboas Panameños'
            ],
            [
                'name' => 'Dólar Estadounidense',
                'code' => 'USD',
                'symbol' => '$',
                'symbol_native' => '$',
                'decimal_digits' => 2,
                'rounding' => 0.00,
                'name_plural' => 'Dólares Estadounidenses'
            ]
        ];

        foreach ($currencies as $currencyData) {
            Currency::create($currencyData);
        }

        // Crear países de Latinoamérica
        $countries = [
            [
                'name' => 'México',
                'official_name' => 'Estados Unidos Mexicanos',
                'code_iso2' => 'MX',
                'code_iso3' => 'MEX',
                'phone_code' => '+52',
                'capital' => 'Ciudad de México',
                'region' => 'Americas',
                'subregion' => 'Central America',
                'latitude' => 23.6345,
                'longitude' => -102.5528,
                'flag_emoji' => '🇲🇽',
                'currencies' => ['MXN']
            ],
            [
                'name' => 'Argentina',
                'official_name' => 'República Argentina',
                'code_iso2' => 'AR',
                'code_iso3' => 'ARG',
                'phone_code' => '+54',
                'capital' => 'Buenos Aires',
                'region' => 'Americas',
                'subregion' => 'South America',
                'latitude' => -38.4161,
                'longitude' => -63.6167,
                'flag_emoji' => '🇦🇷',
                'currencies' => ['ARS']
            ],
            [
                'name' => 'Brasil',
                'official_name' => 'República Federativa do Brasil',
                'code_iso2' => 'BR',
                'code_iso3' => 'BRA',
                'phone_code' => '+55',
                'capital' => 'Brasilia',
                'region' => 'Americas',
                'subregion' => 'South America',
                'latitude' => -14.2350,
                'longitude' => -51.9253,
                'flag_emoji' => '🇧🇷',
                'currencies' => ['BRL']
            ],
            [
                'name' => 'Chile',
                'official_name' => 'República de Chile',
                'code_iso2' => 'CL',
                'code_iso3' => 'CHL',
                'phone_code' => '+56',
                'capital' => 'Santiago',
                'region' => 'Americas',
                'subregion' => 'South America',
                'latitude' => -35.6751,
                'longitude' => -71.5430,
                'flag_emoji' => '🇨🇱',
                'currencies' => ['CLP']
            ],
            [
                'name' => 'Colombia',
                'official_name' => 'República de Colombia',
                'code_iso2' => 'CO',
                'code_iso3' => 'COL',
                'phone_code' => '+57',
                'capital' => 'Bogotá',
                'region' => 'Americas',
                'subregion' => 'South America',
                'latitude' => 4.5709,
                'longitude' => -74.2973,
                'flag_emoji' => '🇨🇴',
                'currencies' => ['COP']
            ],
            [
                'name' => 'Perú',
                'official_name' => 'República del Perú',
                'code_iso2' => 'PE',
                'code_iso3' => 'PER',
                'phone_code' => '+51',
                'capital' => 'Lima',
                'region' => 'Americas',
                'subregion' => 'South America',
                'latitude' => -9.1900,
                'longitude' => -75.0152,
                'flag_emoji' => '🇵🇪',
                'currencies' => ['PEN']
            ],
            [
                'name' => 'Uruguay',
                'official_name' => 'República Oriental del Uruguay',
                'code_iso2' => 'UY',
                'code_iso3' => 'URY',
                'phone_code' => '+598',
                'capital' => 'Montevideo',
                'region' => 'Americas',
                'subregion' => 'South America',
                'latitude' => -32.5228,
                'longitude' => -55.7658,
                'flag_emoji' => '🇺🇾',
                'currencies' => ['UYU']
            ],
            [
                'name' => 'Venezuela',
                'official_name' => 'República Bolivariana de Venezuela',
                'code_iso2' => 'VE',
                'code_iso3' => 'VEN',
                'phone_code' => '+58',
                'capital' => 'Caracas',
                'region' => 'Americas',
                'subregion' => 'South America',
                'latitude' => 6.4238,
                'longitude' => -66.5897,
                'flag_emoji' => '🇻🇪',
                'currencies' => ['VES']
            ],
            [
                'name' => 'Guatemala',
                'official_name' => 'República de Guatemala',
                'code_iso2' => 'GT',
                'code_iso3' => 'GTM',
                'phone_code' => '+502',
                'capital' => 'Ciudad de Guatemala',
                'region' => 'Americas',
                'subregion' => 'Central America',
                'latitude' => 15.7835,
                'longitude' => -90.2308,
                'flag_emoji' => '🇬🇹',
                'currencies' => ['GTQ']
            ],
            [
                'name' => 'Honduras',
                'official_name' => 'República de Honduras',
                'code_iso2' => 'HN',
                'code_iso3' => 'HND',
                'phone_code' => '+504',
                'capital' => 'Tegucigalpa',
                'region' => 'Americas',
                'subregion' => 'Central America',
                'latitude' => 15.1999,
                'longitude' => -86.2419,
                'flag_emoji' => '🇭🇳',
                'currencies' => ['HNL']
            ],
            [
                'name' => 'Nicaragua',
                'official_name' => 'República de Nicaragua',
                'code_iso2' => 'NI',
                'code_iso3' => 'NIC',
                'phone_code' => '+505',
                'capital' => 'Managua',
                'region' => 'Americas',
                'subregion' => 'Central America',
                'latitude' => 12.8654,
                'longitude' => -85.2072,
                'flag_emoji' => '🇳🇮',
                'currencies' => ['NIO']
            ],
            [
                'name' => 'Costa Rica',
                'official_name' => 'República de Costa Rica',
                'code_iso2' => 'CR',
                'code_iso3' => 'CRI',
                'phone_code' => '+506',
                'capital' => 'San José',
                'region' => 'Americas',
                'subregion' => 'Central America',
                'latitude' => 9.9281,
                'longitude' => -84.0907,
                'flag_emoji' => '🇨🇷',
                'currencies' => ['CRC']
            ],
            [
                'name' => 'Panamá',
                'official_name' => 'República de Panamá',
                'code_iso2' => 'PA',
                'code_iso3' => 'PAN',
                'phone_code' => '+507',
                'capital' => 'Ciudad de Panamá',
                'region' => 'Americas',
                'subregion' => 'Central America',
                'latitude' => 8.5380,
                'longitude' => -80.7821,
                'flag_emoji' => '🇵🇦',
                'currencies' => ['PAB', 'USD']
            ],
            [
                'name' => 'Cuba',
                'official_name' => 'República de Cuba',
                'code_iso2' => 'CU',
                'code_iso3' => 'CUB',
                'phone_code' => '+53',
                'capital' => 'La Habana',
                'region' => 'Americas',
                'subregion' => 'Caribbean',
                'latitude' => 21.5218,
                'longitude' => -77.7812,
                'flag_emoji' => '🇨🇺',
                'currencies' => ['CUP', 'USD']
            ],
            [
                'name' => 'República Dominicana',
                'official_name' => 'República Dominicana',
                'code_iso2' => 'DO',
                'code_iso3' => 'DOM',
                'phone_code' => '+1',
                'capital' => 'Santo Domingo',
                'region' => 'Americas',
                'subregion' => 'Caribbean',
                'latitude' => 18.7357,
                'longitude' => -70.1627,
                'flag_emoji' => '🇩🇴',
                'currencies' => ['DOP']
            ],
            [
                'name' => 'Puerto Rico',
                'official_name' => 'Estado Libre Asociado de Puerto Rico',
                'code_iso2' => 'PR',
                'code_iso3' => 'PRI',
                'phone_code' => '+1',
                'capital' => 'San Juan',
                'region' => 'Americas',
                'subregion' => 'Caribbean',
                'latitude' => 18.2208,
                'longitude' => -66.5901,
                'flag_emoji' => '🇵🇷',
                'currencies' => ['USD']
            ]
        ];

        foreach ($countries as $countryData) {
            $currencies = $countryData['currencies'];
            unset($countryData['currencies']);
            
            $country = Country::create($countryData);
            
            // Asignar monedas al país
            $currencyData = [];
            foreach ($currencies as $index => $currencyCode) {
                $currency = Currency::where('code', $currencyCode)->first();
                if ($currency) {
                    $currencyData[$currency->id] = [
                        'is_primary' => $index === 0 // La primera moneda es la principal
                    ];
                }
            }
            
            if (!empty($currencyData)) {
                $country->currencies()->attach($currencyData);
            }
        }
    }
}
