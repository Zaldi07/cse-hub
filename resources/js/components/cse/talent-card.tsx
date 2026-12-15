import { Link } from '@inertiajs/react';
import {
    ArrowUpRight,
    Award,
    BadgeCheck,
    Briefcase,
    FolderGit2,
} from 'lucide-react';
import { cn } from '@/lib/utils';

export type TalentProfile = {
    id: string;
    name: string;
    bio: string;
    worksCount: number;
    achievementsCount: number;
    experiencesCount?: number;
    angkatan?: number | null;
    skills?: string[];
    image?: string | null;
    verified?: boolean;
    href: string;
};

type TalentCardProps = {
    profile: TalentProfile;
    className?: string;
};

function getInitials(name: string): string {
    return name
        .split(' ')
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase() ?? '')
        .join('');
}

export function TalentCard({ profile, className }: TalentCardProps) {
    const visibleSkills = profile.skills?.slice(0, 3) ?? [];
    const remainingSkills = Math.max(
        0,
        (profile.skills?.length ?? 0) - visibleSkills.length,
    );

    return (
        <article
            className={cn(
                'group flex h-full flex-col rounded-2xl border border-border bg-card p-2.5 transition-all duration-300 hover:border-primary/35 hover:shadow-sm',
                className,
            )}
        >
            <Link
                href={profile.href}
                draggable={false}
                className="relative block aspect-[4/3] w-full overflow-hidden rounded-xl bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
                {profile.image ? (
                    <img
                        src={profile.image}
                        alt={profile.name}
                        draggable={false}
                        className="size-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                ) : (
                    <div className="flex size-full items-center justify-center bg-linear-to-br from-primary/15 via-accent to-secondary">
                        <span className="font-mono text-2xl font-bold tracking-tight text-primary">
                            {getInitials(profile.name)}
                        </span>
                    </div>
                )}

                {profile.angkatan ? (
                    <span className="absolute top-2.5 left-2.5 rounded-full border border-border/60 bg-background/88 px-2.5 py-0.5 font-mono text-[10.5px] font-medium text-foreground backdrop-blur-md">
                        Angkatan {profile.angkatan}
                    </span>
                ) : null}
            </Link>

            <div className="flex flex-1 flex-col justify-between gap-3 px-1.5 pt-3 pb-1">
                <div className="flex flex-col gap-1.5">
                    <div className="flex items-center gap-1.5">
                        <Link
                            href={profile.href}
                            draggable={false}
                            className="truncate text-[15px] font-semibold tracking-tight text-card-foreground transition-colors group-hover:text-primary"
                        >
                            {profile.name}
                        </Link>
                        {profile.verified ? (
                            <BadgeCheck
                                className="size-3.5 shrink-0 fill-emerald-600 text-white dark:fill-emerald-500 dark:text-zinc-950"
                                aria-label="Terverifikasi prodi"
                            />
                        ) : null}
                    </div>

                    <p className="line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                        {profile.bio}
                    </p>

                    {visibleSkills.length > 0 ? (
                        <div className="mt-1 flex flex-wrap items-center gap-1">
                            {visibleSkills.map((skill) => (
                                <span
                                    key={skill}
                                    className="rounded-md bg-secondary px-2 py-0.5 text-[10.5px] font-medium text-secondary-foreground"
                                >
                                    {skill}
                                </span>
                            ))}
                            {remainingSkills > 0 ? (
                                <span className="rounded-md border border-border px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                                    +{remainingSkills}
                                </span>
                            ) : null}
                        </div>
                    ) : null}
                </div>

                <div className="flex items-center justify-between gap-2 border-t border-border/60 pt-2.5">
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
                        {profile.experiencesCount &&
                        profile.experiencesCount > 0 ? (
                            <span
                                className="inline-flex items-center gap-1"
                                title={`${profile.experiencesCount} Pengalaman`}
                                aria-label={`${profile.experiencesCount} Pengalaman`}
                            >
                                <Briefcase
                                    className="size-3.5 text-muted-foreground"
                                    aria-hidden="true"
                                />
                                <span>{profile.experiencesCount}</span>
                            </span>
                        ) : null}
                    </div>

                    <Link
                        href={profile.href}
                        draggable={false}
                        className="inline-flex items-center gap-1 rounded-full border border-border bg-secondary px-3 py-1 text-[11px] font-semibold text-secondary-foreground transition-colors duration-200 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground"
                    >
                        <span>Profil</span>
                        <ArrowUpRight className="size-3" aria-hidden="true" />
                    </Link>
                </div>
            </div>
        </article>
    );
}
