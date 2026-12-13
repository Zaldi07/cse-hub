import { useState } from 'react';
import { Bar, BarChart, CartesianGrid, Cell, XAxis, YAxis } from 'recharts';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import {
    ChartContainer,
    ChartLegend,
    ChartLegendContent,
    ChartTooltip,
    ChartTooltipContent,
} from '@/components/ui/chart';
import type { ChartConfig } from '@/components/ui/chart';
import { cn } from '@/lib/utils';

type ChartMode = 'pertumbuhan' | 'kategori';

const annualMetrics = [
    { year: '2022', thesisMedia: 7, projects: 11 },
    { year: '2023', thesisMedia: 10, projects: 15 },
    { year: '2024', thesisMedia: 13, projects: 18 },
    { year: '2025', thesisMedia: 15, projects: 21 },
    { year: '2026', thesisMedia: 17, projects: 21 },
];

const annualChartConfig = {
    thesisMedia: {
        label: 'Media Skripsi',
        color: 'var(--chart-1)',
    },
    projects: {
        label: 'Proyek & Riset',
        color: 'var(--chart-4)',
    },
} satisfies ChartConfig;

const categoryMetrics = [
    {
        key: 'skripsi',
        label: 'Media Skripsi',
        count: 62,
        fill: 'var(--color-skripsi)',
    },
    {
        key: 'web',
        label: 'Aplikasi Web',
        count: 41,
        fill: 'var(--color-web)',
    },
    {
        key: 'uiux',
        label: 'UI/UX & Gim',
        count: 26,
        fill: 'var(--color-uiux)',
    },
    {
        key: 'riset',
        label: 'Riset & AI',
        count: 19,
        fill: 'var(--color-riset)',
    },
];

const categoryChartConfig = {
    count: {
        label: 'Jumlah Karya',
    },
    skripsi: {
        label: 'Media Skripsi',
        color: 'var(--chart-1)',
    },
    web: {
        label: 'Aplikasi Web',
        color: 'var(--chart-2)',
    },
    uiux: {
        label: 'UI/UX & Gim',
        color: 'var(--chart-3)',
    },
    riset: {
        label: 'Riset & AI',
        color: 'var(--chart-4)',
    },
} satisfies ChartConfig;

type CseOverviewChartProps = {
    className?: string;
};

export function CseOverviewChart({ className }: CseOverviewChartProps) {
    const [mode, setMode] = useState<ChartMode>('pertumbuhan');

    return (
        <Card
            className={cn(
                'justify-between gap-3 rounded-2xl border-border py-5 shadow-none',
                className,
            )}
        >
            <CardHeader className="flex flex-col justify-between gap-3 border-b border-border px-5 pb-3.5 sm:flex-row sm:items-center">
                <div className="flex flex-col gap-1">
                    <CardTitle className="text-sm font-semibold">
                        Publikasi Karya Prodi
                    </CardTitle>
                    <CardDescription className="text-xs">
                        {mode === 'pertumbuhan'
                            ? 'Rekap karya mahasiswa Pendidikan Ilmu Komputer 2022–2026'
                            : 'Sebaran 148 karya berdasarkan rumpun bidang'}
                    </CardDescription>
                </div>

                <div
                    role="tablist"
                    aria-label="Mode grafik publikasi"
                    className="inline-flex w-fit rounded-lg border border-border bg-muted p-0.5"
                >
                    <button
                        type="button"
                        role="tab"
                        aria-selected={mode === 'pertumbuhan'}
                        onClick={() => setMode('pertumbuhan')}
                        className={cn(
                            'rounded-md px-3 py-1 text-xs font-medium transition-colors',
                            mode === 'pertumbuhan'
                                ? 'bg-card text-foreground shadow-xs'
                                : 'text-muted-foreground hover:text-foreground',
                        )}
                    >
                        Pertumbuhan
                    </button>
                    <button
                        type="button"
                        role="tab"
                        aria-selected={mode === 'kategori'}
                        onClick={() => setMode('kategori')}
                        className={cn(
                            'rounded-md px-3 py-1 text-xs font-medium transition-colors',
                            mode === 'kategori'
                                ? 'bg-card text-foreground shadow-xs'
                                : 'text-muted-foreground hover:text-foreground',
                        )}
                    >
                        Per Kategori
                    </button>
                </div>
            </CardHeader>

            <CardContent className="flex-1 px-5 pt-1">
                {mode === 'pertumbuhan' ? (
                    <ChartContainer
                        config={annualChartConfig}
                        className="h-[250px] w-full"
                    >
                        <BarChart
                            accessibilityLayer
                            data={annualMetrics}
                            margin={{ top: 8, right: 8, left: -18, bottom: 0 }}
                            barGap={6}
                        >
                            <CartesianGrid vertical={false} />
                            <XAxis
                                dataKey="year"
                                tickLine={false}
                                tickMargin={10}
                                axisLine={false}
                            />
                            <YAxis
                                tickLine={false}
                                axisLine={false}
                                tickMargin={8}
                                allowDecimals={false}
                            />
                            <ChartTooltip
                                cursor={false}
                                content={
                                    <ChartTooltipContent indicator="dot" />
                                }
                            />
                            <ChartLegend content={<ChartLegendContent />} />
                            <Bar
                                dataKey="thesisMedia"
                                fill="var(--color-thesisMedia)"
                                radius={4}
                                maxBarSize={26}
                            />
                            <Bar
                                dataKey="projects"
                                fill="var(--color-projects)"
                                radius={4}
                                maxBarSize={26}
                            />
                        </BarChart>
                    </ChartContainer>
                ) : (
                    <ChartContainer
                        config={categoryChartConfig}
                        className="h-[250px] w-full"
                    >
                        <BarChart
                            accessibilityLayer
                            data={categoryMetrics}
                            layout="vertical"
                            margin={{ top: 8, right: 20, left: 4, bottom: 8 }}
                        >
                            <CartesianGrid horizontal={false} />
                            <YAxis
                                dataKey="label"
                                type="category"
                                tickLine={false}
                                tickMargin={10}
                                axisLine={false}
                                width={108}
                            />
                            <XAxis
                                dataKey="count"
                                type="number"
                                tickLine={false}
                                axisLine={false}
                                tickMargin={8}
                            />
                            <ChartTooltip
                                cursor={false}
                                content={<ChartTooltipContent hideLabel />}
                            />
                            <Bar dataKey="count" radius={4} barSize={24}>
                                {categoryMetrics.map((entry) => (
                                    <Cell key={entry.key} fill={entry.fill} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ChartContainer>
                )}
            </CardContent>
        </Card>
    );
}
