import { useState, useCallback } from 'react';
import { useSmoothScroll } from '@/hooks/useSmoothScroll';
import LoadingScreen from '@/components/LoadingScreen';
import NavigationHeader from '@/components/NavigationHeader';
import BackToTopButton from '@/components/BackToTopButton';
import ScrollProgressIndicator from '@/components/ScrollProgressIndicator';
import HeroSection from '@/sections/HeroSection';
import ServicesSection from '@/sections/ServicesSection';
import MissionSection from '@/sections/MissionSection';
import ProjectsSection from '@/sections/ProjectsSection';
import StatsSection from '@/sections/StatsSection';
import TrustedBySection from '@/sections/TrustedBySection';
import FooterSection from '@/sections/FooterSection';

function App() {
  const [, setLoaded] = useState(false);
  useSmoothScroll();

  const handleLoadComplete = useCallback(() => {
    setLoaded(true);
  }, []);

  return (
    <div className="relative">
      <LoadingScreen onComplete={handleLoadComplete} />
      <NavigationHeader />
      <ScrollProgressIndicator />

      <main>
        <HeroSection />
        <ServicesSection />
        <MissionSection />
        <ProjectsSection />
        <StatsSection />
        <TrustedBySection />
        <FooterSection />
      </main>

      <BackToTopButton />
    </div>
  );
}

export default App;
