'use client';

import { Preloader } from '@/components/ui/Preloader';
import { BackToTop } from '@/components/ui/BackToTop';
import { ClickSoundController } from '@/components/ui/ClickSoundController';
import { SmoothScroll } from '@/components/animations/SmoothScroll';
import { GlowCursor } from '@/components/GlowCursor';
import { Navbar } from '@/components/layout/Navbar';
import { HeroScene } from '@/components/three/HeroScene';
import { HeroSection } from '@/components/sections/HeroSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { ExperienceSection } from '@/components/sections/ExperienceSection';
import { ProjectsSection } from '@/components/sections/ProjectsSection';
import { SkillsSection } from '@/components/sections/SkillsSection';
import { ContactSection } from '@/components/sections/ContactSection';
import { Footer } from '@/components/layout/Footer';
import { useGsapAnimations } from '@/hooks/useGsapAnimations';

export default function Home() {
  useGsapAnimations();

  return (
    <SmoothScroll>
      <Preloader />
      <ClickSoundController />
      <GlowCursor />
      <HeroScene />
      <Navbar />

      <main style={{ position: 'relative' }}>
        <HeroSection />
        <div style={{ position: 'relative', zIndex: 2 }}>
          <AboutSection />
          <ExperienceSection />
          <ProjectsSection />
          <SkillsSection />
          <ContactSection />
        </div>
      </main>

      <Footer />
      <BackToTop />
    </SmoothScroll>
  );
}
