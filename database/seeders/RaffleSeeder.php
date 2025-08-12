<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Raffle;
use App\Models\Prize;
use App\Models\PrizeImage;
use Carbon\Carbon;

class RaffleSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Crear rifa de ejemplo: Auto 0km
        $raffle1 = Raffle::create([
            'title' => 'Auto 0km - Toyota Corolla',
            'description' => '¡Participa por un Toyota Corolla 0km! Este vehículo incluye todas las garantías de fábrica y viene completamente equipado.',
            'slug' => 'auto-0km-toyota-corolla',
            'total_tickets' => 1000,
            'ticket_price' => 25.00,
            'currency_code' => 'USD',
            'draw_date' => Carbon::now()->addDays(30),
            'draw_time' => '20:00:00',
            'status' => 'active',
            'is_featured' => true,
            'is_active' => true,
        ]);

        // Crear premios para la rifa del auto
        $prize1 = Prize::create([
            'raffle_id' => $raffle1->id,
            'name' => 'Toyota Corolla 0km',
            'description' => 'Toyota Corolla 2024, color blanco, completamente equipado con aire acondicionado, dirección asistida, frenos ABS y airbags.',
            'position' => 1,
            'value' => 25000.00,
            'currency_code' => 'USD',
            'is_active' => true,
        ]);

        // Crear rifa de ejemplo: Casa de Playa
        $raffle2 = Raffle::create([
            'title' => 'Casa de Playa en Cancún',
            'description' => '¡Gana una hermosa casa de playa en Cancún! Ubicada a solo 100 metros del mar, con vista panorámica y todas las comodidades.',
            'slug' => 'casa-playa-cancun',
            'total_tickets' => 500,
            'ticket_price' => 100.00,
            'currency_code' => 'USD',
            'draw_date' => Carbon::now()->addDays(45),
            'draw_time' => '19:00:00',
            'status' => 'active',
            'is_featured' => true,
            'is_active' => true,
        ]);

        // Crear premios para la rifa de la casa
        $prize2 = Prize::create([
            'raffle_id' => $raffle2->id,
            'name' => 'Casa de Playa en Cancún',
            'description' => 'Casa de 3 habitaciones, 2 baños, cocina equipada, terraza con vista al mar, estacionamiento privado.',
            'position' => 1,
            'value' => 150000.00,
            'currency_code' => 'USD',
            'is_active' => true,
        ]);

        // Crear rifa de ejemplo: iPhone 15 Pro
        $raffle3 = Raffle::create([
            'title' => 'iPhone 15 Pro Max 256GB',
            'description' => '¡Participa por el último iPhone! El iPhone 15 Pro Max con 256GB de almacenamiento, en color natural titanium.',
            'slug' => 'iphone-15-pro-max',
            'total_tickets' => 200,
            'ticket_price' => 10.00,
            'currency_code' => 'USD',
            'draw_date' => Carbon::now()->addDays(15),
            'draw_time' => '21:00:00',
            'status' => 'active',
            'is_featured' => false,
            'is_active' => true,
        ]);

        // Crear premios para la rifa del iPhone
        $prize3 = Prize::create([
            'raffle_id' => $raffle3->id,
            'name' => 'iPhone 15 Pro Max 256GB',
            'description' => 'iPhone 15 Pro Max en color natural titanium, con 256GB de almacenamiento, incluye cargador y funda protectora.',
            'position' => 1,
            'value' => 1199.00,
            'currency_code' => 'USD',
            'is_active' => true,
        ]);

        // Crear rifa de ejemplo: Viaje a Europa
        $raffle4 = Raffle::create([
            'title' => 'Viaje a Europa - 10 Días',
            'description' => '¡Gana un viaje de 10 días a Europa! Incluye vuelos, hoteles 4 estrellas, tours guiados y seguro de viaje.',
            'slug' => 'viaje-europa-10-dias',
            'total_tickets' => 300,
            'ticket_price' => 50.00,
            'currency_code' => 'USD',
            'draw_date' => Carbon::now()->addDays(60),
            'draw_time' => '18:00:00',
            'status' => 'active',
            'is_featured' => true,
            'is_active' => true,
        ]);

        // Crear premios para la rifa del viaje
        $prize4 = Prize::create([
            'raffle_id' => $raffle4->id,
            'name' => 'Viaje a Europa - 10 Días',
            'description' => 'Viaje de 10 días incluyendo París, Roma, Florencia y Venecia. Incluye vuelos, hoteles, tours y seguro.',
            'position' => 1,
            'value' => 3500.00,
            'currency_code' => 'USD',
            'is_active' => true,
        ]);

        // Crear rifa de ejemplo: Moto Harley Davidson
        $raffle5 = Raffle::create([
            'title' => 'Moto Harley Davidson Sportster',
            'description' => '¡Participa por una Harley Davidson Sportster! La moto de los sueños con sonido característico y estilo único.',
            'slug' => 'moto-harley-davidson-sportster',
            'total_tickets' => 800,
            'ticket_price' => 30.00,
            'currency_code' => 'USD',
            'draw_date' => Carbon::now()->addDays(40),
            'draw_time' => '20:30:00',
            'status' => 'active',
            'is_featured' => false,
            'is_active' => true,
        ]);

        // Crear premios para la rifa de la moto
        $prize5 = Prize::create([
            'raffle_id' => $raffle5->id,
            'name' => 'Harley Davidson Sportster',
            'description' => 'Harley Davidson Sportster 883cc, color negro mate, incluye casco, guantes y seguro por 1 año.',
            'position' => 1,
            'value' => 12000.00,
            'currency_code' => 'USD',
            'is_active' => true,
        ]);

        // Crear rifa de ejemplo: Dinero en Efectivo
        $raffle6 = Raffle::create([
            'title' => 'Dinero en Efectivo - $50,000',
            'description' => '¡Gana $50,000 en efectivo! La rifa más simple y directa. El ganador recibe el dinero en su cuenta bancaria.',
            'slug' => 'dinero-efectivo-50000',
            'total_tickets' => 1000,
            'ticket_price' => 20.00,
            'currency_code' => 'USD',
            'draw_date' => Carbon::now()->addDays(20),
            'draw_time' => '22:00:00',
            'status' => 'active',
            'is_featured' => true,
            'is_active' => true,
        ]);

        // Crear premios para la rifa del dinero
        $prize6 = Prize::create([
            'raffle_id' => $raffle6->id,
            'name' => 'Dinero en Efectivo',
            'description' => '$50,000 USD en efectivo, transferidos directamente a la cuenta bancaria del ganador.',
            'position' => 1,
            'value' => 50000.00,
            'currency_code' => 'USD',
            'is_active' => true,
        ]);

        // Crear rifa de ejemplo: Consola PlayStation 5
        $raffle7 = Raffle::create([
            'title' => 'PlayStation 5 + 5 Juegos',
            'description' => '¡Participa por una PlayStation 5! Incluye la consola, 2 controles DualSense y 5 juegos de los más populares.',
            'slug' => 'playstation-5-5-juegos',
            'total_tickets' => 150,
            'ticket_price' => 15.00,
            'currency_code' => 'USD',
            'draw_date' => Carbon::now()->addDays(25),
            'draw_time' => '19:30:00',
            'status' => 'active',
            'is_featured' => false,
            'is_active' => true,
        ]);

        // Crear premios para la rifa de la PlayStation
        $prize7 = Prize::create([
            'raffle_id' => $raffle7->id,
            'name' => 'PlayStation 5 + 5 Juegos',
            'description' => 'PS5 con 2 controles DualSense, 5 juegos populares, auriculares 3D y suscripción PS Plus por 3 meses.',
            'position' => 1,
            'value' => 800.00,
            'currency_code' => 'USD',
            'is_active' => true,
        ]);

        // Crear rifa de ejemplo: Reloj Rolex
        $raffle8 = Raffle::create([
            'title' => 'Reloj Rolex Submariner',
            'description' => '¡Gana un Rolex Submariner! El reloj más codiciado del mundo, símbolo de elegancia y prestigio.',
            'slug' => 'reloj-rolex-submariner',
            'total_tickets' => 1000,
            'ticket_price' => 75.00,
            'currency_code' => 'USD',
            'draw_date' => Carbon::now()->addDays(90),
            'draw_time' => '21:00:00',
            'status' => 'active',
            'is_featured' => true,
            'is_active' => true,
        ]);

        // Crear premios para la rifa del Rolex
        $prize8 = Prize::create([
            'raffle_id' => $raffle8->id,
            'name' => 'Reloj Rolex Submariner',
            'description' => 'Rolex Submariner Date en acero inoxidable, con certificado de autenticidad y caja original.',
            'position' => 1,
            'value' => 15000.00,
            'currency_code' => 'USD',
            'is_active' => true,
        ]);

        // Crear tickets para todas las rifas
        $this->command->info('Creando tickets para todas las rifas...');
        
        Raffle::all()->each(function ($raffle) {
            $raffle->createTickets();
            $this->command->info("Tickets creados para: {$raffle->title}");
        });

        $this->command->info('Rifas de ejemplo creadas exitosamente!');
        $this->command->info('Total de tickets creados: ' . \App\Models\Ticket::count());
    }
}
