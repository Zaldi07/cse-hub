import { Link } from '@inertiajs/react';
import { Github, Globe, Mail, MapPin } from 'lucide-react';
import { CseBrand } from '@/components/cse/brand-mark';
import { ScrollReveal } from '@/components/cse/motion-reveal';
import { home, login, register } from '@/routes';

const navigationLinks = [
    { label: 'Beranda', href: '#beranda' },
    { label: 'Karya', href: '#karya' },
    { label: 'Dampak', href: '#dampak' },
    { label: 'Talenta', href: '#talenta' },
] as const;

const socialLinks = [
    {
        label: 'Email Prodi',
        href: 'mailto:pilkom@upi.edu',
        icon: Mail,
        external: false,
    },
    {
        label: 'Situs Prodi Ilmu Komputer UPI',
        href: 'https://cs.upi.edu',
        icon: Globe,
        external: true,
    },
    {
        label: 'GitHub',
        href: 'https://github.com',
        icon: Github,
        external: true,
    },
    {
        label: 'Lokasi FPMIPA UPI Bandung',
        href: 'https://maps.google.com/?q=FPMIPA+UPI+Bandung',
        icon: MapPin,
        external: true,
    },
] as const;

export function PublicFooter() {
    return (
        <footer
            id="kontak"
            className="text-white"
            style={{
                background:
                    'linear-gradient(180deg, var(--background) 0%, color-mix(in oklch, var(--background) 80%, var(--primary)) 18%, var(--primary) 38%, var(--chart-3) 62%, var(--chart-5) 82%, oklch(0.15 0.045 264) 100%)',
            }}
        >
            <div className="mx-auto max-w-7xl px-6 pt-32 pb-10 sm:pt-40 lg:px-10 lg:pt-48">
                <ScrollReveal y={16}>
                    <div className="pb-16 text-center sm:pb-20">
                        <h2 className="mx-auto max-w-md text-xl leading-snug font-medium tracking-tight text-white sm:text-2xl">
                            Punya karya, kolaborasi, atau pertanyaan untuk
                            Prodi? Mari terhubung.
                        </h2>
                        <div className="mt-6">
                            <a
                                href="mailto:pilkom@upi.edu"
                                className="inline-flex items-center justify-center rounded-full bg-white px-6 py-2.5 text-xs font-semibold text-zinc-950 shadow-xs transition-colors hover:bg-white/90 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
                            >
                                Hubungi Prodi
                            </a>
                        </div>
                    </div>
                </ScrollReveal>

                <div className="mt-10 grid grid-cols-1 gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-12">
                    <div className="flex flex-col items-start lg:col-span-5">
                        <Link
                            href={home()}
                            className="inline-flex rounded-md focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
                        >
                            <CseBrand inverted />
                        </Link>
                        <p className="mt-3 max-w-xs text-xs leading-relaxed text-white/65">
                            Prodi Pendidikan Ilmu Komputer, FPMIPA UPI.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
                        <div className="flex flex-col gap-3">
                            <h3 className="text-xs font-semibold text-white">
                                Navigasi
                            </h3>
                            <ul className="flex flex-col gap-2.5">
                                {navigationLinks.map((item) => (
                                    <li key={item.href}>
                                        <a
                                            href={item.href}
                                            className="text-xs text-white/75 transition-colors hover:text-white"
                                        >
                                            {item.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="flex flex-col gap-3">
                            <h3 className="text-xs font-semibold text-white">
                                Akses
                            </h3>
                            <ul className="flex flex-col gap-2.5">
                                <li>
                                    <Link
                                        href={login()}
                                        className="text-xs text-white/75 transition-colors hover:text-white"
                                    >
                                        Masuk Portal
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href={register()}
                                        className="text-xs text-white/75 transition-colors hover:text-white"
                                    >
                                        Daftar Umum
                                    </Link>
                                </li>
                                <li>
                                    <a
                                        href="#lowongan"
                                        className="inline-flex items-center gap-2 text-xs text-white/75 transition-colors hover:text-white"
                                    >
                                        <span>Lowongan</span>
                                        <span className="rounded-full border border-sky-200/45 bg-sky-200/15 px-2 py-0.5 font-mono text-[10px] font-medium text-sky-100">
                                            Dibuka
                                        </span>
                                    </a>
                                </li>
                            </ul>
                        </div>

                        <div className="col-span-2 flex flex-col gap-3 sm:col-span-1">
                            <h3 className="text-xs font-semibold text-white">
                                Kontak
                            </h3>
                            <ul className="flex flex-col gap-2.5">
                                <li>
                                    <a
                                        href="mailto:pilkom@upi.edu"
                                        className="text-xs text-white/75 transition-colors hover:text-white"
                                    >
                                        pilkom@upi.edu
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="tel:+62222013163"
                                        className="text-xs text-white/75 transition-colors hover:text-white"
                                    >
                                        (022) 2013163
                                    </a>
                                </li>
                                <li className="text-xs leading-relaxed text-white/70">
                                    Jl. Dr. Setiabudhi No. 229, Bandung
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>

                <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
                    <p className="text-xs text-white/60">
                        © 2026 CSE.hub. Prodi Pendidikan Ilmu Komputer FPMIPA
                        UPI.
                    </p>
                    <div className="flex items-center gap-4">
                        {socialLinks.map((item) => {
                            const Icon = item.icon;

                            return (
                                <a
                                    key={item.label}
                                    href={item.href}
                                    aria-label={item.label}
                                    target={
                                        item.external ? '_blank' : undefined
                                    }
                                    rel={
                                        item.external
                                            ? 'noopener noreferrer'
                                            : undefined
                                    }
                                    className="text-white/70 transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
                                >
                                    <Icon className="size-4" />
                                </a>
                            );
                        })}
                    </div>
                </div>
            </div>
        </footer>
    );
}
