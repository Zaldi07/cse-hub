import { Head, router } from '@inertiajs/react';
import { CheckCircle2, Download, Search, XCircle } from 'lucide-react';
import { useState } from 'react';
import type { FormEvent } from 'react';
import { StatusBadge } from '@/components/cse/status-badge';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import admin from '@/routes/admin';
import type { AchievementItem } from '@/types';

type AccreditationProps = {
    achievements: { data: AchievementItem[] };
    counts: {
        pending: number;
        verified: number;
        rejected: number;
    };
    filters: {
        status: string;
        kind: string;
        level: string;
        search: string;
    };
};

export default function AdminAccreditation({
    achievements,
    counts,
    filters,
}: AccreditationProps) {
    const [search, setSearch] = useState(filters.search);

    const changeFilter = (nextStatus: string, nextSearch = search): void => {
        router.get(
            admin.accreditation.index.url({
                query: {
                    status: nextStatus,
                    search: nextSearch || undefined,
                },
            }),
            {},
            { preserveState: true, replace: true },
        );
    };

    const submitSearch = (event: FormEvent): void => {
        event.preventDefault();
        changeFilter(filters.status, search);
    };

    const verifyItem = (id: number, status: 'verified' | 'rejected'): void => {
        router.patch(admin.accreditation.verify.url(id), {
            verification_status: status,
            verification_note:
                status === 'verified'
                    ? 'Dokumen prestasi/sertifikasi valid untuk rekap akreditasi.'
                    : 'Bukti dokumen belum memenuhi standar verifikasi.',
        });
    };

    return (
        <>
            <Head title="Verifikasi & Rekap Akreditasi | CSE.hub" />

            <div className="flex flex-1 flex-col gap-6 p-4 lg:p-6">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                    <div>
                        <h1 className="text-2xl font-semibold tracking-tight">
                            Verifikasi &amp; Rekap Akreditasi
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Validasi prestasi dan sertifikasi mahasiswa untuk
                            pelaporan akreditasi prodi.
                        </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                        <form
                            onSubmit={submitSearch}
                            className="flex items-center gap-2"
                        >
                            <div className="relative">
                                <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
                                <Input
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    placeholder="Cari judul atau NIM..."
                                    className="h-9 w-56 rounded-lg bg-card pr-4 pl-10"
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
                        <Button asChild size="sm">
                            <a href={admin.accreditation.export.url()}>
                                <Download className="mr-1.5 size-3.5" />
                                Ekspor CSV
                            </a>
                        </Button>
                    </div>
                </div>

                <Tabs
                    value={filters.status}
                    onValueChange={(val) => changeFilter(val)}
                >
                    <TabsList>
                        <TabsTrigger value="all">Semua</TabsTrigger>
                        <TabsTrigger value="pending">
                            Menunggu ({counts.pending})
                        </TabsTrigger>
                        <TabsTrigger value="verified">
                            Terverifikasi ({counts.verified})
                        </TabsTrigger>
                        <TabsTrigger value="rejected">
                            Ditolak ({counts.rejected})
                        </TabsTrigger>
                    </TabsList>
                </Tabs>

                <Card>
                    <CardContent className="p-0">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Mahasiswa</TableHead>
                                    <TableHead>
                                        Prestasi / Sertifikasi
                                    </TableHead>
                                    <TableHead>Tingkat &amp; Tahun</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead className="text-right">
                                        Aksi
                                    </TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {achievements.data.length === 0 ? (
                                    <TableRow>
                                        <TableCell
                                            colSpan={5}
                                            className="py-10 text-center text-xs text-muted-foreground"
                                        >
                                            Tidak ada data prestasi pada filter
                                            ini.
                                        </TableCell>
                                    </TableRow>
                                ) : (
                                    achievements.data.map((item) => (
                                        <TableRow key={item.id}>
                                            <TableCell>
                                                <div className="text-sm font-medium">
                                                    {item.user?.name}
                                                </div>
                                                <div className="font-mono text-xs text-muted-foreground">
                                                    {item.user?.nim ?? '-'}
                                                </div>
                                            </TableCell>
                                            <TableCell>
                                                <div className="text-sm font-medium">
                                                    {item.title}
                                                </div>
                                                <div className="text-xs text-muted-foreground">
                                                    {item.organizer}
                                                </div>
                                            </TableCell>
                                            <TableCell>
                                                <Badge
                                                    variant="secondary"
                                                    className="capitalize"
                                                >
                                                    {item.level} · {item.year}
                                                </Badge>
                                            </TableCell>
                                            <TableCell>
                                                <StatusBadge
                                                    variant={
                                                        item.verification_status ===
                                                        'verified'
                                                            ? 'approved'
                                                            : item.verification_status ===
                                                                'rejected'
                                                              ? 'rejected'
                                                              : 'pending'
                                                    }
                                                >
                                                    {item.verification_status ===
                                                    'verified'
                                                        ? 'Terverifikasi'
                                                        : item.verification_status ===
                                                            'rejected'
                                                          ? 'Ditolak'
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
                                                            verifyItem(
                                                                item.id,
                                                                'verified',
                                                            )
                                                        }
                                                    >
                                                        <CheckCircle2 className="mr-1 size-3.5" />
                                                        Verifikasi
                                                    </Button>
                                                    <Button
                                                        type="button"
                                                        size="sm"
                                                        variant="outline"
                                                        className="text-destructive hover:text-destructive"
                                                        onClick={() =>
                                                            verifyItem(
                                                                item.id,
                                                                'rejected',
                                                            )
                                                        }
                                                    >
                                                        <XCircle className="mr-1 size-3.5" />
                                                        Tolak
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
        </>
    );
}

AdminAccreditation.layout = {
    breadcrumbs: [
        { title: 'Dashboard Admin Prodi', href: admin.dashboard() },
        { title: 'Verifikasi Akreditasi', href: admin.accreditation.index() },
    ],
};
