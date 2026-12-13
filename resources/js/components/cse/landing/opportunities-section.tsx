import { Link } from '@inertiajs/react';
import { useState } from 'react';
import { ScrollReveal } from '@/components/cse/motion-reveal';
import { OpportunityCard } from '@/components/cse/opportunity-card';
import type { CareerOpening } from '@/components/cse/opportunity-card';
import { SectionHeading } from '@/components/cse/section-heading';
import { cn } from '@/lib/utils';
import opportunities from '@/routes/opportunities';

const careerOpenings: readonly CareerOpening[] = [
    {
        id: 'asprak-pi',
        kind: 'asprak',
        organization: 'Lab Komputer FPMIPA',
        title: 'Asprak Pemrograman Internet',
        postedAt: 'Semester Genap',
        tags: ['Praktikum', 'Semester 4–6', 'Laravel & React', '4 Kuota'],
        highlight: 'Dr. Rasim, M.T.',
        location: 'Kampus UPI, Bandung',
        tint: 'blue',
        icon: 'code',
        href: opportunities.index.url({ query: { type: 'asprak' } }),
    },
    {
        id: 'asprak-sda',
        kind: 'asprak',
        organization: 'Lab Rekayasa Perangkat Lunak',
        title: 'Asprak Struktur Data & Algoritma',
        postedAt: '2 hari lalu',
        tags: ['Praktikum', 'Semester 4–6', 'C++ / Python', '6 Kuota'],
        highlight: 'Herbert Siregar, M.T.',
        location: 'Kampus UPI, Bandung',
        tint: 'emerald',
        icon: 'binary',
        href: opportunities.index.url({ query: { type: 'asprak' } }),
    },
    {
        id: 'asprak-sbd',
        kind: 'asprak',
        organization: 'Lab Basis Data FPMIPA',
        title: 'Asprak Sistem Basis Data',
        postedAt: '4 hari lalu',
        tags: ['Praktikum', 'Semester 4–6', 'SQL & ERD', '4 Kuota'],
        highlight: 'Yudi Wibisono, M.T.',
        location: 'Kampus UPI, Bandung',
        tint: 'amber',
        icon: 'database',
        href: opportunities.index.url({ query: { type: 'asprak' } }),
    },
    {
        id: 'alumni-fs',
        kind: 'alumni',
        organization: 'Mitra EdTech Bandung',
        title: 'Junior Full-Stack Developer',
        postedAt: '1 hari lalu',
        tags: ['Full-time', 'Lulusan Baru', 'TypeScript', 'Portofolio Aktif'],
        highlight: 'Rp 7–10 Jt/bln',
        location: 'Bandung, Hybrid',
        tint: 'violet',
        icon: 'briefcase',
        href: opportunities.index.url({ query: { type: 'alumni' } }),
    },
    {
        id: 'alumni-guru',
        kind: 'alumni',
        organization: 'Sekolah Mitra UPI',
        title: 'Guru Informatika SMA/SMK',
        postedAt: '3 hari lalu',
        tags: ['Full-time', 'Alumni Pilkom', 'Kurikulum Merdeka', 'Media Ajar'],
        highlight: 'Penempatan Tetap',
        location: 'Jawa Barat',
        tint: 'sky',
        icon: 'graduation',
        href: opportunities.index.url({ query: { type: 'alumni' } }),
    },
    {
        id: 'alumni-uiux',
        kind: 'alumni',
        organization: 'Studio Digital Mitra',
        title: 'Product & UI/UX Designer',
        postedAt: '5 hari lalu',
        tags: ['Full-time', 'Junior Level', 'Design System', 'Remote Friendly'],
        highlight: 'Rp 6–9 Jt/bln',
        location: 'Jakarta / Remote',
        tint: 'rose',
        icon: 'palette',
        href: opportunities.index.url({ query: { type: 'alumni' } }),
    },
];

const filterTabs = [
    { key: 'all', label: 'Semua' },
    { key: 'asprak', label: 'Asprak' },
    { key: 'alumni', label: 'Loker Alumni' },
] as const;

export function OpportunitiesSection() {
    const [openingFilter, setOpeningFilter] = useState<
        'all' | 'asprak' | 'alumni'
    >('all');

    const filteredOpenings =
        openingFilter === 'all'
            ? careerOpenings
            : careerOpenings.filter((item) => item.kind === openingFilter);

    return (
        <section
            id="lowongan"
            className="flex min-h-[calc(100svh-65px)] scroll-mt-[65px] flex-col justify-center border-t border-border bg-background py-14 lg:py-16"
        >
            <div className="mx-auto flex w-full max-w-7xl flex-col gap-9 px-6 lg:px-10">
                <ScrollReveal y={18}>
                    <div className="flex flex-col items-center gap-4 text-center">
                        <SectionHeading
                            align="center"
                            title={
                                <>
                                    Asprak &amp;{' '}
                                    <span className="text-primary">
                                        Loker Alumni
                                    </span>
                                </>
                            }
                            subtitle="Peluang asisten praktikum dan karier alumni terhubung dengan portofolio CSE.hub."
                        />

                        <div
                            role="tablist"
                            aria-label="Filter lowongan"
                            className="flex flex-wrap items-center justify-center gap-2 pt-1"
                        >
                            {filterTabs.map((tab) => {
                                const isActive = openingFilter === tab.key;

                                return (
                                    <button
                                        key={tab.key}
                                        type="button"
                                        role="tab"
                                        aria-selected={isActive}
                                        onClick={() =>
                                            setOpeningFilter(tab.key)
                                        }
                                        className={cn(
                                            'cursor-pointer rounded-full px-5 py-2 text-xs font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none',
                                            isActive
                                                ? 'bg-primary text-primary-foreground shadow-xs'
                                                : 'border border-border bg-card text-muted-foreground hover:text-foreground',
                                        )}
                                    >
                                        {tab.label}
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </ScrollReveal>

                <ScrollReveal delay={0.08} y={22}>
                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                        {filteredOpenings.map((opening) => (
                            <OpportunityCard
                                key={opening.id}
                                opening={opening}
                            />
                        ))}
                    </div>
                </ScrollReveal>

                <div className="flex justify-center">
                    <Link
                        href={opportunities.index()}
                        className="inline-flex items-center rounded-full bg-primary/10 px-6 py-2.5 text-xs font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                    >
                        Lihat Semua Lowongan
                    </Link>
                </div>
            </div>
        </section>
    );
}
