import { Link } from '@inertiajs/react';
import { ArrowUpRight, BadgeCheck, Download, Star } from 'lucide-react';
import { cn } from '@/lib/utils';
import works from '@/routes/works';

export type CuratedWork = {
    id: string;
    slug?: string;
    title: string;
    category: string;
    author: string;
    initials: string;
    downloads: number;
    tech: string;
    stars: number;
    image: string;
    verified: boolean;
    statusLabel: string;
};

type WorkBentoCardProps = {
    work: CuratedWork;
    featured?: boolean;
    className?: string;
};

export function WorkBentoCard({
    work,
    featured = false,
    className,
}: WorkBentoCardProps) {
    return (
        <Link
            href={work.slug ? works.show.url(work.slug) : works.index.url()}
            className={cn(
                'group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-colors duration-200 hover:border-foreground/25 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none',
                className,
            )}
        >
            <div
                className={cn(
                    'relative w-full overflow-hidden bg-muted',
                    featured
                        ? 'min-h-[200px] flex-1 lg:min-h-0'
                        : 'h-36 lg:h-32',
                )}
            >
                <img
                    src={work.image}
                    alt={work.title}
                    className="size-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
                <span
                    aria-hidden="true"
                    className="absolute top-3 right-3 inline-flex size-8 items-center justify-center rounded-full border border-border/60 bg-background/90 text-foreground opacity-0 backdrop-blur-md transition-all duration-200 group-hover:bg-primary group-hover:text-primary-foreground group-hover:opacity-100"
                >
                    <ArrowUpRight className="size-3.5" />
                </span>
            </div>

            <div
                className={cn(
                    'flex flex-col gap-2 border-t border-border bg-card',
                    featured ? 'p-4' : 'p-3.5',
                )}
            >
                <div className="flex items-center justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-1.5">
                        <h3 className="truncate text-sm font-semibold tracking-tight text-card-foreground">
                            {work.title}
                        </h3>
                        {work.verified && (
                            <span title={work.statusLabel}>
                                <BadgeCheck
                                    className="size-4 shrink-0 fill-emerald-600 text-white dark:fill-emerald-500 dark:text-zinc-950"
                                    aria-label={work.statusLabel}
                                />
                            </span>
                        )}
                    </div>

                    <div className="flex shrink-0 items-center gap-3 text-xs font-medium text-muted-foreground tabular-nums">
                        <span
                            className="inline-flex items-center gap-1"
                            title={`${work.downloads} unduhan`}
                            aria-label={`${work.downloads} unduhan`}
                        >
                            <Download className="size-3.5" aria-hidden="true" />
                            <span className="text-card-foreground">
                                {work.downloads}
                            </span>
                        </span>
                        <span
                            className="inline-flex items-center gap-1"
                            title={`${work.stars} stars`}
                            aria-label={`${work.stars} stars`}
                        >
                            <Star className="size-3.5" aria-hidden="true" />
                            <span className="text-card-foreground">
                                {work.stars}
                            </span>
                        </span>
                    </div>
                </div>

                <div className="flex items-center justify-between gap-2">
                    <div className="flex min-w-0 items-center gap-2">
                        <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-full border border-border bg-secondary text-[10px] font-semibold text-secondary-foreground">
                            {work.initials}
                        </span>
                        <span className="truncate text-xs text-muted-foreground">
                            {work.author}
                        </span>
                    </div>

                    <div className="flex shrink-0 items-center gap-1.5">
                        <span className="rounded-md bg-secondary px-2 py-0.5 text-[11px] font-medium text-secondary-foreground">
                            {work.category}
                        </span>
                        <span className="rounded-md border border-border bg-background px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
                            {work.tech}
                        </span>
                    </div>
                </div>
            </div>
        </Link>
    );
}
