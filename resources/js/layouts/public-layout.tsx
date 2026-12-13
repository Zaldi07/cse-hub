import { Link, router, usePage } from '@inertiajs/react';
import {
    LogOut,
    Menu,
    Moon,
    Settings,
    Sun,
    User as UserIcon,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { CseBrand } from '@/components/cse/brand-mark';
import { FlashToaster } from '@/components/cse/flash-toaster';
import { PublicFooter } from '@/components/cse/public-footer';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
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
import opportunities from '@/routes/opportunities';
import profile from '@/routes/profile';
import { edit as editProfileSettings } from '@/routes/profile';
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
    const { auth } = page.props;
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
                            <div className="hidden items-center gap-2 sm:flex">
                                <Button
                                    asChild
                                    className={cn(
                                        'rounded-full px-5 transition-colors',
                                        isOverHero &&
                                            'bg-white text-zinc-950 hover:bg-white/90',
                                    )}
                                >
                                    <Link
                                        href={
                                            isMahasiswa
                                                ? profile.me()
                                                : dashboard()
                                        }
                                    >
                                        <span
                                            className="size-1.5 rounded-full bg-emerald-500"
                                            aria-hidden="true"
                                        />
                                        {isMahasiswa
                                            ? 'Profil Saya'
                                            : auth.user.role === 'umum'
                                              ? 'Katalog'
                                              : 'Dashboard'}
                                    </Link>
                                </Button>
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button
                                            type="button"
                                            variant="ghost"
                                            size="icon"
                                            aria-label="Menu akun"
                                            className={cn(
                                                'rounded-full',
                                                isOverHero
                                                    ? 'text-white/90 hover:bg-white/15 hover:text-white'
                                                    : 'text-muted-foreground hover:text-foreground',
                                            )}
                                        >
                                            <UserIcon className="size-4" />
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent
                                        align="end"
                                        className="w-52"
                                    >
                                        <DropdownMenuLabel className="font-normal">
                                            <p className="truncate text-sm font-medium">
                                                {auth.user.name}
                                            </p>
                                            <p className="truncate text-xs text-muted-foreground">
                                                {auth.user.email}
                                            </p>
                                        </DropdownMenuLabel>
                                        <DropdownMenuSeparator />
                                        {isMahasiswa ? (
                                            <DropdownMenuItem asChild>
                                                <Link href={profile.me()}>
                                                    <UserIcon className="mr-2 size-4" />
                                                    Profil Portofolio
                                                </Link>
                                            </DropdownMenuItem>
                                        ) : null}
                                        <DropdownMenuItem asChild>
                                            <Link href={editProfileSettings()}>
                                                <Settings className="mr-2 size-4" />
                                                Pengaturan Akun
                                            </Link>
                                        </DropdownMenuItem>
                                        <DropdownMenuSeparator />
                                        <DropdownMenuItem
                                            onClick={() =>
                                                router.post(logout.url())
                                            }
                                            className="text-destructive focus:text-destructive"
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
