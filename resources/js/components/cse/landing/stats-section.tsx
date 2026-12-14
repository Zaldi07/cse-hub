import { AnimatedStats } from '@/components/cse/animated-stats';
import type { AnimatedStatItem } from '@/components/cse/animated-stats';
import { ScrollReveal } from '@/components/cse/motion-reveal';
import { SectionHeading } from '@/components/cse/section-heading';

export type LandingStatsData = {
    students: number;
    works: number;
    thesis: number;
    downloads: number;
    contributors: number;
    achievements: number;
    opportunities: number;
};

type StatsSectionProps = {
    stats: LandingStatsData;
};

export function StatsSection({ stats }: StatsSectionProps) {
    const animatedStats: readonly AnimatedStatItem[] = [
        {
            start: 0,
            end: stats.students,
            label: 'Mahasiswa Terdaftar',
            description: 'Profil portofolio aktif di direktori Talent Hub.',
            image: '/images/landing/hero-students.jpg',
            imageAlt:
                'Mahasiswa Pendidikan Ilmu Komputer FPMIPA UPI berdiskusi bersama',
        },
        {
            start: 0,
            end: stats.works,
            label: 'Karya Terpublikasi',
            description: `Termasuk ${stats.thesis} media skripsi terkurasi dosen.`,
            image: '/images/landing/work-algovis.jpg',
            imageAlt: 'Antarmuka karya perangkat lunak mahasiswa CSE.hub',
        },
        {
            start: 0,
            end: stats.achievements,
            label: 'Prestasi & Sertifikasi',
            description: `${stats.downloads} total unduhan karya oleh publik.`,
            image: '/images/landing/campus-building2.jpg',
            imageAlt:
                'Gedung Fakultas Pendidikan Matematika dan Ilmu Pengetahuan Alam UPI',
        },
    ];

    return (
        <section
            id="statistik"
            className="scroll-mt-16.25 border-y border-border bg-muted/40 py-14 lg:py-16"
        >
            <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-6 lg:px-10">
                <ScrollReveal y={16}>
                    <SectionHeading
                        title={
                            <>
                                Ekosistem{' '}
                                <span className="text-primary">CSE.hub</span>
                            </>
                        }
                        subtitle="Sebaran mahasiswa terdaftar, karya terpublikasi, dan prestasi yang terhimpun di Prodi Pilkom UPI."
                    />
                </ScrollReveal>

                <AnimatedStats variant="photo-card" stats={animatedStats} />
            </div>
        </section>
    );
}
