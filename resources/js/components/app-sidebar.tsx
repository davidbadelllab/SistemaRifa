import { NavFooter } from '@/components/nav-footer';
import { NavMain } from '@/components/nav-main';
import { NavGroups } from '@/components/nav-groups';
import { NavUser } from '@/components/nav-user';
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from '@/components/ui/sidebar';
import { type NavItem } from '@/types';
import { Link } from '@inertiajs/react';
import { LayoutGrid, Users, Shield, Key, Ticket, Gift, Settings, BarChart3, Globe, Coins } from 'lucide-react';
import AppLogo from './app-logo';

const mainNavItems: NavItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
        icon: LayoutGrid,
    },
];

const raffleNavItems: NavItem[] = [
    {
        title: 'Sorteos',
        href: '/admin/raffles',
        icon: Ticket,
    },
    {
        title: 'Premios',
        href: '/admin/prizes',
        icon: Gift,
    },
    {
        title: 'Reportes',
        href: '/admin/reports',
        icon: BarChart3,
    },
];

const adminNavItems: NavItem[] = [
    {
        title: 'Usuarios',
        href: '/admin/users',
        icon: Users,
    },
    {
        title: 'Roles',
        href: '/admin/roles',
        icon: Shield,
    },
    {
        title: 'Permisos',
        href: '/admin/permissions',
        icon: Key,
    },
    {
        title: 'Configuración',
        href: '/admin/settings',
        icon: Settings,
    },
];

const systemNavItems: NavItem[] = [
    {
        title: 'Países',
        href: '/admin/countries',
        icon: Globe,
    },
    {
        title: 'Monedas',
        href: '/admin/currencies',
        icon: Coins,
    },
];

// Organized navigation groups
const navigationGroups = [
    {
        title: 'Principal',
        items: mainNavItems,
    },
    {
        title: 'Gestión de Sorteos',
        items: raffleNavItems,
    },
    {
        title: 'Administración',
        items: adminNavItems,
    },
    {
        title: 'Sistema',
        items: systemNavItems,
    },
];

const footerNavItems: NavItem[] = [
    // Footer navigation items removed - not needed for admin panel
];

export function AppSidebar() {
    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href="/dashboard" prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavGroups groups={navigationGroups} />
            </SidebarContent>

            <SidebarFooter>
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
