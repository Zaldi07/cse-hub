import { Head, Link, router } from '@inertiajs/react';
import { FolderGit2, RotateCcw, Search, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { EmptyState } from '@/components/cse/empty-state';
import { SectionHeading } from '@/components/cse/section-heading';
import { WorkShowcaseCard } from '@/components/cse/work-showcase-card';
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
import worksRoutes from '@/routes/works';
import type { CategoryItem, WorkItem, WorkType } from '@/types';

type PaginatedWorks = {
    data: WorkItem[];
    last_page?: number;
    links: { url: string | null; label: string; active: boolean }[];
};

type WorksIndexProps = {
    works: PaginatedWorks;
    categories: CategoryItem[];
    workTypes: { value: WorkType; label: string }[];
    filters: {
        search: string;
        category: string;
        type: string;
        thesis: boolean;
        sort?: string;
    };
};

export default function WorksIndex({
    works,
    categories,
    workTypes,
    filters,
}: WorksIndexProps) {
    const [search, setSearch] = useState(filters.search);
    const isFirstRender = useRef(true);
    const currentSort = filters.sort ?? 'terbaru';

    const hasActiveFilters = Boolean(
        search ||
        filters.search ||
        filters.category ||
        filters.type ||
        filters.thesis ||
        currentSort !== 'terbaru',
    );

    const applyFilters = (
        overrides: Partial<WorksIndexProps['filters']>,
    ): void => {
        const next = { ...filters, search, ...overrides };
        router.get(
            worksRoutes.index.url({
                query: {
                    search: next.search || undefined,
                    category: next.category || undefined,
                    type: next.type || undefined,
                    thesis: next.thesis ? '1' : undefined,
                    sort:
                        next.sort && next.sort !== 'terbaru'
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
                worksRoutes.index.url({
                    query: {
                        search: search || undefined,
                        category: filters.category || undefined,
                        type: filters.type || undefined,
                        thesis: filters.thesis ? '1' : undefined,
                        sort:
                            filters.sort && filters.sort !== 'terbaru'
                                ? filters.sort
                                : undefined,
                    },
                }),
                {},
                { preserveState: true, preserveScroll: true, replace: true },
            );
        }, 300);

        return () => window.clearTimeout(timer);
    }, [
        search,
        filters.search,
        filters.category,
        filters.type,
        filters.thesis,
        filters.sort,
    ]);

    const resetAllFilters = (): void => {
        setSearch('');
        router.get(
            worksRoutes.index.url(),
            {},
            { preserveState: true, preserveScroll: true, replace: true },
        );
    };

    const categorySelectValue = filters.thesis
        ? 'thesis'
        : filters.category || 'all';

    return (
        <>
            <Head title="Katalog Karya & Media Skripsi | CSE.hub" />

            <section className="mx-auto max-w-7xl px-6 py-10 lg:px-10 lg:py-12">
                <SectionHeading
                    title={
                        <>
                            Katalog{' '}
                            <span className="text-primary">
                                Karya &amp; Media Skripsi
                            </span>
                        </>
                    }
                    subtitle="Jelajahi aplikasi, gim edukasi, desain UI/UX, dan media pembelajaran terkurasi karya mahasiswa Pilkom UPI."
                />

                {/* Inline Search + Filter Inputs */}
                <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
                    <div className="relative flex-1 sm:min-w-[260px]">
                        <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Cari judul karya, bahasa, pembuat..."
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
                        value={categorySelectValue}
                        onValueChange={(value) => {
                            if (value === 'all') {
                                applyFilters({ category: '', thesis: false });
                            } else if (value === 'thesis') {
                                applyFilters({ category: '', thesis: true });
                            } else {
                                applyFilters({
                                    category: value,
                                    thesis: false,
                                });
                            }
                        }}
                    >
                        <SelectTrigger className="w-full rounded-lg bg-card text-xs data-[size=default]:h-10 sm:w-[190px]">
                            <SelectValue placeholder="Semua Kategori" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">Semua Kategori</SelectItem>
                            <SelectItem value="thesis">
                                Media Skripsi Terkurasi
                            </SelectItem>
                            {categories.map((cat) => (
                                <SelectItem key={cat.id} value={cat.slug}>
                                    {cat.name}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>

                    <Select
                        value={filters.type || 'all'}
                        onValueChange={(value) =>
                            applyFilters({
                                type: value === 'all' ? '' : value,
                            })
                        }
                    >
                        <SelectTrigger className="w-full rounded-lg bg-card text-xs data-[size=default]:h-10 sm:w-[175px]">
                            <SelectValue placeholder="Semua Jenis" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">Semua Jenis</SelectItem>
                            {workTypes.map((wt) => (
                                <SelectItem key={wt.value} value={wt.value}>
                                    {wt.label}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>

                    <Select
                        value={currentSort}
                        onValueChange={(value) => applyFilters({ sort: value })}
                    >
                        <SelectTrigger className="w-full rounded-lg bg-card text-xs data-[size=default]:h-10 sm:w-[170px]">
                            <SelectValue placeholder="Urutkan" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="terbaru">Terbaru</SelectItem>
                            <SelectItem value="populer">
                                Unduhan Terbanyak
                            </SelectItem>
                            <SelectItem value="bintang">
                                GitHub Stars
                            </SelectItem>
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

                {/* 4-Column Clean Showcase Grid */}
                <div className="mt-8">
                    {works.data.length === 0 ? (
                        <EmptyState
                            icon={FolderGit2}
                            title="Karya tidak ditemukan"
                            description="Coba ubah kata kunci pencarian atau pilih kategori lain."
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
                        <div className="grid grid-cols-1 gap-x-5 gap-y-7 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                            {works.data.map((work) => (
                                <WorkShowcaseCard key={work.id} work={work} />
                            ))}
                        </div>
                    )}
                </div>

                {/* Pagination */}
                {works.links.length > 3 ? (
                    <nav
                        aria-label="Navigasi halaman karya"
                        className="mt-10 flex flex-wrap items-center justify-center gap-1.5"
                    >
                        {works.links.map((link, idx) => {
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
