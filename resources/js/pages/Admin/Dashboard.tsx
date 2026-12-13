import { Head, Link } from '@inertiajs/react';
import {
    Award,
    Briefcase,
    CheckSquare,
    Clock,
    Download,
    FolderGit2,
    Users,
} from 'lucide-react';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import { StatusBadge } from '@/components/cse/status-badge';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import {
    ChartContainer,
    ChartTooltip,
    ChartTooltipContent,
} from '@/components/ui/chart';
import type { ChartConfig } from '@/components/ui/chart';
import admin from '@/routes/admin';
import type { AchievementItem } from '@/types';

type AdminDashboardProps = {
    stats: {
        students: number;
        lecturers: number;
        works: number;
        pendingWorks: number;
        verifiedAchievements: number;
        pendingAchievements: number;
        openOpportunities: number;
    };
    worksByCategory: { name: string; total: number }[];
    achievementsByYear: { year: string; total: number }[];
    recentPendingAchievements: AchievementItem[];
};

const categoryChartConfig: ChartConfig = {
    total: {
        label: 'Karya',
        color: 'var(--chart-1)',
    },
};

const achievementChartConfig: ChartConfig = {
    total: {
        label: 'Prestasi Terverifikasi',
        color: 'var(--chart-2)',
    },
};

export default function AdminDashboard({
    stats,
    worksByCategory,
    achievementsByYear,
    recentPendingAchievements,
}: AdminDashboardProps) {
    return (
        <>
            <Head title="Dashboard Admin Prodi | CSE.hub" />

            <div className="flex flex-1 flex-col gap-6 p-4 lg:p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                        <h1 className="text-2xl font-semibold tracking-tight">
                            Dashboard Admin Prodi
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Statistik karya mahasiswa, verifikasi akreditasi,
                            dan rekap data Program Studi Pendidikan Ilmu
                            Komputer.
                        </p>
                    </div>
                    <Button asChild size="sm" variant="outline">
                        <a href={admin.accreditation.export.url()}>
                            <Download className="mr-1.5 size-3.5" />
                            Ekspor Rekap Akreditasi (CSV)
                        </a>
                    </Button>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardDescription>
                                Mahasiswa &amp; Dosen
                            </CardDescription>
                            <Users className="size-4 text-primary" />
                        </CardHeader>
                        <CardContent>
                            <p className="font-mono text-2xl font-semibold tabular-nums">
                                {stats.students} / {stats.lecturers}
                            </p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardDescription>
                                Karya Terpublikasi
                            </CardDescription>
                            <FolderGit2 className="size-4 text-primary" />
                        </CardHeader>
                        <CardContent>
                            <p className="font-mono text-2xl font-semibold tabular-nums">
                                {stats.works}
                            </p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardDescription>
                                Prestasi Terverifikasi
                            </CardDescription>
                            <Award className="size-4 text-emerald-500" />
                        </CardHeader>
                        <CardContent>
                            <p className="font-mono text-2xl font-semibold tabular-nums">
                                {stats.verifiedAchievements}
                            </p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardDescription>
                                Menunggu Verifikasi
                            </CardDescription>
                            <Clock className="size-4 text-amber-500" />
                        </CardHeader>
                        <CardContent>
                            <p className="font-mono text-2xl font-semibold tabular-nums">
                                {stats.pendingAchievements + stats.pendingWorks}
                            </p>
                        </CardContent>
                    </Card>
                </div>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-base">
                                Distribusi Karya per Kategori
                            </CardTitle>
                            <CardDescription>
                                Jumlah karya terpublikasi di setiap kategori.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <ChartContainer
                                config={categoryChartConfig}
                                className="h-64 w-full"
                            >
                                <BarChart data={worksByCategory}>
                                    <CartesianGrid vertical={false} />
                                    <XAxis
                                        dataKey="name"
                                        tickLine={false}
                                        axisLine={false}
                                        tickMargin={8}
                                        fontSize={12}
                                    />
                                    <YAxis
                                        allowDecimals={false}
                                        tickLine={false}
                                        axisLine={false}
                                        fontSize={12}
                                    />
                                    <ChartTooltip
                                        content={<ChartTooltipContent />}
                                    />
                                    <Bar
                                        dataKey="total"
                                        fill="var(--color-total)"
                                        radius={[6, 6, 0, 0]}
                                    />
                                </BarChart>
                            </ChartContainer>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle className="text-base">
                                Prestasi Terverifikasi per Tahun
                            </CardTitle>
                            <CardDescription>
                                Rekap prestasi dan sertifikasi untuk akreditasi
                                prodi.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <ChartContainer
                                config={achievementChartConfig}
                                className="h-64 w-full"
                            >
                                <BarChart data={achievementsByYear}>
                                    <CartesianGrid vertical={false} />
                                    <XAxis
                                        dataKey="year"
                                        tickLine={false}
                                        axisLine={false}
                                        tickMargin={8}
                                        fontSize={12}
                                    />
                                    <YAxis
                                        allowDecimals={false}
                                        tickLine={false}
                                        axisLine={false}
                                        fontSize={12}
                                    />
                                    <ChartTooltip
                                        content={<ChartTooltipContent />}
                                    />
                                    <Bar
                                        dataKey="total"
                                        fill="var(--color-total)"
                                        radius={[6, 6, 0, 0]}
                                    />
                                </BarChart>
                            </ChartContainer>
                        </CardContent>
                    </Card>
                </div>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between">
                        <div>
                            <CardTitle className="text-base">
                                Antrean Verifikasi Prestasi &amp; Sertifikasi
                            </CardTitle>
                            <CardDescription>
                                Pengajuan terbaru dari mahasiswa yang menunggu
                                validasi akreditasi.
                            </CardDescription>
                        </div>
                        <Button asChild size="sm" variant="outline">
                            <Link href={admin.accreditation.index()}>
                                <CheckSquare className="mr-1.5 size-3.5" />
                                Kelola Verifikasi
                            </Link>
                        </Button>
                    </CardHeader>
                    <CardContent>
                        {recentPendingAchievements.length === 0 ? (
                            <p className="py-6 text-center text-xs text-muted-foreground">
                                Seluruh prestasi mahasiswa telah diverifikasi.
                            </p>
                        ) : (
                            <div className="divide-y divide-border">
                                {recentPendingAchievements.map((item) => (
                                    <div
                                        key={item.id}
                                        className="flex flex-wrap items-center justify-between gap-3 py-3"
                                    >
                                        <div>
                                            <p className="text-sm font-medium">
                                                {item.title}
                                            </p>
                                            <p className="text-xs text-muted-foreground">
                                                {item.user?.name} (NIM{' '}
                                                {item.user?.nim ?? '-'})
                                                &middot; {item.organizer}{' '}
                                                &middot; {item.year}
                                            </p>
                                        </div>
                                        <StatusBadge variant="pending">
                                            Menunggu
                                        </StatusBadge>
                                    </div>
                                ))}
                            </div>
                        )}
                    </CardContent>
                </Card>

                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <Briefcase className="size-3.5" />
                    <span>
                        Lowongan aktif saat ini: {stats.openOpportunities}
                    </span>
                </div>
            </div>
        </>
    );
}

AdminDashboard.layout = {
    breadcrumbs: [
        {
            title: 'Dashboard Admin Prodi',
            href: admin.dashboard(),
        },
    ],
};
