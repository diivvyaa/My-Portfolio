import { useCallback, useEffect, useState } from 'react';
import { About } from './components/About';
import { Achievements } from './components/Achievements';
import { BackToTop } from './components/BackToTop';
import { Contact } from './components/Contact';
import { Education } from './components/Education';
import { Experience } from './components/Experience';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { LearningProfiles } from './components/LearningProfiles';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { PublishedWork } from './components/PublishedWork';
import { Resume } from './components/Resume';
import { Skills } from './components/Skills';
import { NAV_ITEMS } from './data/portfolio';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');

  // Scroll-spy tracking active navigation item across all 11 sections
  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length || !('IntersectionObserver' in window)) return;

    const visibleRatios = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visibleRatios.set(entry.target.id, entry.intersectionRatio);
        });

        let bestId = '';
        let bestScore = -1;

        for (const el of elements) {
          const rect = el.getBoundingClientRect();
          const ratio = visibleRatios.get(el.id) ?? 0;
          // Prefer sections visibly crossing the upper reading band
          const inReadingBand = rect.top <= 180 && rect.bottom >= 140;
          const score = (inReadingBand ? 2 : 0) + ratio;
          if (score > bestScore) {
            bestScore = score;
            bestId = el.id;
          }
        }

        if (bestId) setActiveSection(bestId);
      },
      {
        rootMargin: '-72px 0px -35% 0px',
        threshold: [0, 0.15, 0.35, 0.6, 0.85],
      }
    );

    elements.forEach((el) => observer.observe(el));

    const handleScrollEdge = () => {
      if (window.scrollY < 100) {
        setActiveSection('home');
      } else if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40
      ) {
        setActiveSection('contact');
      }
    };

    window.addEventListener('scroll', handleScrollEdge, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScrollEdge);
    };
  }, []);

  const handleNavigate = useCallback((sectionId: string) => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (sectionId === 'home') {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
      setActiveSection('home');
      return;
    }

    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
      setActiveSection(sectionId);
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF8F4] text-[#1C1A19]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-[#63222E] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#FAF8F4]"
      >
        Skip to main content
      </a>

      <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

      <main id="main-content">
        <Hero onNavigate={handleNavigate} />
        <About />
        <Education />
        <Skills />
        <Projects />
        <Experience />
        <Achievements />
        <LearningProfiles />
        <PublishedWork />
        <Resume onNavigate={handleNavigate} />
        <Contact />
      </main>

      <Footer onNavigate={handleNavigate} />
      <BackToTop onClick={() => handleNavigate('home')} />
    </div>
  );
}
