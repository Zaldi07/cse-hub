import { Head, Link, router } from '@inertiajs/react';
import {
    BadgeCheck,
    BookOpen,
    Download,
    FolderGit2,
    Search,
    Star,
} from 'lucide-react';
import { useState } from 'react';
import type { FormEvent } from 'react';
import { EmptyState } from '@/components/cse/empty-state';
import { SectionHeading } from '@/components/cse/section-heading';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import worksRoutes from '@/routes/works';
import type { CategoryItem, WorkItem, WorkType } from '@/types';

type PaginatedWorks = {
    data: WorkItem[];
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
    };
};

export default function WorksIndex({
    works,
    categories,
    filters,
}: WorksIndexProps) {
    const [search, setSearch] = useState(filters.search);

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
                },
            }),
            {},
            { preserveState: true, replace: true },
        );
    };

    const handleSearchSubmit = (event: FormEvent): void => {
        event.preventDefault();
        applyFilters({ search });
    };

    return (
        <>
            <Head title="Katalog Karya & Media Skripsi | CSE.hub" />

            <section className="mx-auto max-w-7xl px-6 py-10 lg:px-10 lg:py-12">
                <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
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

                    <form
                        onSubmit={handleSearchSubmit}
                        className="flex w-full max-w-sm items-center gap-2"
                    >
                        <div className="relative flex-1">
                            <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
                            <Input
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Cari judul, bahasa, pembuat..."
                                className="h-10 rounded-lg bg-card pr-4 pl-10"
                            />
                        </div>
                        <Button
                            type="submit"
                            className="h-10 rounded-lg px-5 text-xs font-semibold"
                        >
                            Cari
                        </Button>
                    </form>
                </div>

                <Tabs
                    value={
                        filters.thesis ? 'thesis' : filters.category || 'all'
                    }
                    onValueChange={(value) => {
                        if (value === 'all') {
                            applyFilters({ category: '', thesis: false });
                        } else if (value === 'thesis') {
                            applyFilters({ category: '', thesis: true });
                        } else {
                            applyFilters({ category: value, thesis: false });
                        }
                    }}
                    className="mt-6"
                >
                    <TabsList className="h-auto flex-wrap justify-start">
                        <TabsTrigger value="all">Semua Karya</TabsTrigger>
                        <TabsTrigger value="thesis">
                            <BookOpen className="size-3.5" />
                            Media Skripsi
                        </TabsTrigger>
                        {categories.map((cat) => (
                            <TabsTrigger key={cat.id} value={cat.slug}>
                                {cat.name}
                            </TabsTrigger>
                        ))}
                    </TabsList>
                </Tabs>

                <div className="mt-8">
                    {works.data.length === 0 ? (
                        <EmptyState
                            icon={FolderGit2}
                            title="Karya tidak ditemukan"
                            description="Coba ubah kata kunci pencarian atau pilih kategori lain."
                        />
                    ) : (
                        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                            {works.data.map((work) => (
                                <Link
                                    key={work.id}
                                    href={worksRoutes.show.url(work.slug)}
                                    className="group block"
                                >
                                    <Card className="h-full overflow-hidden py-0 transition-colors hover:border-primary/40">
                                        <div className="aspect-16/10 w-full overflow-hidden border-b border-border bg-muted">
                                            <img
                                                src={
                                                    work.thumbnail_path ??
                                                    '/images/landing/work-algovis.jpg'
                                                }
                                                alt={work.title}
                                                className="size-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                                            />
                                        </div>
                                        <CardContent className="flex flex-col gap-2.5 p-4">
                                            <div className="flex items-center justify-between gap-2">
                                                <Badge
                                                    variant="secondary"
                                                    className="text-[11px]"
                                                >
                                                    {work.category?.name ??
                                                        'Karya'}
                                                </Badge>
                                                {work.is_thesis ? (
                                                    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                                                        <BadgeCheck className="size-3.5" />
                                                        Terkurasi
                                                    </span>
                                                ) : null}
                                            </div>

                                            <h3 className="line-clamp-1 text-base font-semibold text-foreground group-hover:text-primary">
                                                {work.title}
                                            </h3>

                                            {work.summary ? (
                                                <p className="line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                                                    {work.summary}
                                                </p>
                                            ) : null}

                                            <div className="mt-auto flex items-center justify-between border-t border-border/70 pt-3 text-xs text-muted-foreground">
                                                <span className="truncate font-medium text-foreground/90">
                                                    {work.user?.name}
                                                </span>
                                                <div className="flex items-center gap-3 font-mono tabular-nums">
                                                    <span className="inline-flex items-center gap-1">
                                                        <Download className="size-3.5" />
                                                        {work.downloads_count}
                                                    </span>
                                                    {work.github_stars > 0 ? (
                                                        <span className="inline-flex items-center gap-1">
                                                            <Star className="size-3.5" />
                                                            {work.github_stars}
                                                        </span>
                                                    ) : null}
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>
                                </Link>
                            ))}
                        </div>
                    )}
                </div>

                {works.links.length > 3 ? (
                    <div className="mt-8 flex flex-wrap justify-center gap-1.5">
                        {works.links.map((link, index) => (
                            <Button
                                key={index}
                                variant={link.active ? 'default' : 'outline'}
                                size="sm"
                                disabled={!link.url}
                                onClick={() => {
                                    if (link.url) {
                                        router.visit(link.url);
                                    }
                                }}
                                dangerouslySetInnerHTML={{
                                    __html: link.label,
                                }}
                            />
                        ))}
                    </div>
                ) : null}
            </section>
        </>
    );
}
