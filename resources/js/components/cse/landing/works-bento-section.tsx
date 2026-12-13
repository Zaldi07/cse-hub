import { Link } from '@inertiajs/react';
import { ArrowRight } from 'lucide-react';
import { ScrollReveal } from '@/components/cse/motion-reveal';
import { SectionHeading } from '@/components/cse/section-heading';
import { WorkBentoCard } from '@/components/cse/work-bento-card';
import type { CuratedWork } from '@/components/cse/work-bento-card';
import { Button } from '@/components/ui/button';
import works from '@/routes/works';

const curatedWorks: CuratedWork[] = [
    {
        id: 'algovis',
        slug: 'algovis-struktur-data-graf',
        title: 'AlgoVis: Struktur Data & Graf',
        category: 'Media Skripsi',
        author: 'Raka Nugraha',
        initials: 'RN',
        downloads: 318,
        tech: 'TypeScript',
        stars: 42,
        image: '/images/landing/work-algovis.jpg',
        verified: true,
        statusLabel: 'Disetujui Dosen',
    },
    {
        id: 'pyquest',
        slug: 'pyquest-python-dasar',
        title: 'PyQuest: Python Dasar',
        category: 'Gim Edukasi',
        author: 'Nadia Kusuma',
        initials: 'NK',
        downloads: 409,
        tech: 'Python',
        stars: 51,
        image: '/images/landing/work-pyquest.jpg',
        verified: true,
        statusLabel: 'Disetujui Dosen',
    },
    {
        id: 'logicgate',
        slug: 'logicgate-studio',
        title: 'LogicGate Studio',
        category: 'Media Skripsi',
        author: 'Siti Rahmawati',
        initials: 'SR',
        downloads: 214,
        tech: 'TypeScript',
        stars: 29,
        image: '/images/landing/work-logicgate.jpg',
        verified: true,
        statusLabel: 'Disetujui Dosen',
    },
];

export function WorksBentoSection() {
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
                            subtitle="148 karya terpublikasi, 62 media skripsi terkurasi, dan 94 kontributor mahasiswa."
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
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12">
                        <WorkBentoCard
                            work={curatedWorks[0]}
                            featured
                            className="md:col-span-2 lg:col-span-7 lg:row-span-2"
                        />
                        <WorkBentoCard
                            work={curatedWorks[1]}
                            className="lg:col-span-5"
                        />
                        <WorkBentoCard
                            work={curatedWorks[2]}
                            className="lg:col-span-5"
                        />
                    </div>
                </ScrollReveal>
            </div>
        </section>
    );
}
