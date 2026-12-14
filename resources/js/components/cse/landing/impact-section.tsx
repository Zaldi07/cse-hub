import { AnimatedStats } from '@/components/cse/animated-stats';
import type { AnimatedStatItem } from '@/components/cse/animated-stats';
import type { LandingStatsData } from '@/components/cse/landing/stats-section';
import { ScrollReveal } from '@/components/cse/motion-reveal';
import { SectionHeading } from '@/components/cse/section-heading';

export type FeaturedImpactData = {
    title: string;
    summary: string | null;
    author: string;
    thumbnail: string | null;
};

type ImpactSectionProps = {
    stats: LandingStatsData;
    featured: FeaturedImpactData | null;
};

export function ImpactSection({ stats, featured }: ImpactSectionProps) {
    const impactMetrics: readonly AnimatedStatItem[] = [
        { start: 0, end: stats.downloads, label: 'Unduhan Terbuka' },
        { start: 0, end: stats.thesis, label: 'Media Skripsi' },
        { start: 0, end: stats.contributors, label: 'Kontributor Karya' },
    ];

    return (
        <section
            id="dampak"
            className="flex min-h-[calc(100svh-65px)] scroll-mt-[65px] flex-col bg-background py-8 lg:h-[calc(100svh-65px)] lg:py-10"
        >
            <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 px-6 lg:gap-8 lg:px-10">
                <ScrollReveal y={16}>
                    <SectionHeading
                        title={
                            <>
                                Dampak di{' '}
                                <span className="text-primary">
                                    Ruang Belajar
                                </span>
                            </>
                        }
                        subtitle="Cerita pemanfaatan media skripsi dan karya mahasiswa di sekolah mitra serta komunitas."
                    />
                </ScrollReveal>

                <ScrollReveal
                    delay={0.08}
                    y={20}
                    className="flex flex-1 flex-col"
                >
                    <div className="relative flex min-h-[420px] w-full flex-1 flex-col justify-between overflow-hidden rounded-2xl border border-border bg-zinc-950 p-6 sm:min-h-[460px] sm:p-10 lg:min-h-0 lg:p-12">
                        <img
                            src="/images/landing/hero-students.jpg"
                            alt="Kolaborasi mahasiswa Pendidikan Ilmu Komputer saat menguji media pembelajaran"
                            className="absolute inset-0 size-full object-cover object-center"
                        />

                        <div
                            aria-hidden="true"
                            className="absolute inset-0 bg-linear-to-r from-black/80 via-black/45 to-black/15"
                        />
                        <div
                            aria-hidden="true"
                            className="absolute inset-0 bg-linear-to-t from-black/80 via-black/25 to-transparent"
                        />

                        <blockquote className="relative z-10 max-w-md">
                            <p className="text-lg leading-relaxed font-medium text-white sm:text-xl lg:text-[21px]">
                                &ldquo;
                                {featured?.summary ??
                                    'Media pembelajaran hasil skripsi mahasiswa Pilkom UPI dipakai langsung di kelas untuk memperagakan konsep informatika secara visual.'}
                                &rdquo;
                            </p>
                            <footer className="mt-5 text-xs font-medium text-white/80 sm:text-[13px]">
                                — {featured?.author ?? 'Mahasiswa Pilkom UPI'}
                                {featured?.title ? `, ${featured.title}` : ''}
                            </footer>
                        </blockquote>

                        <div className="relative z-10 border-t border-white/15 pt-6">
                            <AnimatedStats
                                variant="overlay"
                                stats={impactMetrics}
                            />
                        </div>
                    </div>
                </ScrollReveal>
            </div>
        </section>
    );
}
