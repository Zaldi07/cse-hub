import { Link, usePage } from '@inertiajs/react';
import {
    Award,
    Briefcase,
    CheckSquare,
    Database,
    FolderKanban,
    Globe,
    LayoutGrid,
    Users,
} from 'lucide-react';
import { CseBrand } from '@/components/cse/brand-mark';
import { NavFooter } from '@/components/nav-footer';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { dashboard, home } from '@/routes';
import admin from '@/routes/admin';
import dosen from '@/routes/dosen';
import works from '@/routes/works';
import type { NavItem } from '@/types';

const footerNavItems: NavItem[] = [
    {
        title: 'Katalog Publik',
        href: works.index(),
        icon: FolderKanban,
    },
    {
        title: 'Beranda CSE.hub',
        href: home(),
        icon: Globe,
    },
];

export function AppSidebar() {
    const { auth } = usePage().props;
    const role = auth.user?.role;

    const mainNavItems: NavItem[] =
        role === 'admin'
            ? [
                  {
                      title: 'Dashboard Statistik',
                      href: admin.dashboard(),
                      icon: LayoutGrid,
                  },
                  {
                      title: 'Verifikasi Akreditasi',
                      href: admin.accreditation.index(),
                      icon: Award,
                  },
                  {
                      title: 'Persetujuan Karya',
                      href: dosen.curations.index(),
                      icon: CheckSquare,
                  },
                  {
                      title: 'Master Data',
                      href: admin.master.index(),
                      icon: Database,
                  },
                  {
                      title: 'Kelola Lowongan',
                      href: dosen.opportunities.index(),
                      icon: Briefcase,
                  },
              ]
            : role === 'dosen'
              ? [
                    {
                        title: 'Dashboard Dosen',
                        href: dosen.dashboard(),
                        icon: LayoutGrid,
                    },
                    {
                        title: 'Persetujuan Karya',
                        href: dosen.curations.index(),
                        icon: CheckSquare,
                    },
                    {
                        title: 'Talent Hub Riset',
                        href: dosen.talent.index(),
                        icon: Users,
                    },
                    {
                        title: 'Lowongan Asprak',
                        href: dosen.opportunities.index(),
                        icon: Briefcase,
                    },
                ]
              : [
                    {
                        title: 'Dashboard',
                        href: dashboard(),
                        icon: LayoutGrid,
                    },
                ];

    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href={dashboard()} prefetch>
                                <CseBrand className="h-6" />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={mainNavItems} />
            </SidebarContent>

            <SidebarFooter>
                <NavFooter items={footerNavItems} className="mt-auto" />
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
