import { Head, Link, router, useForm } from '@inertiajs/react';
import { CheckCircle2, ExternalLink, Search, XCircle } from 'lucide-react';
import { useState } from 'react';
import type { FormEvent } from 'react';
import { StatusBadge } from '@/components/cse/status-badge';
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
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import dosen from '@/routes/dosen';
import worksRoutes from '@/routes/works';
import type { WorkItem } from '@/types';

type PaginatedWorks = {
    data: WorkItem[];
};

type CurationsProps = {
    works: PaginatedWorks;
    counts: {
        pending: number;
        approved: number;
        rejected: number;
    };
    filters: {
        status: string;
        search: string;
    };
};

export default function DosenCurations({
    works,
    counts,
    filters,
}: CurationsProps) {
    const [search, setSearch] = useState(filters.search);
    const [rejectTarget, setRejectTarget] = useState<WorkItem | null>(null);

    const rejectForm = useForm({
        status: 'rejected',
        curation_note: '',
    });

    const changeFilter = (nextStatus: string, nextSearch = search): void => {
        router.get(
            dosen.curations.index.url({
                query: {
                    status: nextStatus,
                    search: nextSearch || undefined,
                },
            }),
            {},
            { preserveState: true, replace: true },
        );
    };

    const approveWork = (work: WorkItem): void => {
        router.patch(dosen.curations.update.url(work.id), {
            status: 'approved',
            curation_note:
                'Disetujui oleh dosen pembimbing untuk dipublikasikan pada katalog karya.',
        });
    };

    const submitReject = (event: FormEvent): void => {
        event.preventDefault();
        if (!rejectTarget) {
            return;
        }

        rejectForm.patch(dosen.curations.update.url(rejectTarget.id), {
            onSuccess: () => {
                setRejectTarget(null);
                rejectForm.reset('curation_note');
            },
        });
    };

    return (
        <>
            <Head title="Persetujuan Karya | CSE.hub" />

            <div className="flex flex-1 flex-col gap-6 p-4 lg:p-6">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                    <div>
                        <h1 className="text-2xl font-semibold tracking-tight">
                            Persetujuan Karya Mahasiswa
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Tinjau dan setujui karya mahasiswa bimbingan sebelum
                            ditampilkan di katalog publik.
                        </p>
                    </div>

                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                            changeFilter(filters.status, search);
                        }}
                        className="flex w-full max-w-xs items-center gap-2"
                    >
                        <div className="relative flex-1">
                            <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
                            <Input
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Cari judul atau NIM..."
                                className="h-9 rounded-lg bg-card pr-4 pl-10"
                            />
                        </div>
                        <Button
                            type="submit"
                            size="sm"
                            className="h-9 rounded-lg px-4 text-xs font-semibold"
                        >
                            Cari
                        </Button>
                    </form>
                </div>

                <Tabs
                    value={filters.status}
                    onValueChange={(val) => changeFilter(val)}
                >
                    <TabsList>
                        <TabsTrigger value="pending">
                            Menunggu ({counts.pending})
                        </TabsTrigger>
                        <TabsTrigger value="approved">
                            Disetujui ({counts.approved})
                        </TabsTrigger>
                        <TabsTrigger value="rejected">
                            Perlu Revisi ({counts.rejected})
                        </TabsTrigger>
                        <TabsTrigger value="all">Semua</TabsTrigger>
                    </TabsList>
                </Tabs>

                <Card>
                    <CardContent className="p-0">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Judul Karya</TableHead>
                                    <TableHead>Mahasiswa</TableHead>
                                    <TableHead>Kategori</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead className="text-right">
                                        Persetujuan
                                    </TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {works.data.length === 0 ? (
                                    <TableRow>
                                        <TableCell
                                            colSpan={5}
                                            className="py-10 text-center text-xs text-muted-foreground"
                                        >
                                            Tidak ada karya mahasiswa pada tab
                                            ini.
                                        </TableCell>
                                    </TableRow>
                                ) : (
                                    works.data.map((work) => (
                                        <TableRow key={work.id}>
                                            <TableCell className="max-w-xs">
                                                <Link
                                                    href={worksRoutes.show.url(
                                                        work.slug,
                                                    )}
                                                    className="inline-flex items-center gap-1.5 font-medium hover:text-primary"
                                                >
                                                    <span className="truncate">
                                                        {work.title}
                                                    </span>
                                                    <ExternalLink className="size-3 shrink-0" />
                                                </Link>
                                                {work.supervisor ? (
                                                    <p className="mt-0.5 truncate text-xs text-muted-foreground">
                                                        Pembimbing:{' '}
                                                        {work.supervisor.name}
                                                    </p>
                                                ) : null}
                                                {work.curation_note ? (
                                                    <p className="mt-1 truncate text-xs text-muted-foreground">
                                                        Catatan:{' '}
                                                        {work.curation_note}
                                                    </p>
                                                ) : null}
                                            </TableCell>
                                            <TableCell>
                                                <div className="text-sm font-medium">
                                                    {work.user?.name}
                                                </div>
                                                <div className="font-mono text-xs text-muted-foreground">
                                                    {work.user?.nim ?? '-'}
                                                </div>
                                            </TableCell>
                                            <TableCell>
                                                <Badge variant="secondary">
                                                    {work.category?.name ?? '-'}
                                                </Badge>
                                            </TableCell>
                                            <TableCell>
                                                <StatusBadge
                                                    variant={
                                                        work.status ===
                                                        'approved'
                                                            ? 'approved'
                                                            : work.status ===
                                                                'rejected'
                                                              ? 'rejected'
                                                              : 'pending'
                                                    }
                                                >
                                                    {work.status === 'approved'
                                                        ? 'Disetujui'
                                                        : work.status ===
                                                            'rejected'
                                                          ? 'Perlu Revisi'
                                                          : 'Menunggu'}
                                                </StatusBadge>
                                            </TableCell>
                                            <TableCell className="text-right">
                                                <div className="inline-flex items-center gap-2">
                                                    <Button
                                                        type="button"
                                                        size="sm"
                                                        variant="outline"
                                                        className="text-emerald-600 hover:text-emerald-700"
                                                        onClick={() =>
                                                            approveWork(work)
                                                        }
                                                    >
                                                        <CheckCircle2 className="mr-1 size-3.5" />
                                                        Setujui
                                                    </Button>
                                                    <Button
                                                        type="button"
                                                        size="sm"
                                                        variant="outline"
                                                        className="text-destructive hover:text-destructive"
                                                        onClick={() =>
                                                            setRejectTarget(
                                                                work,
                                                            )
                                                        }
                                                    >
                                                        <XCircle className="mr-1 size-3.5" />
                                                        Revisi
                                                    </Button>
                                                </div>
                                            </TableCell>
                                        </TableRow>
                                    ))
                                )}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </div>

            <Dialog
                open={rejectTarget !== null}
                onOpenChange={(open) => {
                    if (!open) {
                        setRejectTarget(null);
                    }
                }}
            >
                <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                        <DialogTitle>Catatan Revisi Karya</DialogTitle>
                        <DialogDescription>
                            Berikan catatan perbaikan untuk{' '}
                            <strong>{rejectTarget?.title}</strong> agar
                            mahasiswa dapat memperbarui karyanya.
                        </DialogDescription>
                    </DialogHeader>

                    <form onSubmit={submitReject} className="space-y-4">
                        <div className="space-y-1.5">
                            <Label htmlFor="curation_note">
                                Catatan Revisi
                            </Label>
                            <Textarea
                                id="curation_note"
                                rows={4}
                                required
                                value={rejectForm.data.curation_note}
                                onChange={(e) =>
                                    rejectForm.setData(
                                        'curation_note',
                                        e.target.value,
                                    )
                                }
                                placeholder="Contoh: Tambahkan panduan instalasi dan LKPD pada berkas ZIP."
                            />
                        </div>

                        <DialogFooter>
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => setRejectTarget(null)}
                            >
                                Batal
                            </Button>
                            <Button
                                type="submit"
                                variant="destructive"
                                disabled={rejectForm.processing}
                            >
                                Kirim Catatan Revisi
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>
        </>
    );
}

DosenCurations.layout = {
    breadcrumbs: [
        { title: 'Dashboard Dosen', href: dosen.dashboard() },
        { title: 'Persetujuan Karya', href: dosen.curations.index() },
    ],
};
