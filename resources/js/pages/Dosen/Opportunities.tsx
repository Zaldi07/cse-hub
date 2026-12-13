import { Head, Link, router, useForm } from '@inertiajs/react';
import {
    CheckCircle2,
    ExternalLink,
    Plus,
    Trash2,
    XCircle,
} from 'lucide-react';
import { useState } from 'react';
import type { FormEvent } from 'react';
import { StatusBadge } from '@/components/cse/status-badge';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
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
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import dosen from '@/routes/dosen';
import profile from '@/routes/profile';
import type {
    ApplicationItem,
    OpportunityItem,
    OpportunityType,
} from '@/types';

type OpportunityWithApplications = OpportunityItem & {
    applications: ApplicationItem[];
};

type DosenOpportunitiesProps = {
    opportunities: OpportunityWithApplications[];
};

export default function DosenOpportunities({
    opportunities,
}: DosenOpportunitiesProps) {
    const [createOpen, setCreateOpen] = useState(false);

    const form = useForm<{
        type: OpportunityType;
        title: string;
        organization: string;
        course_name: string;
        location: string;
        highlight: string;
        quota: string;
        tags: string;
        description: string;
        requirements: string;
    }>({
        type: 'asprak',
        title: '',
        organization: 'Lab Komputer FPMIPA',
        course_name: '',
        location: 'Kampus UPI, Bandung',
        highlight: '',
        quota: '4',
        tags: 'Praktikum, Semester 4-6',
        description: '',
        requirements: '',
    });

    const submitCreate = (event: FormEvent): void => {
        event.preventDefault();
        form.post(dosen.opportunities.store.url(), {
            onSuccess: () => {
                setCreateOpen(false);
                form.reset(
                    'title',
                    'course_name',
                    'description',
                    'requirements',
                );
            },
        });
    };

    const updateApplicationStatus = (
        applicationId: number,
        status: 'accepted' | 'rejected' | 'reviewed',
    ): void => {
        router.patch(dosen.applications.review.url(applicationId), {
            status,
            reviewer_note:
                status === 'accepted'
                    ? 'Selamat, Anda diterima sebagai Asisten Praktikum.'
                    : status === 'rejected'
                      ? 'Terima kasih telah mendaftar. Silakan coba pada kesempatan berikutnya.'
                      : 'Berkas portofolio sedang ditinjau.',
        });
    };

    return (
        <>
            <Head title="Lowongan & Seleksi Asprak | CSE.hub" />

            <div className="flex flex-1 flex-col gap-6 p-4 lg:p-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-semibold tracking-tight">
                            Lowongan &amp; Seleksi Pelamar
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Kelola lowongan Asisten Praktikum serta seleksi
                            pelamar berbasis portofolio CSE.hub.
                        </p>
                    </div>
                    <Button
                        type="button"
                        size="sm"
                        onClick={() => setCreateOpen(true)}
                    >
                        <Plus className="mr-1.5 size-3.5" />
                        Buka Lowongan Baru
                    </Button>
                </div>

                <div className="space-y-5">
                    {opportunities.map((opp) => (
                        <Card key={opp.id}>
                            <CardHeader className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                                <div>
                                    <div className="flex flex-wrap items-center gap-2">
                                        <Badge variant="secondary">
                                            {opp.type === 'asprak'
                                                ? 'Asprak'
                                                : 'Loker Alumni'}
                                        </Badge>
                                        <StatusBadge
                                            variant={
                                                opp.is_open
                                                    ? 'approved'
                                                    : 'neutral'
                                            }
                                        >
                                            {opp.is_open ? 'Dibuka' : 'Ditutup'}
                                        </StatusBadge>
                                    </div>
                                    <CardTitle className="mt-2 text-lg">
                                        {opp.title}
                                    </CardTitle>
                                    <CardDescription>
                                        {opp.organization}
                                        {opp.course_name
                                            ? ` · ${opp.course_name}`
                                            : ''}
                                    </CardDescription>
                                </div>

                                <div className="flex items-center gap-2">
                                    <Button
                                        type="button"
                                        variant="outline"
                                        size="sm"
                                        onClick={() =>
                                            router.patch(
                                                dosen.opportunities.toggle.url(
                                                    opp.id,
                                                ),
                                            )
                                        }
                                    >
                                        {opp.is_open
                                            ? 'Tutup Lowongan'
                                            : 'Buka Lagi'}
                                    </Button>
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="icon"
                                        className="text-destructive hover:text-destructive"
                                        onClick={() => {
                                            if (
                                                window.confirm(
                                                    'Hapus lowongan ini?',
                                                )
                                            ) {
                                                router.delete(
                                                    dosen.opportunities.destroy.url(
                                                        opp.id,
                                                    ),
                                                );
                                            }
                                        }}
                                    >
                                        <Trash2 className="size-4" />
                                    </Button>
                                </div>
                            </CardHeader>

                            <CardContent>
                                <h4 className="mb-3 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                                    Daftar Pelamar ({opp.applications.length})
                                </h4>

                                {opp.applications.length === 0 ? (
                                    <p className="rounded-lg border border-dashed border-border p-4 text-center text-xs text-muted-foreground">
                                        Belum ada pelamar untuk lowongan ini.
                                    </p>
                                ) : (
                                    <div className="divide-y divide-border rounded-lg border border-border">
                                        {opp.applications.map((app) => (
                                            <div
                                                key={app.id}
                                                className="flex flex-col justify-between gap-3 p-3.5 sm:flex-row sm:items-center"
                                            >
                                                <div className="space-y-1">
                                                    <div className="flex flex-wrap items-center gap-2">
                                                        <Link
                                                            href={profile.show.url(
                                                                app.user
                                                                    ?.username ??
                                                                    String(
                                                                        app.user
                                                                            ?.id ??
                                                                            '',
                                                                    ),
                                                            )}
                                                            className="inline-flex items-center gap-1 text-sm font-semibold hover:text-primary"
                                                        >
                                                            {app.user?.name}
                                                            <ExternalLink className="size-3" />
                                                        </Link>
                                                        <span className="font-mono text-xs text-muted-foreground">
                                                            {app.user?.nim ??
                                                                '-'}
                                                        </span>
                                                        <StatusBadge
                                                            variant={
                                                                app.status ===
                                                                'accepted'
                                                                    ? 'approved'
                                                                    : app.status ===
                                                                        'rejected'
                                                                      ? 'rejected'
                                                                      : 'pending'
                                                            }
                                                        >
                                                            {app.status}
                                                        </StatusBadge>
                                                    </div>
                                                    {app.motivation ? (
                                                        <p className="text-xs text-muted-foreground">
                                                            &ldquo;
                                                            {app.motivation}
                                                            &rdquo;
                                                        </p>
                                                    ) : null}
                                                </div>

                                                <div className="flex items-center gap-2">
                                                    <Button
                                                        type="button"
                                                        size="sm"
                                                        variant="outline"
                                                        className="text-emerald-600 hover:text-emerald-700"
                                                        onClick={() =>
                                                            updateApplicationStatus(
                                                                app.id,
                                                                'accepted',
                                                            )
                                                        }
                                                    >
                                                        <CheckCircle2 className="mr-1 size-3.5" />
                                                        Terima
                                                    </Button>
                                                    <Button
                                                        type="button"
                                                        size="sm"
                                                        variant="outline"
                                                        className="text-destructive hover:text-destructive"
                                                        onClick={() =>
                                                            updateApplicationStatus(
                                                                app.id,
                                                                'rejected',
                                                            )
                                                        }
                                                    >
                                                        <XCircle className="mr-1 size-3.5" />
                                                        Tolak
                                                    </Button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>

            <Dialog open={createOpen} onOpenChange={setCreateOpen}>
                <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
                    <DialogHeader>
                        <DialogTitle>Buka Lowongan Baru</DialogTitle>
                        <DialogDescription>
                            Tambahkan lowongan Asprak per mata kuliah atau
                            informasi karier alumni.
                        </DialogDescription>
                    </DialogHeader>

                    <form onSubmit={submitCreate} className="space-y-4">
                        <div className="grid grid-cols-2 gap-3">
                            <div className="space-y-1.5">
                                <Label>Jenis</Label>
                                <Select
                                    value={form.data.type}
                                    onValueChange={(value) =>
                                        form.setData(
                                            'type',
                                            value as OpportunityType,
                                        )
                                    }
                                >
                                    <SelectTrigger>
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="asprak">
                                            Asisten Praktikum
                                        </SelectItem>
                                        <SelectItem value="alumni">
                                            Loker Alumni
                                        </SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-1.5">
                                <Label htmlFor="opp_quota">Kuota</Label>
                                <Input
                                    id="opp_quota"
                                    type="number"
                                    value={form.data.quota}
                                    onChange={(e) =>
                                        form.setData('quota', e.target.value)
                                    }
                                />
                            </div>
                        </div>

                        <div className="space-y-1.5">
                            <Label htmlFor="opp_title">Judul Lowongan</Label>
                            <Input
                                id="opp_title"
                                required
                                value={form.data.title}
                                onChange={(e) =>
                                    form.setData('title', e.target.value)
                                }
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                            <div className="space-y-1.5">
                                <Label htmlFor="opp_org">Lab / Mitra</Label>
                                <Input
                                    id="opp_org"
                                    required
                                    value={form.data.organization}
                                    onChange={(e) =>
                                        form.setData(
                                            'organization',
                                            e.target.value,
                                        )
                                    }
                                />
                            </div>
                            <div className="space-y-1.5">
                                <Label htmlFor="opp_course">
                                    Mata Kuliah (Opsional)
                                </Label>
                                <Input
                                    id="opp_course"
                                    value={form.data.course_name}
                                    onChange={(e) =>
                                        form.setData(
                                            'course_name',
                                            e.target.value,
                                        )
                                    }
                                />
                            </div>
                        </div>

                        <div className="space-y-1.5">
                            <Label htmlFor="opp_tags">
                                Tag (pisahkan dengan koma)
                            </Label>
                            <Input
                                id="opp_tags"
                                value={form.data.tags}
                                onChange={(e) =>
                                    form.setData('tags', e.target.value)
                                }
                            />
                        </div>

                        <div className="space-y-1.5">
                            <Label htmlFor="opp_desc">Deskripsi Tugas</Label>
                            <Textarea
                                id="opp_desc"
                                rows={3}
                                required
                                value={form.data.description}
                                onChange={(e) =>
                                    form.setData('description', e.target.value)
                                }
                            />
                        </div>

                        <DialogFooter>
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => setCreateOpen(false)}
                            >
                                Batal
                            </Button>
                            <Button type="submit" disabled={form.processing}>
                                Publikasikan
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>
        </>
    );
}

DosenOpportunities.layout = {
    breadcrumbs: [
        { title: 'Dashboard Dosen', href: dosen.dashboard() },
        { title: 'Lowongan & Seleksi', href: dosen.opportunities.index() },
    ],
};
