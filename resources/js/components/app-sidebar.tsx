import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from '@/components/ui/sidebar';
import { type NavItem, type SharedData } from '@/types';
import { Link, usePage } from '@inertiajs/react';
import { BarChart3, CalendarDays, ClipboardList, CreditCard, LayoutGrid, PlusCircle, Search, Users } from 'lucide-react';
import AppLogo from './app-logo';

export function AppSidebar() {
    const { auth } = usePage<SharedData>().props;
    const mainNavItems: NavItem[] = [
        {
            title: 'Dashboard',
            url: '/dashboard',
            icon: LayoutGrid,
        },
        ...(auth.user.role === 'admin'
            ? [
                  {
                      title: 'Manage Workshops',
                      url: '/workshops',
                      icon: CalendarDays,
                  },
                  {
                      title: 'Manage Registrations',
                      url: '/registrations',
                      icon: ClipboardList,
                  },
                  {
                      title: 'Manage Users',
                      url: '/admin/users',
                      icon: Users,
                  },
                  {
                      title: 'Manage Payments',
                      url: '/payments',
                      icon: CreditCard,
                  },
                  {
                      title: 'View Reports',
                      url: '/admin/reports',
                      icon: BarChart3,
                  },
              ]
            : [
                  {
                      title: 'Browse Workshops',
                      url: '/workshops',
                      icon: Search,
                  },
                  {
                      title: 'Register Workshop',
                      url: '/registrations/create',
                      icon: PlusCircle,
                  },
                  {
                      title: 'My Registrations',
                      url: '/my-registrations',
                      icon: ClipboardList,
                  },
              ]),
    ];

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
                <NavMain items={mainNavItems} />
            </SidebarContent>

            <SidebarFooter>
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
