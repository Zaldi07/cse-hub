import { Head, Link, router, useForm, usePage } from '@inertiajs/react';
import {
    Briefcase,
    CheckCircle2,
    ExternalLink,
    MapPin,
    Search,
} from 'lucide-react';
import { useState } from 'react';
import type { FormEvent } from 'react';
import { EmptyState } from '@/components/cse/empty-state';
import { SectionHeading } from '@/components/cse/section-heading';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';
import { login } from '@/routes';
import opportunitiesRoutes from '@/routes/opportunities';
import type { OpportunityItem } from '@/types';

type PaginatedOpportunities = {
    data: OpportunityItem[];
    links: { url: string | null; label: string; active: boolean }[];
};

type OpportunitiesIndexProps = {
    opportunities: PaginatedOpportunities;
    filters: {
        type: string;
        search: string;
    };
};

export default function OpportunitiesIndex({
    opportunities,
    filters,
}: OpportunitiesIndexProps) {
    const { auth } = usePage().props;
    const isMahasiswa = auth.user?.role === 'mahasiswa';

    const [search, setSearch] = useState(filters.search);
    const [selectedOpportunity, setSelectedOpportunity] =
        useState<OpportunityItem | null>(null);

    const applyForm = useForm({
        motivation: '',
    });

    const applyFilter = (
        overrides: Partial<OpportunitiesIndexProps['filters']>,
    ): void => {
        const next = { ...filters, search, ...overrides };
        router.get(
            opportunitiesRoutes.index.url({
                query: {
                    type: next.type || undefined,
                    search: next.search || undefined,
                },
            }),
            {},
            { preserveState: true, replace: true },
        );
    };

    const submitSearch = (event: FormEvent): void => {
        event.preventDefault();
        applyFilter({ search });
    };

    const submitApplication = (event: FormEvent): void => {
        event.preventDefault();
        if (!selectedOpportunity) {
            return;
        }

        applyForm.post(
            opportunitiesRoutes.apply.url(selectedOpportunity.slug),
            {
                onSuccess: () => {
                    setSelectedOpportunity(null);
                    applyForm.reset();
                },
            },
        );
    };

    return (
        <>
            <Head title="Lowongan Asprak & Loker Alumni | CSE.hub" />

            <section className="mx-auto max-w-7xl px-6 py-10 lg:px-10 lg:py-12">
                <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                    <SectionHeading
                        title={
                            <>
                                Asprak &amp;{' '}
                                <span className="text-primary">
                                    Loker Alumni
                                </span>
                            </>
                        }
                        subtitle="Peluang asisten praktikum terintegrasi portofolio mahasiswa serta informasi karier alumni Pilkom UPI."
                    />

                    <form
                        onSubmit={submitSearch}
                        className="flex w-full max-w-sm items-center gap-2"
                    >
                        <div className="relative flex-1">
                            <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                            <Input
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Cari mata kuliah, posisi, mitra..."
                                className="pl-9"
                            />
                        </div>
                        <Button type="submit" variant="secondary">
                            Cari
                        </Button>
                    </form>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-2">
                    {[
                        { value: '', label: 'Semua' },
                        { value: 'asprak', label: 'Asisten Praktikum' },
                        { value: 'alumni', label: 'Loker Alumni' },
                    ].map((tab) => (
                        <button
                            key={tab.value || 'all'}
                            type="button"
                            onClick={() => applyFilter({ type: tab.value })}
                            className={cn(
                                'cursor-pointer rounded-full px-4 py-1.5 text-xs font-medium transition-colors',
                                filters.type === tab.value
                                    ? 'bg-primary text-primary-foreground'
                                    : 'border border-border bg-card text-muted-foreground hover:text-foreground',
                            )}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>

                <div className="mt-8">
                    {opportunities.data.length === 0 ? (
                        <EmptyState
                            icon={Briefcase}
                            title="Belum ada lowongan terbuka"
                            description="Periksa kembali filter atau kunjungi halaman ini secara berkala."
                        />
                    ) : (
                        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                            {opportunities.data.map((item) => (
                                <Card
                                    key={item.id}
                                    className="flex h-full flex-col justify-between"
                                >
                                    <CardContent className="space-y-4 pt-6">
                                        <div className="flex items-start justify-between gap-2">
                                            <div>
                                                <Badge
                                                    variant="secondary"
                                                    className="mb-2 text-[11px]"
                                                >
                                                    {item.type === 'asprak'
                                                        ? 'Asisten Praktikum'
                                                        : 'Loker Alumni'}
                                                </Badge>
                                                <p className="text-xs font-medium text-muted-foreground">
                                                    {item.organization}
                                                </p>
                                                <h3 className="mt-1 text-base font-semibold text-foreground">
                                                    {item.title}
                                                </h3>
                                            </div>
                                        </div>

                                        <p className="line-clamp-3 text-xs leading-relaxed text-muted-foreground">
                                            {item.description}
                                        </p>

                                        {item.tags.length > 0 ? (
                                            <div className="flex flex-wrap gap-1.5">
                                                {item.tags.map((tag) => (
                                                    <Badge
                                                        key={tag}
                                                        variant="outline"
                                                        className="text-[11px]"
                                                    >
                                                        {tag}
                                                    </Badge>
                                                ))}
                                            </div>
                                        ) : null}

                                        <div className="flex items-center justify-between border-t border-border/70 pt-3 text-xs">
                                            <div className="text-muted-foreground">
                                                {item.highlight ? (
                                                    <span className="block font-semibold text-foreground">
                                                        {item.highlight}
                                                    </span>
                                                ) : null}
                                                {item.location ? (
                                                    <span className="inline-flex items-center gap-1">
                                                        <MapPin className="size-3" />
                                                        {item.location}
                                                    </span>
                                                ) : null}
                                            </div>

                                            {item.type === 'alumni' &&
                                            item.external_url ? (
                                                <Button
                                                    asChild
                                                    size="sm"
                                                    variant="outline"
                                                >
                                                    <a
                                                        href={item.external_url}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                    >
                                                        Detail
                                                        <ExternalLink className="ml-1.5 size-3.5" />
                                                    </a>
                                                </Button>
                                            ) : item.has_applied ? (
                                                <Badge
                                                    variant="secondary"
                                                    className="gap-1 text-emerald-700 dark:text-emerald-400"
                                                >
                                                    <CheckCircle2 className="size-3.5" />
                                                    Sudah Melamar
                                                </Badge>
                                            ) : isMahasiswa ? (
                                                <Button
                                                    type="button"
                                                    size="sm"
                                                    onClick={() =>
                                                        setSelectedOpportunity(
                                                            item,
                                                        )
                                                    }
                                                >
                                                    Lamar Asprak
                                                </Button>
                                            ) : auth.user ? null : (
                                                <Button
                                                    asChild
                                                    size="sm"
                                                    variant="outline"
                                                >
                                                    <Link href={login()}>
                                                        Masuk untuk Lamar
                                                    </Link>
                                                </Button>
                                            )}
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    )}
                </div>
            </section>

            <Dialog
                open={selectedOpportunity !== null}
                onOpenChange={(open) => {
                    if (!open) {
                        setSelectedOpportunity(null);
                    }
                }}
            >
                <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                        <DialogTitle>
                            Lamar: {selectedOpportunity?.title}
                        </DialogTitle>
                        <DialogDescription>
                            Profil portofolio CSE.hub Anda (karya, keahlian, dan
                            prestasi) akan dilampirkan secara otomatis ke dosen
                            pengampu.
                        </DialogDescription>
                    </DialogHeader>

                    <form onSubmit={submitApplication} className="space-y-4">
                        <div className="space-y-1.5">
                            <Label htmlFor="motivation">
                                Catatan Singkat / Motivasi (Opsional)
                            </Label>
                            <Textarea
                                id="motivation"
                                rows={4}
                                value={applyForm.data.motivation}
                                onChange={(e) =>
                                    applyForm.setData(
                                        'motivation',
                                        e.target.value,
                                    )
                                }
                                placeholder="Ceritakan pengalaman praktikum atau proyek relevan yang pernah Anda buat..."
                            />
                        </div>

                        <DialogFooter>
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => setSelectedOpportunity(null)}
                            >
                                Batal
                            </Button>
                            <Button
                                type="submit"
                                disabled={applyForm.processing}
                            >
                                Kirim Lamaran
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>
        </>
    );
}
