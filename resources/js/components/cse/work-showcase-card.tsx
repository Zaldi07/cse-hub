import { Link } from '@inertiajs/react';
import { BadgeCheck, Download, Star } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
import worksRoutes from '@/routes/works';
import type { WorkItem } from '@/types';

type WorkShowcaseCardProps = {
    work: WorkItem;
    className?: string;
};

function formatCompactCount(value: number): string {
    if (value >= 1000) {
        const formatted = (value / 1000).toFixed(1).replace(/\.0$/, '');
        return `${formatted}k`;
    }

    return String(value);
}

function getInitials(name: string): string {
    return name
        .split(' ')
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase() ?? '')
        .join('');
}

export function WorkShowcaseCard({ work, className }: WorkShowcaseCardProps) {
    const categoryName = work.category?.name ?? 'Karya Mahasiswa';
    const authorName = work.user?.name ?? 'Mahasiswa Pilkom';

    return (
        <Link
            href={worksRoutes.show.url(work.slug)}
            className={cn(
                'group flex flex-col focus-visible:rounded-2xl focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none',
                className,
            )}
        >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-border/60 bg-muted">
                <img
                    src={
                        work.thumbnail_path ??
                        '/images/landing/work-algovis.jpg'
                    }
                    alt={work.title}
                    draggable={false}
                    className="size-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />

                <span className="pointer-events-none absolute top-2 left-2 max-w-[calc(100%-1rem)] truncate rounded-full bg-white px-2.5 py-0.5 text-[11px] font-medium text-zinc-900">
                    {categoryName}
                </span>
            </div>

            <div className="mt-2.5 flex flex-col gap-1.5 px-0.5">
                <h3 className="truncate text-sm leading-snug font-semibold tracking-tight text-foreground transition-colors group-hover:text-primary">
                    {work.title}
                </h3>

                <div className="flex items-center justify-between gap-2">
                    <div className="flex min-w-0 items-center gap-1.5">
                        <Avatar className="size-5 shrink-0 border border-border/50">
                            <AvatarImage
                                src={work.user?.avatar ?? undefined}
                                alt={authorName}
                                className="object-cover"
                            />
                            <AvatarFallback className="bg-primary/12 text-[9.5px] font-semibold text-primary">
                                {getInitials(authorName)}
                            </AvatarFallback>
                        </Avatar>

                        <span className="truncate text-xs font-medium text-muted-foreground">
                            {authorName}
                        </span>

                        {work.user?.is_verified ? (
                            <BadgeCheck
                                className="size-3.5 shrink-0 fill-primary text-white dark:text-zinc-950"
                                aria-label="Mahasiswa Terverifikasi"
                            />
                        ) : null}
                    </div>

                    <div className="flex shrink-0 items-center gap-1">
                        <span
                            title={`${work.downloads_count} unduhan`}
                            aria-label={`${work.downloads_count} unduhan`}
                            className="inline-flex items-center gap-1 rounded-full bg-muted/80 px-2 py-0.5 font-mono text-[11px] font-medium text-muted-foreground tabular-nums"
                        >
                            <Download className="size-3" aria-hidden="true" />
                            {formatCompactCount(work.downloads_count)}
                        </span>

                        {work.github_stars > 0 ? (
                            <span
                                title={`${work.github_stars} GitHub stars`}
                                aria-label={`${work.github_stars} GitHub stars`}
                                className="inline-flex items-center gap-1 rounded-full bg-muted/80 px-2 py-0.5 font-mono text-[11px] font-medium text-muted-foreground tabular-nums"
                            >
                                <Star className="size-3" aria-hidden="true" />
                                {formatCompactCount(work.github_stars)}
                            </span>
                        ) : null}
                    </div>
                </div>
            </div>
        </Link>
    );
}
