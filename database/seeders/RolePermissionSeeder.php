<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Role;
use App\Models\Permission;

class RolePermissionSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Crear permisos básicos
        $permissions = [
            // Usuarios
            ['name' => 'users.view', 'display_name' => 'Ver usuarios', 'description' => 'Permite ver la lista de usuarios'],
            ['name' => 'users.create', 'display_name' => 'Crear usuarios', 'description' => 'Permite crear nuevos usuarios'],
            ['name' => 'users.edit', 'display_name' => 'Editar usuarios', 'description' => 'Permite editar usuarios existentes'],
            ['name' => 'users.delete', 'display_name' => 'Eliminar usuarios', 'description' => 'Permite eliminar usuarios'],
            
            // Roles
            ['name' => 'roles.view', 'display_name' => 'Ver roles', 'description' => 'Permite ver la lista de roles'],
            ['name' => 'roles.create', 'display_name' => 'Crear roles', 'description' => 'Permite crear nuevos roles'],
            ['name' => 'roles.edit', 'display_name' => 'Editar roles', 'description' => 'Permite editar roles existentes'],
            ['name' => 'roles.delete', 'display_name' => 'Eliminar roles', 'description' => 'Permite eliminar roles'],
            
            // Permisos
            ['name' => 'permissions.view', 'display_name' => 'Ver permisos', 'description' => 'Permite ver la lista de permisos'],
            ['name' => 'permissions.assign', 'display_name' => 'Asignar permisos', 'description' => 'Permite asignar permisos a roles'],
            
            // Dashboard
            ['name' => 'dashboard.view', 'display_name' => 'Ver dashboard', 'description' => 'Permite acceder al dashboard'],
            
            // Configuración
            ['name' => 'settings.view', 'display_name' => 'Ver configuración', 'description' => 'Permite ver la configuración del sistema'],
            ['name' => 'settings.edit', 'display_name' => 'Editar configuración', 'description' => 'Permite editar la configuración del sistema'],
        ];

        foreach ($permissions as $permission) {
            Permission::create($permission);
        }

        // Crear roles
        $adminRole = Role::create([
            'name' => 'admin',
            'display_name' => 'Administrador',
            'description' => 'Rol con acceso completo al sistema',
            'is_active' => true,
        ]);

        $clientRole = Role::create([
            'name' => 'cliente',
            'display_name' => 'Cliente',
            'description' => 'Rol para clientes del sistema',
            'is_active' => true,
        ]);

        // Asignar todos los permisos al rol admin
        $adminRole->assignPermissions(Permission::pluck('id')->toArray());

        // Asignar permisos básicos al rol cliente
        $clientPermissions = Permission::whereIn('name', [
            'dashboard.view',
            'settings.view'
        ])->pluck('id')->toArray();
        
        $clientRole->assignPermissions($clientPermissions);
    }
}
