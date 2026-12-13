import { Head, Link, router } from '@inertiajs/react';
import { Award, ExternalLink, FolderGit2, Search } from 'lucide-react';
import { useState } from 'react';
import type { FormEvent } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import dosen from '@/routes/dosen';
import profile from '@/routes/profile';
import type { SkillItem, TalentProfileItem } from '@/types';

type DosenTalentProps = {
    talents: { data: TalentProfileItem[] };
    skills: SkillItem[];
    filters: {
        search: string;
        skill: string;
        angkatan: string;
    };
};

export default function DosenTalent({
    talents,
    skills,
    filters,
}: DosenTalentProps) {
    const [search, setSearch] = useState(filters.search);

    const applyFilter = (nextSkill: string, nextSearch = search): void => {
        router.get(
            dosen.talent.index.url({
                query: {
                    skill: nextSkill || undefined,
                    search: nextSearch || undefined,
                },
            }),
            {},
            { preserveState: true, replace: true },
        );
    };

    const handleSearch = (event: FormEvent): void => {
        event.preventDefault();
        applyFilter(filters.skill, search);
    };

    return (
        <>
            <Head title="Talent Hub Riset | CSE.hub" />

            <div className="flex flex-1 flex-col gap-6 p-4 lg:p-6">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                    <div>
                        <h1 className="text-2xl font-semibold tracking-tight">
                            Talent Hub Riset
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Filter mahasiswa berdasarkan keahlian untuk
                            kolaborasi penelitian atau asisten praktikum.
                        </p>
                    </div>

                    <form
                        onSubmit={handleSearch}
                        className="flex w-full max-w-xs items-center gap-2"
                    >
                        <div className="relative flex-1">
                            <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                            <Input
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Cari nama atau NIM..."
                                className="pl-9"
                            />
                        </div>
                        <Button type="submit" variant="secondary" size="sm">
                            Cari
                        </Button>
                    </form>
                </div>

                <div className="flex flex-wrap gap-2">
                    <button
                        type="button"
                        onClick={() => applyFilter('')}
                        className={cn(
                            'cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors',
                            filters.skill === ''
                                ? 'bg-primary text-primary-foreground'
                                : 'border border-border bg-card text-muted-foreground hover:text-foreground',
                        )}
                    >
                        Semua Skill
                    </button>
                    {skills.map((skill) => (
                        <button
                            key={skill.id}
                            type="button"
                            onClick={() =>
                                applyFilter(
                                    filters.skill === skill.slug
                                        ? ''
                                        : skill.slug,
                                )
                            }
                            className={cn(
                                'cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors',
                                filters.skill === skill.slug
                                    ? 'bg-primary text-primary-foreground'
                                    : 'border border-border bg-card text-muted-foreground hover:text-foreground',
                            )}
                        >
                            {skill.name}
                        </button>
                    ))}
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {talents.data.map((student) => (
                        <Card key={student.id}>
                            <CardContent className="flex h-full flex-col gap-3 pt-5">
                                <div className="flex items-start justify-between gap-2">
                                    <div>
                                        <h3 className="text-base font-semibold">
                                            {student.name}
                                        </h3>
                                        <p className="font-mono text-xs text-muted-foreground">
                                            NIM {student.nim ?? '-'} · Angkatan{' '}
                                            {student.angkatan ?? '-'}
                                        </p>
                                    </div>
                                    <Button asChild size="sm" variant="outline">
                                        <Link
                                            href={profile.show.url(
                                                student.username ??
                                                    String(student.id),
                                            )}
                                        >
                                            Profil
                                            <ExternalLink className="ml-1 size-3" />
                                        </Link>
                                    </Button>
                                </div>

                                {student.headline ? (
                                    <p className="line-clamp-2 text-xs text-muted-foreground">
                                        {student.headline}
                                    </p>
                                ) : null}

                                <div className="flex flex-wrap gap-1.5">
                                    {student.skills.map((skill) => (
                                        <Badge
                                            key={skill.id}
                                            variant="secondary"
                                            className="text-[11px]"
                                        >
                                            {skill.name}
                                        </Badge>
                                    ))}
                                </div>

                                <div className="mt-auto flex items-center gap-4 border-t border-border/70 pt-3 font-mono text-xs text-muted-foreground">
                                    <span className="inline-flex items-center gap-1">
                                        <FolderGit2 className="size-3.5 text-primary" />
                                        {student.works_count} Karya
                                    </span>
                                    <span className="inline-flex items-center gap-1">
                                        <Award className="size-3.5 text-primary" />
                                        {student.achievements_count} Prestasi
                                    </span>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </>
    );
}

DosenTalent.layout = {
    breadcrumbs: [
        { title: 'Dashboard Dosen', href: dosen.dashboard() },
        { title: 'Talent Hub Riset', href: dosen.talent.index() },
    ],
};
