<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\UserController;
use App\Http\Controllers\RoleController;
use App\Http\Controllers\PermissionController;
use App\Http\Controllers\CountryController;
use App\Http\Controllers\CurrencyController;
use App\Http\Controllers\RaffleController;
use App\Http\Controllers\TicketController;
use App\Http\Controllers\PublicRaffleController;
use App\Http\Controllers\DrawController;

Route::get('/', function () {
    // Obtener sorteos activos con sus premios y estadísticas
    $raffles = \App\Models\Raffle::with(['prizes', 'currency', 'tickets'])
        ->where('is_active', true)
        ->where('status', 'active')
        ->withCount([
            'tickets as total_tickets_count',
            'availableTickets as available_tickets_count',
            'soldTickets as sold_tickets_count'
        ])
        ->orderBy('is_featured', 'desc')
        ->orderBy('draw_date', 'asc')
        ->get()
        ->map(function ($raffle) {
            return [
                'id' => $raffle->id,
                'title' => $raffle->title,
                'description' => $raffle->description,
                'slug' => $raffle->slug,
                'total_tickets' => $raffle->total_tickets,
                'available_tickets' => $raffle->available_tickets_count ?? $raffle->total_tickets,
                'sold_tickets' => $raffle->sold_tickets_count ?? 0,
                'ticket_price' => $raffle->ticket_price,
                'currency_code' => $raffle->currency_code,
                'currency_symbol' => $raffle->currency->symbol ?? '$',
                'draw_date' => $raffle->draw_date,
                'draw_time' => $raffle->draw_time,
                'featured_image' => $raffle->featured_image,
                'is_featured' => $raffle->is_featured,
                'status' => $raffle->status,
                'prizes' => $raffle->prizes->map(function ($prize) {
                    return [
                        'id' => $prize->id,
                        'name' => $prize->name,
                        'description' => $prize->description,
                        'value' => $prize->value,
                        'position' => $prize->position ?? 1,
                    ];
                })
            ];
        });
    
    // Obtener países activos
    $countries = \App\Models\Country::where('is_active', true)
        ->orderBy('name')
        ->get(['code_iso2', 'name', 'phone_code']);
    
    return Inertia::render('welcome', [
        'raffles' => $raffles,
        'countries' => $countries
    ]);
})->name('home');

// Página de todos los sorteos
Route::get('/sorteos', function () {
    // Obtener TODOS los sorteos activos con paginación
    $raffles = \App\Models\Raffle::with(['prizes', 'currency', 'tickets'])
        ->where('is_active', true)
        ->where('status', 'active')
        ->withCount([
            'tickets as total_tickets_count',
            'availableTickets as available_tickets_count',
            'soldTickets as sold_tickets_count'
        ])
        ->orderBy('is_featured', 'desc')
        ->orderBy('draw_date', 'asc')
        ->paginate(12); // Mostrar 12 sorteos por página
    
    // Estadísticas generales
    $stats = [
        'total_raffles' => \App\Models\Raffle::where('is_active', true)->where('status', 'active')->count(),
        'total_prizes_value' => \App\Models\Prize::sum('value') ?? 0,
        'total_tickets_available' => \App\Models\Ticket::where('status', 'available')->count(),
        'featured_raffles_count' => \App\Models\Raffle::where('is_featured', true)
            ->where('is_active', true)
            ->where('status', 'active')
            ->count()
    ];
    
    // Transformar datos para la vista
    $rafflesData = $raffles->through(function ($raffle) {
        return [
            'id' => $raffle->id,
            'title' => $raffle->title,
            'description' => $raffle->description,
            'slug' => $raffle->slug,
            'total_tickets' => $raffle->total_tickets,
            'available_tickets' => $raffle->available_tickets_count ?? $raffle->total_tickets,
            'sold_tickets' => $raffle->sold_tickets_count ?? 0,
            'ticket_price' => $raffle->ticket_price,
            'currency_code' => $raffle->currency_code,
            'currency_symbol' => $raffle->currency->symbol ?? '$',
            'draw_date' => $raffle->draw_date,
            'draw_time' => $raffle->draw_time,
            'featured_image' => $raffle->featured_image,
            'is_featured' => $raffle->is_featured,
            'status' => $raffle->status,
            'prizes' => $raffle->prizes->map(function ($prize) {
                return [
                    'id' => $prize->id,
                    'name' => $prize->name,
                    'description' => $prize->description,
                    'value' => $prize->value,
                    'position' => $prize->position ?? 1,
                ];
            })
        ];
    });
    
    // Obtener países activos
    $countries = \App\Models\Country::where('is_active', true)
        ->orderBy('name')
        ->get(['code_iso2', 'name', 'phone_code']);
    
    return Inertia::render('sorteos/index', [
        'raffles' => $rafflesData,
        'stats' => $stats,
        'countries' => $countries
    ]);
})->name('sorteos.index');

// Rutas públicas para rifas
Route::prefix('rifas')->name('public.')->group(function () {
    Route::get('/', [PublicRaffleController::class, 'index'])->name('rifas.index');
    Route::get('/{slug}', [PublicRaffleController::class, 'show'])->name('rifas.show');
    Route::get('/{raffle}/premios', [PublicRaffleController::class, 'prizesCarousel'])->name('rifas.premios');
    Route::post('/buscar-ticket', [PublicRaffleController::class, 'searchTicket'])->name('rifas.buscar-ticket');
    Route::post('/buscar-telefono', [PublicRaffleController::class, 'searchByPhone'])->name('rifas.buscar-telefono');
    Route::post('/buscar-email', [PublicRaffleController::class, 'searchByEmail'])->name('rifas.buscar-email');
    Route::post('/validar-participacion', [PublicRaffleController::class, 'validateParticipation'])->name('rifas.validar');
});

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        $stats = [
            'active_raffles' => \App\Models\Raffle::where('status', 'active')->count(),
            'total_users' => \App\Models\User::count(),
            'total_tickets_sold' => \App\Models\Ticket::where('status', 'sold')->count(),
            'total_revenue' => \App\Models\Ticket::where('status', 'sold')->sum('price_paid') ?? 0,
            'total_prizes' => \App\Models\Prize::count(),
            'recent_raffles' => \App\Models\Raffle::with('currency')->latest()->take(5)->get(),
        ];
        return Inertia::render('dashboard', ['stats' => $stats]);
    })->name('dashboard');

    // Rutas administrativas organizadas
    Route::prefix('admin')->name('admin.')->group(function () {
        
        // Gestión de Sorteos
        Route::get('raffles', function () {
            $raffles = \App\Models\Raffle::with(['currency', 'prizes', 'tickets'])
                ->withCount(['tickets as total_tickets_count', 'soldTickets as sold_tickets_count'])
                ->orderBy('created_at', 'desc')
                ->paginate(15);
            
            $stats = [
                'active_raffles' => \App\Models\Raffle::where('status', 'active')->count(),
                'total_revenue' => \App\Models\Ticket::where('status', 'sold')->sum('price_paid') ?? 0,
                'tickets_sold' => \App\Models\Ticket::where('status', 'sold')->count(),
                'next_draw_days' => \App\Models\Raffle::where('draw_date', '>=', now())
                    ->where('status', 'active')
                    ->orderBy('draw_date')
                    ->first()?->draw_date?->diffInDays(now()) ?? 0
            ];
            
            return Inertia::render('admin/raffles/index', ['raffles' => $raffles, 'stats' => $stats]);
        })->name('raffles');
        Route::get('prizes', function () {
            $prizes = \App\Models\Prize::with('raffle')->paginate(20);
            $stats = [
                'total_prizes' => \App\Models\Prize::count(),
                'total_value' => \App\Models\Prize::sum('value') ?? 0,
                'prizes_awarded' => \App\Models\Prize::whereNotNull('winner_ticket')->count(),
                'highest_prize_value' => \App\Models\Prize::max('value') ?? 0
            ];
            return Inertia::render('admin/prizes/index', ['prizes' => $prizes, 'stats' => $stats]);
        })->name('prizes');
        
        Route::get('reports', function () {
            $stats = [
                'monthly_sales' => \App\Models\Ticket::whereMonth('created_at', now()->month)
                    ->where('status', 'sold')
                    ->sum('price_paid') ?? 0,
                'active_users' => \App\Models\User::whereDate('last_login_at', '>=', now()->subDays(30))->count() ?: \App\Models\User::count(),
                'conversion_rate' => \App\Models\Raffle::count() > 0 ? 
                    round((\App\Models\Ticket::where('status', 'sold')->count() / \App\Models\Ticket::count()) * 100, 1) : 0,
                'active_raffles' => \App\Models\Raffle::where('status', 'active')->count(),
                'total_tickets_sold' => \App\Models\Ticket::where('status', 'sold')->count(),
                'total_revenue' => \App\Models\Ticket::where('status', 'sold')->sum('price_paid') ?? 0,
                'raffles_list' => \App\Models\Raffle::select('id', 'title', 'slug')->where('is_active', true)->get()
            ];
            return Inertia::render('admin/reports/index', ['stats' => $stats]);
        })->name('reports');
        
        // Administración
        Route::get('users', function () {
            $users = \App\Models\User::with('roles')->paginate(15);
            $stats = [
                'total_users' => \App\Models\User::count(),
                'active_users' => \App\Models\User::whereDate('last_login_at', '>=', now()->subDays(30))->count(),
                'new_users_this_month' => \App\Models\User::whereMonth('created_at', now()->month)->count()
            ];
            return Inertia::render('admin/users/index', ['users' => $users, 'stats' => $stats]);
        })->name('users');
        
        Route::get('roles', function () {
            $roles = \App\Models\Role::withCount('users')->paginate(15);
            $stats = [
                'total_roles' => \App\Models\Role::count(),
                'total_permissions' => \App\Models\Permission::count()
            ];
            return Inertia::render('admin/roles/index', ['roles' => $roles, 'stats' => $stats]);
        })->name('roles');
        
        Route::get('permissions', function () {
            $permissions = \App\Models\Permission::paginate(15);
            $stats = [
                'total_permissions' => \App\Models\Permission::count(),
                'total_roles' => \App\Models\Role::count()
            ];
            return Inertia::render('admin/permissions/index', ['permissions' => $permissions, 'stats' => $stats]);
        })->name('permissions');
        
        Route::get('settings', function () {
            return Inertia::render('admin/settings/index');
        })->name('settings');
        
        // Sistema
        Route::get('countries', [CountryController::class, 'index'])->name('countries');
        Route::get('currencies', [CurrencyController::class, 'index'])->name('currencies');
    });

    // Rutas originales para compatibilidad (mantenemos las existentes por si acaso)
    Route::middleware(['permission:users.view'])->group(function () {
        Route::resource('users', UserController::class);
    });
    
    Route::middleware(['permission:roles.view'])->group(function () {
        Route::resource('roles', RoleController::class);
    });
    
    Route::middleware(['permission:permissions.view'])->group(function () {
        Route::resource('permissions', PermissionController::class);
    });

    // Rutas para países y monedas
    Route::resource('countries', CountryController::class);
    Route::resource('currencies', CurrencyController::class);

    // Rutas para rifas y tickets
    Route::resource('raffles', RaffleController::class);
    Route::resource('tickets', TicketController::class);
    Route::post('raffles/{raffle}/toggle-status', [RaffleController::class, 'toggleStatus'])->name('raffles.toggle-status');

    // Rutas para sorteos
    Route::prefix('sorteos')->name('draws.')->group(function () {
        Route::get('/{raffle}', [DrawController::class, 'show'])->name('show');
        Route::post('/{raffle}/iniciar', [DrawController::class, 'start'])->name('start');
        Route::post('/{raffle}/premio/{prize}', [DrawController::class, 'drawPrize'])->name('prize');
        Route::post('/{raffle}/finalizar', [DrawController::class, 'finish'])->name('finish');
        Route::get('/{raffle}/lista', [DrawController::class, 'getDrawList'])->name('list');
        Route::post('/{raffle}/barajar', [DrawController::class, 'shuffle'])->name('shuffle');
    });
});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
