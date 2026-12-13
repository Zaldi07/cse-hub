import { Head, Link, router } from '@inertiajs/react';
import { Award, BadgeCheck, FolderGit2, Search, Users } from 'lucide-react';
import { useState } from 'react';
import type { FormEvent } from 'react';
import { EmptyState } from '@/components/cse/empty-state';
import { SectionHeading } from '@/components/cse/section-heading';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import profile from '@/routes/profile';
import talentRoutes from '@/routes/talent';
import type { SkillItem, TalentProfileItem } from '@/types';

type PaginatedTalents = {
    data: TalentProfileItem[];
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
    };
};

export default function TalentIndex({
    talents,
    skills,
    filters,
}: TalentIndexProps) {
    const [search, setSearch] = useState(filters.search);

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
                },
            }),
            {},
            { preserveState: true, replace: true },
        );
    };

    const submitSearch = (event: FormEvent): void => {
        event.preventDefault();
        applyFilters({ search });
    };

    return (
        <>
            <Head title="Talent Hub Mahasiswa | CSE.hub" />

            <section className="mx-auto max-w-7xl px-6 py-10 lg:px-10 lg:py-12">
                <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                    <SectionHeading
                        title={
                            <>
                                Direktori{' '}
                                <span className="text-primary">Talent Hub</span>
                            </>
                        }
                        subtitle="Temukan mahasiswa Pendidikan Ilmu Komputer berdasarkan keahlian, portofolio karya, dan prestasi."
                    />

                    <form
                        onSubmit={submitSearch}
                        className="flex w-full max-w-sm items-center gap-2"
                    >
                        <div className="relative flex-1">
                            <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                            <Input
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Cari nama, NIM, minat..."
                                className="pl-9"
                            />
                        </div>
                        <Button type="submit" variant="secondary">
                            Cari
                        </Button>
                    </form>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-2">
                    <button
                        type="button"
                        onClick={() => applyFilters({ skill: '' })}
                        className={cn(
                            'cursor-pointer rounded-full px-4 py-1.5 text-xs font-medium transition-colors',
                            filters.skill === ''
                                ? 'bg-primary text-primary-foreground'
                                : 'border border-border bg-card text-muted-foreground hover:text-foreground',
                        )}
                    >
                        Semua Keahlian
                    </button>
                    {skills.map((skill) => (
                        <button
                            key={skill.id}
                            type="button"
                            onClick={() =>
                                applyFilters({
                                    skill:
                                        filters.skill === skill.slug
                                            ? ''
                                            : skill.slug,
                                })
                            }
                            className={cn(
                                'cursor-pointer rounded-full px-4 py-1.5 text-xs font-medium transition-colors',
                                filters.skill === skill.slug
                                    ? 'bg-primary text-primary-foreground'
                                    : 'border border-border bg-card text-muted-foreground hover:text-foreground',
                            )}
                        >
                            {skill.name}
                        </button>
                    ))}
                </div>

                <div className="mt-8">
                    {talents.data.length === 0 ? (
                        <EmptyState
                            icon={Users}
                            title="Talenta tidak ditemukan"
                            description="Coba pilih skill tag atau kata kunci lain."
                        />
                    ) : (
                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                            {talents.data.map((person) => (
                                <Link
                                    key={person.id}
                                    href={profile.show.url(
                                        person.username ?? String(person.id),
                                    )}
                                    className="group block"
                                >
                                    <Card className="h-full transition-colors hover:border-primary/40">
                                        <CardContent className="flex h-full flex-col gap-4 pt-6">
                                            <div className="flex items-start gap-3">
                                                <Avatar className="size-12 rounded-xl border border-border">
                                                    <AvatarImage
                                                        src={
                                                            person.avatar ??
                                                            undefined
                                                        }
                                                        alt={person.name}
                                                    />
                                                    <AvatarFallback className="rounded-xl text-sm font-semibold">
                                                        {person.name
                                                            .slice(0, 2)
                                                            .toUpperCase()}
                                                    </AvatarFallback>
                                                </Avatar>
                                                <div className="min-w-0 flex-1">
                                                    <div className="flex items-center gap-1.5">
                                                        <h3 className="truncate text-base font-semibold text-foreground group-hover:text-primary">
                                                            {person.name}
                                                        </h3>
                                                        {person.is_verified ? (
                                                            <BadgeCheck className="size-4 shrink-0 text-primary" />
                                                        ) : null}
                                                    </div>
                                                    <p className="font-mono text-[11px] text-muted-foreground">
                                                        {person.nim
                                                            ? `NIM ${person.nim}`
                                                            : 'Mahasiswa Pilkom'}
                                                        {person.angkatan
                                                            ? ` · ${person.angkatan}`
                                                            : ''}
                                                    </p>
                                                </div>
                                            </div>

                                            {person.headline ? (
                                                <p className="line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                                                    {person.headline}
                                                </p>
                                            ) : null}

                                            {person.skills.length > 0 ? (
                                                <div className="flex flex-wrap gap-1.5">
                                                    {person.skills
                                                        .slice(0, 4)
                                                        .map((skill) => (
                                                            <Badge
                                                                key={skill.id}
                                                                variant="secondary"
                                                                className="text-[11px]"
                                                            >
                                                                {skill.name}
                                                            </Badge>
                                                        ))}
                                                </div>
                                            ) : null}

                                            <div className="mt-auto flex items-center gap-4 border-t border-border/70 pt-3 font-mono text-xs text-muted-foreground tabular-nums">
                                                <span className="inline-flex items-center gap-1.5">
                                                    <FolderGit2 className="size-3.5 text-primary" />
                                                    {person.works_count} Karya
                                                </span>
                                                <span className="inline-flex items-center gap-1.5">
                                                    <Award className="size-3.5 text-primary" />
                                                    {person.achievements_count}{' '}
                                                    Prestasi
                                                </span>
                                            </div>
                                        </CardContent>
                                    </Card>
                                </Link>
                            ))}
                        </div>
                    )}
                </div>
            </section>
        </>
    );
}
