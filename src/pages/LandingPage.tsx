import React from 'react';
import HeroSection from '../components/sections/HeroSection';
import ProblemSection from '../components/sections/ProblemSection';
import SolutionSection from '../components/sections/SolutionSection';
import HowItWorksSection from '../components/sections/HowItWorksSection';
import LearnSection from '../components/sections/LearnSection';
import AudienceSection from '../components/sections/AudienceSection';
import NotForSection from '../components/sections/NotForSection';
import CTASection from '../components/sections/CTASection';
import { useCTA } from '../hooks/useCTA';

const LandingPage: React.FC = () => {
  const cta = useCTA({ defaultSource: 'hero' });

  const handleScrollToHowItWorks = () => {
    const element = document.getElementById('how-it-works');
    if (!element) return;
    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handlePrimaryCTAFromHero = () => {
    void cta.triggerCTA('hero');
  };

  const handlePrimaryCTAFromFinal = () => {
    void cta.triggerCTA('final');
  };

  const isSubmitting = cta.status === 'submitting';

  return (
    <main className="page">
      <HeroSection
        onPrimaryClick={handlePrimaryCTAFromHero}
        onSecondaryClick={handleScrollToHowItWorks}
        isSubmitting={isSubmitting}
      />
      <ProblemSection />
      <SolutionSection />
      <HowItWorksSection />
      <LearnSection />
      <AudienceSection />
      <NotForSection />
      <CTASection
        onPrimaryClick={handlePrimaryCTAFromFinal}
        isSubmitting={isSubmitting}
        status={cta.status}
        error={cta.error}
      />
    </main>
  );
};

export default LandingPage;

