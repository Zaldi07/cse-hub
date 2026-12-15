import { Head, Link } from '@inertiajs/react';
import {
    ArrowRight,
    Briefcase,
    CheckSquare,
    Clock,
    GraduationCap,
    Users,
} from 'lucide-react';
import { StatusBadge } from '@/components/cse/status-badge';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import dosen from '@/routes/dosen';
import profile from '@/routes/profile';
import worksRoutes from '@/routes/works';
import type { ApplicationItem, WorkItem } from '@/types';

type DosenDashboardProps = {
    stats: {
        pendingCurations: number;
        approvedThesis: number;
        openOpportunities: number;
        pendingApplicants: number;
        totalStudents: number;
    };
    pendingCurations: WorkItem[];
    recentApplications: ApplicationItem[];
};

export default function DosenDashboard({
    stats,
    pendingCurations,
    recentApplications,
}: DosenDashboardProps) {
    return (
        <>
            <Head title="Dashboard Dosen | CSE.hub" />

            <div className="flex flex-1 flex-col gap-6 p-4 lg:p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                        <h1 className="text-2xl font-semibold tracking-tight">
                            Dashboard Dosen
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Ringkasan persetujuan karya mahasiswa bimbingan,
                            talenta riset, dan seleksi asisten praktikum.
                        </p>
                    </div>
                    <Button asChild size="sm">
                        <Link href={dosen.curations.index()}>
                            Buka Persetujuan Karya
                            <ArrowRight className="ml-1.5 size-3.5" />
                        </Link>
                    </Button>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardDescription>
                                Menunggu Persetujuan
                            </CardDescription>
                            <Clock className="size-4 text-amber-500" />
                        </CardHeader>
                        <CardContent>
                            <p className="font-mono text-2xl font-semibold tabular-nums">
                                {stats.pendingCurations}
                            </p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardDescription>Karya Disetujui</CardDescription>
                            <CheckSquare className="size-4 text-primary" />
                        </CardHeader>
                        <CardContent>
                            <p className="font-mono text-2xl font-semibold tabular-nums">
                                {stats.approvedThesis}
                            </p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardDescription>Pelamar Asprak</CardDescription>
                            <Briefcase className="size-4 text-primary" />
                        </CardHeader>
                        <CardContent>
                            <p className="font-mono text-2xl font-semibold tabular-nums">
                                {stats.pendingApplicants}
                            </p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardDescription>Mahasiswa Aktif</CardDescription>
                            <Users className="size-4 text-primary" />
                        </CardHeader>
                        <CardContent>
                            <p className="font-mono text-2xl font-semibold tabular-nums">
                                {stats.totalStudents}
                            </p>
                        </CardContent>
                    </Card>
                </div>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between">
                            <div>
                                <CardTitle className="text-base">
                                    Antrean Persetujuan Karya
                                </CardTitle>
                                <CardDescription>
                                    Karya mahasiswa bimbingan yang menunggu
                                    tinjauan dosen pembimbing.
                                </CardDescription>
                            </div>
                            <Button asChild variant="outline" size="sm">
                                <Link href={dosen.curations.index()}>
                                    Lihat Semua
                                </Link>
                            </Button>
                        </CardHeader>
                        <CardContent>
                            {pendingCurations.length === 0 ? (
                                <p className="py-6 text-center text-xs text-muted-foreground">
                                    Tidak ada karya mahasiswa yang menunggu
                                    persetujuan.
                                </p>
                            ) : (
                                <div className="divide-y divide-border">
                                    {pendingCurations.map((work) => (
                                        <div
                                            key={work.id}
                                            className="flex items-center justify-between gap-3 py-3"
                                        >
                                            <div className="min-w-0">
                                                <Link
                                                    href={worksRoutes.show.url(
                                                        work.slug,
                                                    )}
                                                    className="block truncate text-sm font-medium hover:text-primary"
                                                >
                                                    {work.title}
                                                </Link>
                                                <p className="text-xs text-muted-foreground">
                                                    {work.user?.name} &middot;{' '}
                                                    {work.category?.name}
                                                </p>
                                            </div>
                                            <StatusBadge variant="pending">
                                                Pending
                                            </StatusBadge>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between">
                            <div>
                                <CardTitle className="text-base">
                                    Pelamar Asprak Terbaru
                                </CardTitle>
                                <CardDescription>
                                    Mahasiswa pendaftar pada lowongan Anda.
                                </CardDescription>
                            </div>
                            <Button asChild variant="outline" size="sm">
                                <Link href={dosen.opportunities.index()}>
                                    Kelola
                                </Link>
                            </Button>
                        </CardHeader>
                        <CardContent>
                            {recentApplications.length === 0 ? (
                                <p className="py-6 text-center text-xs text-muted-foreground">
                                    Belum ada pelamar Asprak terbaru.
                                </p>
                            ) : (
                                <div className="divide-y divide-border">
                                    {recentApplications.map((app) => (
                                        <div
                                            key={app.id}
                                            className="flex items-center justify-between gap-3 py-3"
                                        >
                                            <div className="min-w-0">
                                                <Link
                                                    href={profile.show.url(
                                                        app.user?.username ??
                                                            String(
                                                                app.user?.id ??
                                                                    '',
                                                            ),
                                                    )}
                                                    className="inline-flex items-center gap-1.5 text-sm font-medium hover:text-primary"
                                                >
                                                    <GraduationCap className="size-3.5 text-muted-foreground" />
                                                    {app.user?.name}
                                                </Link>
                                                <p className="truncate text-xs text-muted-foreground">
                                                    {app.opportunity?.title}
                                                </p>
                                            </div>
                                            <StatusBadge
                                                variant={
                                                    app.status === 'accepted'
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
                                    ))}
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </>
    );
}

DosenDashboard.layout = {
    breadcrumbs: [
        {
            title: 'Dashboard Dosen',
            href: dosen.dashboard(),
        },
    ],
};
