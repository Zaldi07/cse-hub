import { AnimatedStats } from '@/components/cse/animated-stats';
import type { AnimatedStatItem } from '@/components/cse/animated-stats';
import { ScrollReveal } from '@/components/cse/motion-reveal';
import { SectionHeading } from '@/components/cse/section-heading';

const animatedStats: readonly AnimatedStatItem[] = [
    {
        start: 0,
        end: 312,
        suffix: '+',
        label: 'Mahasiswa Aktif',
        description: 'Angkatan 2022–2025 terdaftar.',
        image: '/images/landing/hero-students.jpg',
        imageAlt:
            'Mahasiswa Pendidikan Ilmu Komputer FPMIPA UPI berdiskusi bersama',
    },
    {
        start: 0,
        end: 148,
        suffix: '+',
        label: 'Karya Terpublikasi',
        description: 'Termasuk 62 media skripsi terkurasi.',
        image: '/images/landing/work-algovis.jpg',
        imageAlt: 'Antarmuka karya perangkat lunak mahasiswa CSE.hub',
    },
    {
        start: 0,
        end: 186,
        suffix: '+',
        label: 'Alumni Terdata',
        description: 'Riwayat karya dan profil tersimpan.',
        image: '/images/landing/campus-building2.jpg',
        imageAlt:
            'Gedung Fakultas Pendidikan Matematika dan Ilmu Pengetahuan Alam UPI',
    },
];

export function StatsSection() {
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
                        subtitle="Sebaran mahasiswa aktif, karya terpublikasi, dan alumni yang terhimpun di Prodi Pilkom UPI."
                    />
                </ScrollReveal>

                <AnimatedStats variant="photo-card" stats={animatedStats} />
            </div>
        </section>
    );
}
