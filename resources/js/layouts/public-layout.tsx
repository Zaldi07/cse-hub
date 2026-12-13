import { Link, router, usePage } from '@inertiajs/react';
import {
    Bell,
    CheckCircle2,
    LogOut,
    Menu,
    Moon,
    Settings,
    Sun,
    XCircle,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { CseBrand } from '@/components/cse/brand-mark';
import { FlashToaster } from '@/components/cse/flash-toaster';
import { PublicFooter } from '@/components/cse/public-footer';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from '@/components/ui/sheet';
import { useAppearance } from '@/hooks/use-appearance';
import { cn } from '@/lib/utils';
import { dashboard, home, login, logout, register } from '@/routes';
import notificationsRoutes from '@/routes/notifications';
import opportunities from '@/routes/opportunities';
import profile, { edit as editProfileSettings } from '@/routes/profile';
import talent from '@/routes/talent';
import works from '@/routes/works';

const heroNavLinks = [
    { label: 'Beranda', href: '#beranda' },
    { label: 'Karya', href: '#karya' },
    { label: 'Dampak', href: '#dampak' },
    { label: 'Talenta', href: '#talenta' },
    { label: 'Lowongan', href: '#lowongan' },
] as const;

const portalNavLinks = [
    { label: 'Beranda', href: home.url() },
    { label: 'Karya', href: works.index.url() },
    { label: 'Talent Hub', href: talent.index.url() },
    { label: 'Lowongan', href: opportunities.index.url() },
] as const;

type PublicLayoutProps = {
    children: ReactNode;
};

export default function PublicLayout({ children }: PublicLayoutProps) {
    const page = usePage();
    const { auth, notifications } = page.props;
    const hasHero = page.component === 'welcome';
    const { resolvedAppearance, updateAppearance } = useAppearance();
    const [activeSection, setActiveSection] = useState<string>('#beranda');
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [isWithinHero, setIsWithinHero] = useState<boolean>(true);
    const isOverHero = hasHero && isWithinHero;
    const isMahasiswa = auth.user?.role === 'mahasiswa';
    const isPortalPage = !hasHero;

    useEffect(() => {
        if (!hasHero) {
            return;
        }

        const updateNavbarSurface = (): void => {
            const heroEl = document.getElementById('beranda');
            setIsWithinHero(
                heroEl ? heroEl.getBoundingClientRect().bottom > 64 : false,
            );
        };

        const frameId = window.requestAnimationFrame(updateNavbarSurface);
        window.addEventListener('scroll', updateNavbarSurface, {
            passive: true,
        });
        window.addEventListener('resize', updateNavbarSurface, {
            passive: true,
        });

        return () => {
            window.cancelAnimationFrame(frameId);
            window.removeEventListener('scroll', updateNavbarSurface);
            window.removeEventListener('resize', updateNavbarSurface);
        };
    }, [hasHero]);

    useEffect(() => {
        if (typeof IntersectionObserver === 'undefined') {
            return;
        }

        const sectionIds = [
            'beranda',
            'karya',
            'dampak',
            'talenta',
            'lowongan',
        ];
        const elements = sectionIds
            .map((id) => document.getElementById(id))
            .filter((el): el is HTMLElement => el !== null);

        if (elements.length === 0) {
            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries.find((entry) => entry.isIntersecting);
                if (visible?.target.id) {
                    setActiveSection(`#${visible.target.id}`);
                }
            },
            { rootMargin: '-35% 0px -55% 0px' },
        );

        for (const el of elements) {
            observer.observe(el);
        }

        return () => {
            observer.disconnect();
        };
    }, []);

    const toggleTheme = (): void => {
        updateAppearance(resolvedAppearance === 'dark' ? 'light' : 'dark');
    };

    return (
        <div className="min-h-screen bg-background text-foreground">
            <FlashToaster />
            <header
                className={cn(
                    'z-40 border-b transition-[background-color,border-color,color,backdrop-filter] duration-300',
                    hasHero ? 'fixed inset-x-0 top-0' : 'sticky top-0',
                    isOverHero
                        ? 'border-transparent bg-transparent text-white'
                        : 'border-border bg-background/95 text-foreground backdrop-blur supports-[backdrop-filter]:bg-background/85',
                )}
            >
                <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-6 md:grid md:grid-cols-[1fr_auto_1fr] lg:px-10">
                    <Link
                        href={home()}
                        className="justify-self-start rounded-md focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                    >
                        <CseBrand inverted={isOverHero} />
                    </Link>

                    <nav
                        aria-label="Navigasi utama"
                        className="hidden items-center justify-center gap-1 justify-self-center md:flex lg:gap-2"
                    >
                        {hasHero
                            ? heroNavLinks.map((item) => {
                                  const isActive = activeSection === item.href;

                                  return (
                                      <a
                                          key={item.href}
                                          href={item.href}
                                          onClick={() =>
                                              setActiveSection(item.href)
                                          }
                                          className={cn(
                                              'relative rounded-md px-3 py-1.5 text-[13px] whitespace-nowrap transition-colors lg:px-4',
                                              isActive
                                                  ? isOverHero
                                                      ? 'font-semibold text-white'
                                                      : 'font-semibold text-foreground'
                                                  : isOverHero
                                                    ? 'text-white/80 hover:text-white'
                                                    : 'text-muted-foreground hover:text-foreground',
                                          )}
                                      >
                                          {item.label}
                                          {isActive && (
                                              <span
                                                  aria-hidden="true"
                                                  className={cn(
                                                      'absolute inset-x-3 bottom-0 h-[1.5px] transition-colors lg:inset-x-4',
                                                      isOverHero
                                                          ? 'bg-white'
                                                          : 'bg-foreground',
                                                  )}
                                              />
                                          )}
                                      </a>
                                  );
                              })
                            : portalNavLinks.map((item) => {
                                  const isActive =
                                      item.href === '/'
                                          ? page.url === '/'
                                          : page.url.startsWith(item.href);

                                  return (
                                      <Link
                                          key={item.href}
                                          href={item.href}
                                          className={cn(
                                              'relative rounded-md px-3 py-1.5 text-[13px] whitespace-nowrap transition-colors lg:px-4',
                                              isActive
                                                  ? 'font-semibold text-foreground'
                                                  : 'text-muted-foreground hover:text-foreground',
                                          )}
                                      >
                                          {item.label}
                                          {isActive && (
                                              <span
                                                  aria-hidden="true"
                                                  className="absolute inset-x-3 bottom-0 h-[1.5px] bg-foreground lg:inset-x-4"
                                              />
                                          )}
                                      </Link>
                                  );
                              })}
                    </nav>

                    <div className="flex items-center gap-2 justify-self-end sm:gap-3">
                        <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            onClick={toggleTheme}
                            aria-label={
                                resolvedAppearance === 'dark'
                                    ? 'Aktifkan mode terang'
                                    : 'Aktifkan mode gelap'
                            }
                            className={cn(
                                'rounded-full transition-colors',
                                isOverHero
                                    ? 'text-white/85 hover:bg-white/15 hover:text-white'
                                    : 'text-muted-foreground hover:text-foreground',
                            )}
                        >
                            {resolvedAppearance === 'dark' ? (
                                <Sun className="size-4" />
                            ) : (
                                <Moon className="size-4" />
                            )}
                        </Button>

                        {auth.user ? (
                            <div className="hidden items-center gap-1.5 sm:flex">
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button
                                            type="button"
                                            variant="ghost"
                                            size="icon"
                                            aria-label="Notifikasi"
                                            className={cn(
                                                'relative rounded-full transition-colors',
                                                isOverHero
                                                    ? 'text-white/85 hover:bg-white/15 hover:text-white'
                                                    : 'text-muted-foreground hover:text-foreground',
                                            )}
                                        >
                                            <Bell className="size-4" />
                                            {(notifications?.unreadCount ?? 0) >
                                            0 ? (
                                                <span
                                                    aria-hidden="true"
                                                    className="absolute top-2 right-2 size-2 rounded-full bg-primary ring-2 ring-background"
                                                />
                                            ) : null}
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent
                                        align="end"
                                        className="w-80 p-0"
                                    >
                                        <div className="flex items-center justify-between border-b border-border px-4 py-3">
                                            <span className="text-xs font-semibold text-foreground">
                                                Notifikasi
                                            </span>
                                            {(notifications?.unreadCount ?? 0) >
                                            0 ? (
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        router.post(
                                                            notificationsRoutes.readAll.url(),
                                                        )
                                                    }
                                                    className="cursor-pointer text-[11px] font-medium text-primary hover:underline"
                                                >
                                                    Tandai dibaca
                                                </button>
                                            ) : null}
                                        </div>

                                        <div className="max-h-80 overflow-y-auto">
                                            {(notifications?.items.length ??
                                                0) === 0 ? (
                                                <p className="px-4 py-8 text-center text-xs text-muted-foreground">
                                                    Belum ada notifikasi baru.
                                                </p>
                                            ) : (
                                                notifications?.items.map(
                                                    (item) => {
                                                        const isApproved =
                                                            item.data.status ===
                                                            'approved';

                                                        return (
                                                            <button
                                                                key={item.id}
                                                                type="button"
                                                                onClick={() =>
                                                                    router.post(
                                                                        notificationsRoutes.read.url(
                                                                            item.id,
                                                                        ),
                                                                    )
                                                                }
                                                                className={cn(
                                                                    'flex w-full cursor-pointer items-start gap-3 border-b border-border/60 px-4 py-3 text-left transition-colors last:border-b-0 hover:bg-muted/50',
                                                                    !item.read_at &&
                                                                        'bg-primary/[0.04]',
                                                                )}
                                                            >
                                                                <span
                                                                    className={cn(
                                                                        'mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full',
                                                                        isApproved
                                                                            ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                                                                            : 'bg-destructive/15 text-destructive',
                                                                    )}
                                                                >
                                                                    {isApproved ? (
                                                                        <CheckCircle2 className="size-3.5" />
                                                                    ) : (
                                                                        <XCircle className="size-3.5" />
                                                                    )}
                                                                </span>
                                                                <div className="min-w-0 flex-1">
                                                                    <p className="text-xs font-semibold text-foreground">
                                                                        {
                                                                            item
                                                                                .data
                                                                                .title
                                                                        }
                                                                    </p>
                                                                    <p className="mt-0.5 line-clamp-2 text-[11px] leading-relaxed text-muted-foreground">
                                                                        {
                                                                            item
                                                                                .data
                                                                                .message
                                                                        }
                                                                    </p>
                                                                    <p className="mt-1 text-[10px] text-muted-foreground/80">
                                                                        {
                                                                            item.created_at_human
                                                                        }
                                                                    </p>
                                                                </div>
                                                                {!item.read_at ? (
                                                                    <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" />
                                                                ) : null}
                                                            </button>
                                                        );
                                                    },
                                                )
                                            )}
                                        </div>
                                    </DropdownMenuContent>
                                </DropdownMenu>

                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <button
                                            type="button"
                                            aria-label="Menu akun"
                                            className="relative ml-1 cursor-pointer rounded-full focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                                        >
                                            <Avatar className="size-9 border border-border/70">
                                                <AvatarImage
                                                    src={
                                                        auth.user.avatar ??
                                                        undefined
                                                    }
                                                    alt={auth.user.name}
                                                />
                                                <AvatarFallback className="text-xs font-semibold">
                                                    {auth.user.name
                                                        .slice(0, 2)
                                                        .toUpperCase()}
                                                </AvatarFallback>
                                            </Avatar>
                                            <span
                                                aria-hidden="true"
                                                className="absolute right-0 bottom-0 size-2.5 rounded-full bg-emerald-500 ring-2 ring-background"
                                            />
                                        </button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent
                                        align="end"
                                        className="w-60 rounded-2xl p-2"
                                    >
                                        <div className="flex flex-col items-center px-3 pt-3 pb-4 text-center">
                                            <div className="relative">
                                                <Avatar className="size-12 border border-border">
                                                    <AvatarImage
                                                        src={
                                                            auth.user.avatar ??
                                                            undefined
                                                        }
                                                        alt={auth.user.name}
                                                    />
                                                    <AvatarFallback className="text-sm font-semibold">
                                                        {auth.user.name
                                                            .slice(0, 2)
                                                            .toUpperCase()}
                                                    </AvatarFallback>
                                                </Avatar>
                                                <span
                                                    aria-hidden="true"
                                                    className="absolute right-0 bottom-0 size-3 rounded-full bg-emerald-500 ring-2 ring-popover"
                                                />
                                            </div>
                                            <p className="mt-2.5 text-sm font-semibold text-foreground">
                                                {auth.user.name}
                                            </p>
                                        </div>

                                        <DropdownMenuItem
                                            asChild
                                            className="cursor-pointer rounded-lg px-3 py-2 text-sm"
                                        >
                                            <Link
                                                href={
                                                    isMahasiswa
                                                        ? profile.me()
                                                        : auth.user.role ===
                                                            'umum'
                                                          ? works.index()
                                                          : dashboard()
                                                }
                                            >
                                                {isMahasiswa
                                                    ? 'Profil Portofolio'
                                                    : auth.user.role === 'umum'
                                                      ? 'Katalog Karya'
                                                      : 'Dashboard'}
                                            </Link>
                                        </DropdownMenuItem>
                                        <DropdownMenuItem
                                            asChild
                                            className="cursor-pointer rounded-lg px-3 py-2 text-sm"
                                        >
                                            <Link href={editProfileSettings()}>
                                                <Settings className="mr-2 size-4 text-muted-foreground" />
                                                Pengaturan
                                            </Link>
                                        </DropdownMenuItem>
                                        <DropdownMenuSeparator className="my-1.5" />
                                        <DropdownMenuItem
                                            onClick={() =>
                                                router.post(logout.url())
                                            }
                                            className="cursor-pointer rounded-lg px-3 py-2 text-sm text-destructive focus:text-destructive"
                                        >
                                            <LogOut className="mr-2 size-4" />
                                            Keluar
                                        </DropdownMenuItem>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </div>
                        ) : (
                            <div className="hidden items-center gap-2 sm:flex">
                                <Button
                                    asChild
                                    variant="ghost"
                                    className={cn(
                                        'rounded-full px-4 text-[13px] transition-colors',
                                        isOverHero
                                            ? 'text-white/85 hover:bg-white/15 hover:text-white'
                                            : 'text-muted-foreground hover:text-foreground',
                                    )}
                                >
                                    <Link href={login()}>Masuk</Link>
                                </Button>
                                <Button
                                    asChild
                                    className={cn(
                                        'rounded-full px-5 text-[13px] font-semibold transition-colors',
                                        isOverHero &&
                                            'bg-white text-zinc-950 hover:bg-white/90',
                                    )}
                                >
                                    <Link href={register()}>Daftar</Link>
                                </Button>
                            </div>
                        )}

                        <Sheet
                            open={mobileMenuOpen}
                            onOpenChange={setMobileMenuOpen}
                        >
                            <SheetTrigger asChild>
                                <Button
                                    type="button"
                                    variant="outline"
                                    size="icon"
                                    aria-label="Buka menu navigasi"
                                    className={cn(
                                        'rounded-full transition-colors md:hidden',
                                        isOverHero &&
                                            'border-white/30 bg-white/10 text-white hover:bg-white/20 hover:text-white',
                                    )}
                                >
                                    <Menu className="size-4" />
                                </Button>
                            </SheetTrigger>
                            <SheetContent side="right" className="w-72">
                                <SheetHeader className="border-b border-border pb-4 text-left">
                                    <SheetTitle>
                                        <CseBrand />
                                    </SheetTitle>
                                </SheetHeader>
                                <div className="flex flex-col gap-6 p-4">
                                    <nav
                                        aria-label="Navigasi seluler"
                                        className="flex flex-col gap-1"
                                    >
                                        {(isPortalPage
                                            ? portalNavLinks
                                            : heroNavLinks
                                        ).map((item) => {
                                            const isActive = isPortalPage
                                                ? item.href === '/'
                                                    ? page.url === '/'
                                                    : page.url.startsWith(
                                                          item.href,
                                                      )
                                                : activeSection === item.href;

                                            return isPortalPage ? (
                                                <Link
                                                    key={item.href}
                                                    href={item.href}
                                                    onClick={() =>
                                                        setMobileMenuOpen(false)
                                                    }
                                                    className={cn(
                                                        'rounded-md px-3 py-2 text-sm transition-colors',
                                                        isActive
                                                            ? 'bg-secondary font-semibold text-foreground'
                                                            : 'text-muted-foreground hover:bg-secondary/60 hover:text-foreground',
                                                    )}
                                                >
                                                    {item.label}
                                                </Link>
                                            ) : (
                                                <a
                                                    key={item.href}
                                                    href={item.href}
                                                    onClick={() => {
                                                        setActiveSection(
                                                            item.href,
                                                        );
                                                        setMobileMenuOpen(
                                                            false,
                                                        );
                                                    }}
                                                    className={cn(
                                                        'rounded-md px-3 py-2 text-sm transition-colors',
                                                        isActive
                                                            ? 'bg-secondary font-semibold text-foreground'
                                                            : 'text-muted-foreground hover:bg-secondary/60 hover:text-foreground',
                                                    )}
                                                >
                                                    {item.label}
                                                </a>
                                            );
                                        })}
                                    </nav>

                                    <div className="flex flex-col gap-2 border-t border-border pt-4">
                                        {auth.user ? (
                                            <>
                                                <Button
                                                    asChild
                                                    className="w-full rounded-full"
                                                >
                                                    <Link
                                                        href={
                                                            isMahasiswa
                                                                ? profile.me()
                                                                : dashboard()
                                                        }
                                                    >
                                                        {isMahasiswa
                                                            ? 'Profil Saya'
                                                            : 'Dashboard'}
                                                    </Link>
                                                </Button>
                                                <Button
                                                    type="button"
                                                    variant="outline"
                                                    className="w-full rounded-full"
                                                    onClick={() =>
                                                        router.post(
                                                            logout.url(),
                                                        )
                                                    }
                                                >
                                                    Keluar
                                                </Button>
                                            </>
                                        ) : (
                                            <>
                                                <Button
                                                    asChild
                                                    variant="outline"
                                                    className="w-full rounded-full"
                                                >
                                                    <Link href={login()}>
                                                        Masuk
                                                    </Link>
                                                </Button>
                                                <Button
                                                    asChild
                                                    className="w-full rounded-full"
                                                >
                                                    <Link href={register()}>
                                                        Daftar
                                                    </Link>
                                                </Button>
                                            </>
                                        )}
                                    </div>
                                </div>
                            </SheetContent>
                        </Sheet>
                    </div>
                </div>
            </header>

            <main>{children}</main>

            <PublicFooter />
        </div>
    );
}
