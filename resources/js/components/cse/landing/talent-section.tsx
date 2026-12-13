import { ScrollReveal } from '@/components/cse/motion-reveal';
import type { TalentProfile } from '@/components/cse/talent-card';
import { TalentCarousel } from '@/components/cse/talent-carousel';
import profile from '@/routes/profile';
import talent from '@/routes/talent';

const talentProfiles: TalentProfile[] = [
    {
        id: '2201940',
        name: 'Fajar Alamsyah',
        bio: 'Web developer Laravel & React untuk sistem akademik.',
        worksCount: 6,
        achievementsCount: 4,
        image: '/images/landing/talent-fajar.jpg',
        verified: true,
        href: profile.show.url('fajar-alamsyah'),
    },
    {
        id: '2203105',
        name: 'Aulia Zahra',
        bio: 'Desainer UI/UX untuk media belajar dan aplikasi web.',
        worksCount: 5,
        achievementsCount: 3,
        image: '/images/landing/work-algovis.jpg',
        verified: true,
        href: profile.show.url('aulia-zahra'),
    },
    {
        id: '2305118',
        name: 'Bagas Hidayat',
        bio: 'Pengolahan citra dan machine learning berbasis Python.',
        worksCount: 4,
        achievementsCount: 2,
        image: '/images/landing/talent-bagas.jpg',
        verified: true,
        href: profile.show.url('bagas-hidayat'),
    },
    {
        id: '2201842',
        name: 'Nadia Kusuma',
        bio: 'Pengembang gim edukasi Python untuk siswa SMP–SMA.',
        worksCount: 5,
        achievementsCount: 3,
        image: '/images/landing/student-portrait.jpg',
        verified: true,
        href: profile.show.url('nadia-kusuma'),
    },
    {
        id: '2104812',
        name: 'Raka Nugraha',
        bio: 'Visualisasi interaktif algoritma graf dan struktur data.',
        worksCount: 7,
        achievementsCount: 5,
        image: '/images/landing/lab-impact.jpg',
        verified: true,
        href: profile.show.url('raka-nugraha'),
    },
    {
        id: '2203410',
        name: 'Siti Rahmawati',
        bio: 'Simulator gerbang logika dan perangkat ajar Informatika.',
        worksCount: 4,
        achievementsCount: 3,
        image: '/images/landing/hero-students.jpg',
        verified: true,
        href: profile.show.url('siti-rahmawati'),
    },
];

export function TalentSection() {
    return (
        <section
            id="talenta"
            className="flex min-h-[calc(100svh-65px)] scroll-mt-[65px] flex-col justify-center border-t border-border bg-background py-12 lg:py-16"
        >
            <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
                <ScrollReveal y={24}>
                    <TalentCarousel
                        profiles={talentProfiles}
                        directoryHref={talent.index.url()}
                    />
                </ScrollReveal>
            </div>
        </section>
    );
}
