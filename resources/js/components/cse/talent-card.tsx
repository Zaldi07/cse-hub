import { Link } from '@inertiajs/react';
import { ArrowUpRight, Award, BadgeCheck, FolderGit2 } from 'lucide-react';
import { cn } from '@/lib/utils';

export type TalentProfile = {
    id: string;
    name: string;
    bio: string;
    worksCount: number;
    achievementsCount: number;
    image: string;
    verified?: boolean;
    href: string;
};

type TalentCardProps = {
    profile: TalentProfile;
    className?: string;
};

export function TalentCard({ profile, className }: TalentCardProps) {
    return (
        <article
            className={cn(
                'group flex flex-col rounded-2xl border border-border bg-card p-2.5 transition-all duration-300 hover:border-foreground/20 hover:shadow-xs',
                className,
            )}
        >
            <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-muted">
                <img
                    src={profile.image}
                    alt={profile.name}
                    draggable={false}
                    className="size-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
            </div>

            <div className="flex flex-1 flex-col justify-between gap-3 px-1.5 pt-3 pb-1">
                <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-1.5">
                        <h3 className="truncate text-[15px] font-semibold tracking-tight text-card-foreground">
                            {profile.name}
                        </h3>
                        {profile.verified !== false && (
                            <BadgeCheck
                                className="size-3.5 shrink-0 fill-emerald-600 text-white dark:fill-emerald-500 dark:text-zinc-950"
                                aria-label="Terverifikasi prodi"
                            />
                        )}
                    </div>
                    <p className="line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                        {profile.bio}
                    </p>
                </div>

                <div className="flex items-center justify-between gap-2 pt-1">
                    <div className="flex items-center gap-3 text-xs font-medium text-card-foreground tabular-nums">
                        <span
                            className="inline-flex items-center gap-1"
                            title={`${profile.worksCount} Karya`}
                            aria-label={`${profile.worksCount} Karya`}
                        >
                            <FolderGit2
                                className="size-3.5 text-muted-foreground"
                                aria-hidden="true"
                            />
                            <span>{profile.worksCount}</span>
                        </span>
                        <span
                            className="inline-flex items-center gap-1"
                            title={`${profile.achievementsCount} Prestasi`}
                            aria-label={`${profile.achievementsCount} Prestasi`}
                        >
                            <Award
                                className="size-3.5 text-muted-foreground"
                                aria-hidden="true"
                            />
                            <span>{profile.achievementsCount}</span>
                        </span>
                    </div>

                    <Link
                        href={profile.href}
                        draggable={false}
                        className="inline-flex items-center gap-1 rounded-full border border-border bg-secondary px-3 py-1 text-[11px] font-semibold text-secondary-foreground transition-colors duration-200 hover:bg-primary hover:text-primary-foreground"
                    >
                        <span>Profil</span>
                        <ArrowUpRight className="size-3" aria-hidden="true" />
                    </Link>
                </div>
            </div>
        </article>
    );
}
