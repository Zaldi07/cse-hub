import { Link } from '@inertiajs/react';
import {
    Binary,
    Bookmark,
    Briefcase,
    Code2,
    Database,
    GraduationCap,
    Palette,
} from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';

export type OpportunityTint =
    | 'blue'
    | 'emerald'
    | 'amber'
    | 'violet'
    | 'sky'
    | 'rose';

export type CareerOpening = {
    id: string;
    kind: 'asprak' | 'alumni';
    organization: string;
    title: string;
    postedAt: string;
    tags: readonly string[];
    highlight: string;
    location: string;
    tint: OpportunityTint;
    icon:
        | 'code'
        | 'binary'
        | 'database'
        | 'briefcase'
        | 'graduation'
        | 'palette';
    href: string;
};

const tintClasses: Record<OpportunityTint, string> = {
    blue: 'bg-blue-500/[0.06] dark:bg-blue-500/[0.11]',
    emerald: 'bg-emerald-500/[0.06] dark:bg-emerald-500/[0.11]',
    amber: 'bg-amber-500/[0.07] dark:bg-amber-500/[0.11]',
    violet: 'bg-violet-500/[0.06] dark:bg-violet-500/[0.11]',
    sky: 'bg-sky-500/[0.06] dark:bg-sky-500/[0.11]',
    rose: 'bg-rose-500/[0.06] dark:bg-rose-500/[0.11]',
};

const iconMap = {
    code: Code2,
    binary: Binary,
    database: Database,
    briefcase: Briefcase,
    graduation: GraduationCap,
    palette: Palette,
} as const;

type OpportunityCardProps = {
    opening: CareerOpening;
    className?: string;
};

export function OpportunityCard({ opening, className }: OpportunityCardProps) {
    const [saved, setSaved] = useState(false);
    const Icon = iconMap[opening.icon];

    return (
        <article
            className={cn(
                'flex flex-col justify-between rounded-2xl border border-border bg-card p-2 transition-colors duration-200 hover:border-foreground/20',
                className,
            )}
        >
            <div className={cn('rounded-xl p-5', tintClasses[opening.tint])}>
                <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                        <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-border bg-card text-foreground">
                            <Icon className="size-4" aria-hidden="true" />
                        </span>
                        <span className="rounded-full border border-border/70 bg-card px-2.5 py-1 text-[11px] font-medium text-muted-foreground">
                            {opening.postedAt}
                        </span>
                    </div>

                    <button
                        type="button"
                        onClick={() => setSaved((prev) => !prev)}
                        aria-pressed={saved}
                        aria-label={
                            saved
                                ? `Hapus ${opening.title} dari tersimpan`
                                : `Simpan ${opening.title}`
                        }
                        className="inline-flex size-8 cursor-pointer items-center justify-center rounded-full border border-border/70 bg-card text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                    >
                        <Bookmark
                            className={cn(
                                'size-4',
                                saved && 'fill-current text-primary',
                            )}
                            aria-hidden="true"
                        />
                    </button>
                </div>

                <p className="mt-4 text-xs font-medium text-muted-foreground">
                    {opening.organization}
                </p>

                <h3 className="mt-1 text-lg leading-snug font-semibold tracking-tight text-foreground">
                    {opening.title}
                </h3>

                <div className="mt-4 flex flex-wrap gap-1.5">
                    {opening.tags.map((tag) => (
                        <span
                            key={tag}
                            className="rounded-full border border-border/80 bg-card/85 px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground"
                        >
                            {tag}
                        </span>
                    ))}
                </div>
            </div>

            <div className="flex items-center justify-between gap-3 px-3 pt-3.5 pb-2">
                <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-card-foreground">
                        {opening.highlight}
                    </p>
                    <p className="truncate text-xs text-muted-foreground">
                        {opening.location}
                    </p>
                </div>

                <Link
                    href={opening.href}
                    className="inline-flex shrink-0 items-center rounded-full bg-foreground px-4 py-1.5 text-xs font-semibold text-background transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                >
                    Detail
                </Link>
            </div>
        </article>
    );
}
