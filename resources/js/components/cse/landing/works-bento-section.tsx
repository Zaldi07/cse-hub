import { Link } from '@inertiajs/react';
import { ArrowRight, FolderGit2 } from 'lucide-react';
import { EmptyState } from '@/components/cse/empty-state';
import type { LandingStatsData } from '@/components/cse/landing/stats-section';
import { ScrollReveal } from '@/components/cse/motion-reveal';
import { SectionHeading } from '@/components/cse/section-heading';
import { WorkBentoCard } from '@/components/cse/work-bento-card';
import type { CuratedWork } from '@/components/cse/work-bento-card';
import { Button } from '@/components/ui/button';
import works from '@/routes/works';
import type { WorkItem } from '@/types';

type WorksBentoSectionProps = {
    works: WorkItem[];
    stats: LandingStatsData;
};

function getInitials(name: string): string {
    return name
        .split(' ')
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase() ?? '')
        .join('');
}

function mapWorkToCurated(work: WorkItem): CuratedWork {
    const authorName = work.user?.name ?? 'Mahasiswa Pilkom';

    return {
        id: String(work.id),
        slug: work.slug,
        title: work.title,
        category: work.category?.name ?? 'Karya Mahasiswa',
        author: authorName,
        initials: getInitials(authorName),
        downloads: work.downloads_count,
        tech: work.primary_language ?? 'Web',
        stars: work.github_stars,
        image: work.thumbnail_path ?? '/images/landing/work-algovis.jpg',
        verified: work.user?.is_verified ?? true,
        statusLabel: 'Disetujui Dosen',
    };
}

export function WorksBentoSection({
    works: dbWorks,
    stats,
}: WorksBentoSectionProps) {
    const curatedWorks = dbWorks.map(mapWorkToCurated);

    return (
        <section
            id="karya"
            className="flex min-h-[calc(100svh-65px)] scroll-mt-[65px] flex-col justify-center bg-background py-12 lg:py-16"
        >
            <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-6 lg:px-10">
                <ScrollReveal y={18}>
                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                        <SectionHeading
                            title={
                                <>
                                    Karya{' '}
                                    <span className="text-primary">
                                        Mahasiswa
                                    </span>
                                </>
                            }
                            subtitle={`${stats.works} karya terpublikasi, ${stats.thesis} media skripsi terkurasi, dan ${stats.contributors} kontributor mahasiswa.`}
                        />

                        <Button
                            asChild
                            className="w-fit rounded-full px-5 text-[13px] font-semibold"
                        >
                            <Link href={works.index()}>
                                Buka Katalog
                                <ArrowRight
                                    className="size-3.5"
                                    aria-hidden="true"
                                />
                            </Link>
                        </Button>
                    </div>
                </ScrollReveal>

                <ScrollReveal delay={0.08} y={24}>
                    {curatedWorks.length === 0 ? (
                        <EmptyState
                            icon={FolderGit2}
                            title="Belum ada karya terkurasi"
                            description="Karya mahasiswa yang disetujui dosen akan otomatis tampil di halaman ini."
                        />
                    ) : (
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12">
                            {curatedWorks[0] ? (
                                <WorkBentoCard
                                    work={curatedWorks[0]}
                                    featured
                                    className="md:col-span-2 lg:col-span-7 lg:row-span-2"
                                />
                            ) : null}
                            {curatedWorks[1] ? (
                                <WorkBentoCard
                                    work={curatedWorks[1]}
                                    className="lg:col-span-5"
                                />
                            ) : null}
                            {curatedWorks[2] ? (
                                <WorkBentoCard
                                    work={curatedWorks[2]}
                                    className="lg:col-span-5"
                                />
                            ) : null}
                        </div>
                    )}
                </ScrollReveal>
            </div>
        </section>
    );
}
