import { Head, Link, router } from '@inertiajs/react';
import { RotateCcw, Search, Users, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { EmptyState } from '@/components/cse/empty-state';
import { SectionHeading } from '@/components/cse/section-heading';
import { TalentCard } from '@/components/cse/talent-card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { cn } from '@/lib/utils';
import profile from '@/routes/profile';
import talentRoutes from '@/routes/talent';
import type { SkillItem, TalentProfileItem } from '@/types';

type PaginatedTalents = {
    data: TalentProfileItem[];
    total: number;
    current_page: number;
    last_page: number;
    links: { url: string | null; label: string; active: boolean }[];
};

type TalentIndexProps = {
    talents: PaginatedTalents;
    skills: SkillItem[];
    angkatanList: number[];
    filters: {
        search: string;
        skill: string;
        angkatan: string;
        sort: string;
    };
};

export default function TalentIndex({
    talents,
    skills,
    angkatanList,
    filters,
}: TalentIndexProps) {
    const [search, setSearch] = useState(filters.search);
    const isFirstRender = useRef(true);

    const hasActiveFilters = Boolean(
        search ||
        filters.search ||
        filters.skill ||
        filters.angkatan ||
        (filters.sort && filters.sort !== 'karya'),
    );

    const applyFilters = (
        overrides: Partial<TalentIndexProps['filters']>,
    ): void => {
        const next = { ...filters, search, ...overrides };
        router.get(
            talentRoutes.index.url({
                query: {
                    search: next.search || undefined,
                    skill: next.skill || undefined,
                    angkatan: next.angkatan || undefined,
                    sort:
                        next.sort && next.sort !== 'karya'
                            ? next.sort
                            : undefined,
                },
            }),
            {},
            { preserveState: true, preserveScroll: true, replace: true },
        );
    };

    useEffect(() => {
        if (isFirstRender.current) {
            isFirstRender.current = false;
            return;
        }

        if (search === filters.search) {
            return;
        }

        const timer = window.setTimeout(() => {
            router.get(
                talentRoutes.index.url({
                    query: {
                        search: search || undefined,
                        skill: filters.skill || undefined,
                        angkatan: filters.angkatan || undefined,
                        sort:
                            filters.sort && filters.sort !== 'karya'
                                ? filters.sort
                                : undefined,
                    },
                }),
                {},
                { preserveState: true, preserveScroll: true, replace: true },
            );
        }, 300);

        return () => window.clearTimeout(timer);
    }, [search, filters.search, filters.skill, filters.angkatan, filters.sort]);

    const resetAllFilters = (): void => {
        setSearch('');
        router.get(
            talentRoutes.index.url(),
            {},
            { preserveState: true, preserveScroll: true, replace: true },
        );
    };

    return (
        <>
            <Head title="Talent Hub Mahasiswa | CSE.hub" />

            <section className="mx-auto max-w-7xl px-6 py-10 lg:px-10 lg:py-12">
                <SectionHeading
                    title={
                        <>
                            Direktori{' '}
                            <span className="text-primary">Talent Hub</span>
                        </>
                    }
                    subtitle="Jelajahi profil portofolio, karya terkurasi, keahlian teknis, dan pengalaman mahasiswa Pendidikan Ilmu Komputer UPI."
                />

                {/* Inline Search + Filter Inputs (No Submit Button) */}
                <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
                    <div className="relative flex-1 sm:min-w-[260px]">
                        <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Cari nama, NIM, keahlian, minat..."
                            className="h-10 rounded-lg bg-card pr-9 pl-10 text-xs sm:text-sm"
                        />
                        {search ? (
                            <button
                                type="button"
                                onClick={() => setSearch('')}
                                aria-label="Bersihkan pencarian"
                                className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full p-0.5 text-muted-foreground transition-colors hover:text-foreground"
                            >
                                <X className="size-3.5" />
                            </button>
                        ) : null}
                    </div>

                    <Select
                        value={filters.skill || 'all'}
                        onValueChange={(value) =>
                            applyFilters({
                                skill: value === 'all' ? '' : value,
                            })
                        }
                    >
                        <SelectTrigger className="w-full rounded-lg bg-card text-xs data-[size=default]:h-10 sm:w-[180px]">
                            <SelectValue placeholder="Semua Keahlian" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">Semua Keahlian</SelectItem>
                            {skills.map((skill) => (
                                <SelectItem key={skill.id} value={skill.slug}>
                                    {skill.name}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>

                    <Select
                        value={filters.angkatan || 'all'}
                        onValueChange={(value) =>
                            applyFilters({
                                angkatan: value === 'all' ? '' : value,
                            })
                        }
                    >
                        <SelectTrigger className="w-full rounded-lg bg-card text-xs data-[size=default]:h-10 sm:w-[160px]">
                            <SelectValue placeholder="Semua Angkatan" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">Semua Angkatan</SelectItem>
                            {angkatanList.map((year) => (
                                <SelectItem key={year} value={String(year)}>
                                    Angkatan {year}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>

                    <Select
                        value={filters.sort || 'karya'}
                        onValueChange={(value) => applyFilters({ sort: value })}
                    >
                        <SelectTrigger className="w-full rounded-lg bg-card text-xs data-[size=default]:h-10 sm:w-[170px]">
                            <SelectValue placeholder="Urutkan" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="karya">
                                Karya Terbanyak
                            </SelectItem>
                            <SelectItem value="prestasi">
                                Prestasi Terbanyak
                            </SelectItem>
                            <SelectItem value="terbaru">
                                Angkatan Terbaru
                            </SelectItem>
                            <SelectItem value="nama">Nama A–Z</SelectItem>
                        </SelectContent>
                    </Select>

                    {hasActiveFilters ? (
                        <Button
                            type="button"
                            variant="outline"
                            onClick={resetAllFilters}
                            className="h-10 gap-1.5 rounded-lg bg-card px-3.5 text-xs"
                        >
                            <RotateCcw className="size-3.5" />
                            Reset
                        </Button>
                    ) : null}
                </div>

                {/* Talent Profile Cards Grid */}
                <div className="mt-7">
                    {talents.data.length === 0 ? (
                        <EmptyState
                            icon={Users}
                            title="Talenta tidak ditemukan"
                            description="Coba ubah filter keahlian, angkatan, atau kata kunci pencarian."
                            action={
                                hasActiveFilters ? (
                                    <Button
                                        type="button"
                                        variant="outline"
                                        size="sm"
                                        onClick={resetAllFilters}
                                    >
                                        Reset Semua Filter
                                    </Button>
                                ) : null
                            }
                        />
                    ) : (
                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                            {talents.data.map((person) => (
                                <TalentCard
                                    key={person.id}
                                    profile={{
                                        id: person.nim ?? String(person.id),
                                        name: person.name,
                                        bio:
                                            person.headline ??
                                            'Mahasiswa Pendidikan Ilmu Komputer FPMIPA UPI.',
                                        worksCount: person.works_count ?? 0,
                                        achievementsCount:
                                            person.achievements_count ?? 0,
                                        experiencesCount:
                                            person.work_experiences_count ?? 0,
                                        angkatan: person.angkatan,
                                        skills:
                                            person.skills?.map((s) => s.name) ??
                                            [],
                                        image: person.avatar,
                                        verified: person.is_verified,
                                        href: profile.show.url(
                                            person.username ??
                                                String(person.id),
                                        ),
                                    }}
                                />
                            ))}
                        </div>
                    )}
                </div>

                {/* Pagination */}
                {talents.last_page > 1 ? (
                    <nav
                        aria-label="Navigasi halaman talenta"
                        className="mt-8 flex flex-wrap items-center justify-center gap-1.5"
                    >
                        {talents.links.map((link, idx) => {
                            const cleanLabel = link.label
                                .replace('&laquo; Previous', 'Sebelumnya')
                                .replace('Next &raquo;', 'Berikutnya')
                                .replace('&laquo;', '‹')
                                .replace('&raquo;', '›');

                            if (!link.url) {
                                return (
                                    <span
                                        key={idx}
                                        className="inline-flex h-9 items-center justify-center rounded-lg border border-border/50 px-3 text-xs text-muted-foreground/50"
                                    >
                                        {cleanLabel}
                                    </span>
                                );
                            }

                            return (
                                <Link
                                    key={idx}
                                    href={link.url}
                                    preserveScroll
                                    className={cn(
                                        'inline-flex h-9 min-w-9 items-center justify-center rounded-lg border px-3 text-xs font-medium transition-colors',
                                        link.active
                                            ? 'border-primary bg-primary text-primary-foreground'
                                            : 'border-border bg-card text-foreground hover:border-primary/40',
                                    )}
                                >
                                    {cleanLabel}
                                </Link>
                            );
                        })}
                    </nav>
                ) : null}
            </section>
        </>
    );
}
