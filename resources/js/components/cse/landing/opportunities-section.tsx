import { Link } from '@inertiajs/react';
import { Briefcase } from 'lucide-react';
import { useState } from 'react';
import { EmptyState } from '@/components/cse/empty-state';
import { ScrollReveal } from '@/components/cse/motion-reveal';
import { OpportunityCard } from '@/components/cse/opportunity-card';
import type { CareerOpening } from '@/components/cse/opportunity-card';
import { SectionHeading } from '@/components/cse/section-heading';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import opportunities from '@/routes/opportunities';
import type { OpportunityItem } from '@/types';

const filterTabs = [
    { key: 'all', label: 'Semua' },
    { key: 'asprak', label: 'Asprak' },
    { key: 'alumni', label: 'Loker Alumni' },
] as const;

const tintCycle: readonly CareerOpening['tint'][] = [
    'blue',
    'emerald',
    'amber',
    'violet',
    'sky',
    'rose',
];

const iconCycleByKind: Record<
    'asprak' | 'alumni',
    readonly CareerOpening['icon'][]
> = {
    asprak: ['code', 'binary', 'database'],
    alumni: ['briefcase', 'graduation', 'palette'],
};

function formatDeadline(deadline: string | null): string {
    if (!deadline) {
        return 'Terbuka';
    }

    const parsed = new Date(deadline);
    if (Number.isNaN(parsed.getTime())) {
        return 'Terbuka';
    }

    return `Tutup ${new Intl.DateTimeFormat('id-ID', {
        day: 'numeric',
        month: 'short',
    }).format(parsed)}`;
}

type OpportunitiesSectionProps = {
    openings: OpportunityItem[];
};

export function OpportunitiesSection({ openings }: OpportunitiesSectionProps) {
    const [openingFilter, setOpeningFilter] = useState<
        'all' | 'asprak' | 'alumni'
    >('all');

    const mappedOpenings: CareerOpening[] = openings.map((item, index) => {
        const iconPool = iconCycleByKind[item.type];

        return {
            id: String(item.id),
            kind: item.type,
            organization: item.organization,
            title: item.title,
            postedAt: formatDeadline(item.deadline),
            tags: item.tags ?? [],
            highlight:
                item.highlight ??
                (item.quota ? `${item.quota} Kuota` : 'Terbuka'),
            location: item.location ?? 'Kampus UPI, Bandung',
            tint: tintCycle[index % tintCycle.length],
            icon: iconPool[index % iconPool.length],
            href: opportunities.index.url({ query: { type: item.type } }),
        };
    });

    const filteredOpenings =
        openingFilter === 'all'
            ? mappedOpenings
            : mappedOpenings.filter((item) => item.kind === openingFilter);

    return (
        <section
            id="lowongan"
            className="flex min-h-[calc(100svh-65px)] scroll-mt-[65px] flex-col justify-center border-t border-border bg-background py-14 lg:py-16"
        >
            <div className="mx-auto flex w-full max-w-7xl flex-col gap-9 px-6 lg:px-10">
                <ScrollReveal y={18}>
                    <div className="flex flex-col items-center gap-4 text-center">
                        <SectionHeading
                            align="center"
                            title={
                                <>
                                    Asprak &amp;{' '}
                                    <span className="text-primary">
                                        Loker Alumni
                                    </span>
                                </>
                            }
                            subtitle="Peluang asisten praktikum dan karier alumni terhubung dengan portofolio CSE.hub."
                        />

                        <Tabs
                            value={openingFilter}
                            onValueChange={(value) =>
                                setOpeningFilter(
                                    value as 'all' | 'asprak' | 'alumni',
                                )
                            }
                            className="items-center pt-1"
                        >
                            <TabsList>
                                {filterTabs.map((tab) => (
                                    <TabsTrigger key={tab.key} value={tab.key}>
                                        {tab.label}
                                    </TabsTrigger>
                                ))}
                            </TabsList>
                        </Tabs>
                    </div>
                </ScrollReveal>

                <ScrollReveal delay={0.08} y={22}>
                    {filteredOpenings.length === 0 ? (
                        <EmptyState
                            icon={Briefcase}
                            title="Belum ada lowongan terbuka"
                            description="Lowongan asisten praktikum dan karier alumni yang dibuka akan tampil di sini."
                        />
                    ) : (
                        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                            {filteredOpenings.map((opening) => (
                                <OpportunityCard
                                    key={opening.id}
                                    opening={opening}
                                />
                            ))}
                        </div>
                    )}
                </ScrollReveal>

                <div className="flex justify-center">
                    <Link
                        href={opportunities.index()}
                        className="inline-flex items-center justify-center rounded-full border border-border bg-secondary px-6 py-2.5 text-xs font-medium text-primary transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                    >
                        Lihat Semua Lowongan
                    </Link>
                </div>
            </div>
        </section>
    );
}
