import { Users } from 'lucide-react';
import { EmptyState } from '@/components/cse/empty-state';
import { ScrollReveal } from '@/components/cse/motion-reveal';
import type { TalentProfile } from '@/components/cse/talent-card';
import { TalentCarousel } from '@/components/cse/talent-carousel';
import profile from '@/routes/profile';
import talent from '@/routes/talent';
import type { TalentProfileItem } from '@/types';

type TalentSectionProps = {
    talents: TalentProfileItem[];
};

export function TalentSection({ talents }: TalentSectionProps) {
    const talentProfiles: TalentProfile[] = talents.map((person) => ({
        id: person.nim ?? String(person.id),
        name: person.name,
        bio:
            person.headline ?? 'Mahasiswa Pendidikan Ilmu Komputer FPMIPA UPI.',
        worksCount: person.works_count ?? 0,
        achievementsCount: person.achievements_count ?? 0,
        experiencesCount: person.work_experiences_count ?? 0,
        angkatan: person.angkatan,
        skills: person.skills?.map((s) => s.name) ?? [],
        image: person.avatar,
        verified: person.is_verified,
        href: profile.show.url(person.username ?? String(person.id)),
    }));

    return (
        <section
            id="talenta"
            className="flex min-h-[calc(100svh-65px)] scroll-mt-[65px] flex-col justify-center border-t border-border bg-background py-12 lg:py-16"
        >
            <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
                <ScrollReveal y={24}>
                    {talentProfiles.length === 0 ? (
                        <EmptyState
                            icon={Users}
                            title="Belum ada profil talenta"
                            description="Profil mahasiswa terdaftar akan otomatis tampil di direktori Talent Hub."
                        />
                    ) : (
                        <TalentCarousel
                            profiles={talentProfiles}
                            directoryHref={talent.index.url()}
                        />
                    )}
                </ScrollReveal>
            </div>
        </section>
    );
}
