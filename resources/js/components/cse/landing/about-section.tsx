import { MaskedLineReveal, ScrollReveal } from '@/components/cse/motion-reveal';
import { SectionHeading } from '@/components/cse/section-heading';

const aboutPoints = [
    {
        number: '01',
        title: 'Repositori Karya',
        description:
            'Aplikasi, UI/UX, dan proyek riset lengkap dengan tautan GitHub.',
    },
    {
        number: '02',
        title: 'Media Skripsi Terkurasi',
        description:
            'Ditinjau dosen sebelum dibuka untuk unduhan dan ulasan publik.',
    },
    {
        number: '03',
        title: 'Talent Hub & Rekap Prodi',
        description:
            'Data portofolio, prestasi, dan sertifikasi untuk riset serta akreditasi.',
    },
    {
        number: '04',
        title: 'Asprak & Karier Alumni',
        description:
            'Peluang asisten praktikum dan lowongan alumni terhubung langsung ke portofolio.',
    },
] as const;

export function AboutSection() {
    return (
        <section
            id="tentang"
            className="flex min-h-[calc(100svh-65px)] scroll-mt-[65px] items-start bg-background pt-10 pb-14 lg:pt-16 lg:pb-20"
        >
            <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
                <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
                    <div className="lg:col-span-5">
                        <div className="aspect-[10/11] w-full overflow-hidden rounded-2xl border border-border bg-muted">
                            <img
                                src="/images/landing/campus-building.jpg"
                                alt="Gedung Fakultas Pendidikan Matematika dan Ilmu Pengetahuan Alam UPI Bandung"
                                className="size-full object-cover"
                            />
                        </div>
                    </div>

                    <div className="flex flex-col lg:col-span-7">
                        <SectionHeading
                            title={
                                <MaskedLineReveal delay={0.04}>
                                    Tentang{' '}
                                    <span className="text-primary">
                                        CSE.HUB
                                    </span>
                                </MaskedLineReveal>
                            }
                        />

                        <ScrollReveal delay={0.14} y={12}>
                            <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-muted-foreground">
                                Portal repositori karya, media skripsi, dan
                                portofolio mahasiswa Pendidikan Ilmu Komputer
                                FPMIPA UPI.
                            </p>
                        </ScrollReveal>

                        <ol className="mt-7 divide-y divide-border border-y border-border">
                            {aboutPoints.map((point, index) => (
                                <li key={point.number}>
                                    <ScrollReveal
                                        delay={0.2 + index * 0.08}
                                        y={12}
                                    >
                                        <div className="grid grid-cols-[3.25rem_1fr] items-start gap-4 py-4">
                                            <span className="font-mono text-2xl leading-none font-semibold tracking-tight text-primary tabular-nums sm:text-[26px]">
                                                {point.number}
                                            </span>
                                            <div>
                                                <h3 className="text-sm font-semibold text-foreground">
                                                    {point.title}
                                                </h3>
                                                <p className="mt-1 text-[13px] leading-relaxed text-muted-foreground">
                                                    {point.description}
                                                </p>
                                            </div>
                                        </div>
                                    </ScrollReveal>
                                </li>
                            ))}
                        </ol>
                    </div>
                </div>
            </div>
        </section>
    );
}
