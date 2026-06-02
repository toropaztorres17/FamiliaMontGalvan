import { HeroCarousel } from '../components/HeroCarousel';
import { StatsSection } from '../components/StatsSection';
import { AboutSection } from '../components/AboutSection';
import { ActivitiesGrid } from '../components/ActivitiesGrid';
import { CTASection } from '../components/CTASection';

export function Home() {
  return (
    <>
      <HeroCarousel />
      <StatsSection />
      <AboutSection />
      <ActivitiesGrid />
      <CTASection />
    </>
  );
}
