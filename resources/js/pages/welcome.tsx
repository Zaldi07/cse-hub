import { Head } from '@inertiajs/react';
import { AboutSection } from '@/components/cse/landing/about-section';
import { HeroSection } from '@/components/cse/landing/hero-section';
import { ImpactSection } from '@/components/cse/landing/impact-section';
import { OpportunitiesSection } from '@/components/cse/landing/opportunities-section';
import { StatsSection } from '@/components/cse/landing/stats-section';
import { TalentSection } from '@/components/cse/landing/talent-section';
import { WorksBentoSection } from '@/components/cse/landing/works-bento-section';

export default function Welcome() {
    return (
        <>
            <Head title="Beranda | CSE.hub Pendidikan Ilmu Komputer UPI" />

            <HeroSection />
            <AboutSection />
            <StatsSection />
            <WorksBentoSection />
            <ImpactSection />
            <TalentSection />
            <OpportunitiesSection />
        </>
    );
}
