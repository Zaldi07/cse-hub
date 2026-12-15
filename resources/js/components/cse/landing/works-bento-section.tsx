import { Link } from '@inertiajs/react';
import { ArrowRight, FolderGit2 } from 'lucide-react';
import { EmptyState } from '@/components/cse/empty-state';
import type { LandingStatsData } from '@/components/cse/landing/stats-section';
import { ScrollReveal } from '@/components/cse/motion-reveal';
import { SectionHeading } from '@/components/cse/section-heading';
import { WorkShowcaseCard } from '@/components/cse/work-showcase-card';
import { Button } from '@/components/ui/button';
import worksRoutes from '@/routes/works';
import type { WorkItem } from '@/types';

type WorksBentoSectionProps = {
    works: WorkItem[];
    stats: LandingStatsData;
};

export function WorksBentoSection({ works, stats }: WorksBentoSectionProps) {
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
                            <Link href={worksRoutes.index()}>
                                Buka Katalog
                                <ArrowRight
                                    className="size-3.5"
                                    aria-hidden="true"
                                />
                            </Link>
                        </Button>
                    </div>
                </ScrollReveal>

                <ScrollReveal delay={0.08} y={22}>
                    {works.length === 0 ? (
                        <EmptyState
                            icon={FolderGit2}
                            title="Belum ada karya terkurasi"
                            description="Karya mahasiswa yang disetujui dosen akan otomatis tampil di halaman ini."
                        />
                    ) : (
                        <div className="grid grid-cols-1 gap-x-5 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
                            {works.slice(0, 4).map((work) => (
                                <WorkShowcaseCard key={work.id} work={work} />
                            ))}
                        </div>
                    )}
                </ScrollReveal>
            </div>
        </section>
    );
}
