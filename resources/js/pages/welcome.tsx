import { Head } from '@inertiajs/react';
import { AboutSection } from '@/components/cse/landing/about-section';
import { HeroSection } from '@/components/cse/landing/hero-section';
import { ImpactSection } from '@/components/cse/landing/impact-section';
import type { FeaturedImpactData } from '@/components/cse/landing/impact-section';
import { OpportunitiesSection } from '@/components/cse/landing/opportunities-section';
import { StatsSection } from '@/components/cse/landing/stats-section';
import type { LandingStatsData } from '@/components/cse/landing/stats-section';
import { TalentSection } from '@/components/cse/landing/talent-section';
import { WorksBentoSection } from '@/components/cse/landing/works-bento-section';
import type { OpportunityItem, TalentProfileItem, WorkItem } from '@/types';

type WelcomeProps = {
    curatedWorks: WorkItem[];
    talentProfiles: TalentProfileItem[];
    careerOpenings: OpportunityItem[];
    landingStats: LandingStatsData;
    featuredImpact: FeaturedImpactData | null;
};

export default function Welcome({
    curatedWorks,
    talentProfiles,
    careerOpenings,
    landingStats,
    featuredImpact,
}: WelcomeProps) {
    return (
        <>
            <Head title="Beranda | CSE.hub Pendidikan Ilmu Komputer UPI" />

            <HeroSection />
            <AboutSection />
            <StatsSection stats={landingStats} />
            <WorksBentoSection works={curatedWorks} stats={landingStats} />
            <ImpactSection stats={landingStats} featured={featuredImpact} />
            <TalentSection talents={talentProfiles} />
            <OpportunitiesSection openings={careerOpenings} />
        </>
    );
}
