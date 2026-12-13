import { useEffect, useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { ArrowUp } from 'lucide-react';
import { SplashScreen } from './components/SplashScreen';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutLeadershipSection } from './components/AboutLeadershipSection';
import { AcademicsSection } from './components/AcademicsSection';
import { CampusLifeSection } from './components/CampusLifeSection';
import { PlacementsSection } from './components/PlacementsSection';
import { UpdatesEventsSection } from './components/UpdatesEventsSection';
import { QuotesCtaSection } from './components/QuotesCtaSection';
import { AdmissionsSection } from './components/AdmissionsSection';
import { Footer } from './components/Footer';
import { ProgramDrawer } from './components/ProgramDrawer';
import { ApplyModal } from './components/ApplyModal';
import { SearchModal } from './components/SearchModal';
import { ProgramItem } from './data/pietData';
import { SMOOTH_EASE } from './components/MotionPrimitives';
import {
  initSmoothScroll,
  setSmoothScrollLocked,
  smoothScrollTo,
} from './utils/smoothScroll';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [selectedProgram, setSelectedProgram] = useState<ProgramItem | null>(null);
  const [applyModalOpen, setApplyModalOpen] = useState(false);
  const [applyProgram, setApplyProgram] = useState<string | undefined>(undefined);
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Initialize silky Lenis smooth wheel/trackpad scrolling
  useEffect(() => {
    const destroy = initSmoothScroll();
    return destroy;
  }, []);

  // Lock background smooth scroll whenever an overlay/drawer/splash is open
  useEffect(() => {
    const hasOverlay = showSplash || searchOpen || applyModalOpen || Boolean(selectedProgram);
    setSmoothScrollLocked(hasOverlay);
  }, [showSplash, searchOpen, applyModalOpen, selectedProgram]);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 520);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleOpenApply = (programTitle?: string) => {
    setApplyProgram(programTitle);
    setSelectedProgram(null);
    setApplyModalOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user" transition={{ duration: 0.45, ease: SMOOTH_EASE }}>
      <div className="min-h-screen flex flex-col bg-white dark:bg-[#081224] text-[#0F1E36] dark:text-slate-100 transition-colors duration-300">
        <SplashScreen visible={showSplash} onComplete={() => setShowSplash(false)} />

        <Navbar
          darkMode={darkMode}
          onToggleDark={() => setDarkMode((prev) => !prev)}
          onOpenSearch={() => setSearchOpen(true)}
          onOpenApply={() => handleOpenApply()}
        />

        <main className="flex-1">
          <HeroSection
            onOpenApply={() => handleOpenApply()}
            startTyping={!showSplash}
          />
          <AboutLeadershipSection />
          <AcademicsSection onSelectProgram={(program) => setSelectedProgram(program)} />
          <CampusLifeSection />
          <PlacementsSection />
          <UpdatesEventsSection />
          <QuotesCtaSection onOpenApply={() => handleOpenApply()} />
          <AdmissionsSection />
        </main>

        <Footer
          onOpenApply={() => handleOpenApply()}
          onReplaySplash={() => {
            smoothScrollTo(0);
            setShowSplash(true);
          }}
        />

        {/* Smooth Floating Back-to-Top Control */}
        <AnimatePresence>
          {showBackToTop && !showSplash && (
            <motion.button
              key="back-to-top"
              type="button"
              initial={{ opacity: 0, scale: 0.85, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.85, y: 12 }}
              transition={{ duration: 0.25, ease: SMOOTH_EASE }}
              onClick={() => smoothScrollTo(0)}
              aria-label="Scroll back to top"
              className="fixed bottom-6 right-6 z-30 w-11 h-11 rounded-full bg-[#1D63ED] hover:bg-[#1550C9] text-white shadow-lg shadow-[#1D63ED]/30 hover:-translate-y-0.5 active:scale-95 flex items-center justify-center transition-colors cursor-pointer"
            >
              <ArrowUp className="w-5 h-5" />
            </motion.button>
          )}
        </AnimatePresence>

        <SearchModal
          isOpen={searchOpen}
          onClose={() => setSearchOpen(false)}
          onSelectProgram={(program) => setSelectedProgram(program)}
        />

        <ProgramDrawer
          program={selectedProgram}
          onClose={() => setSelectedProgram(null)}
          onApplyForProgram={(programTitle) => handleOpenApply(programTitle)}
        />

        <ApplyModal
          isOpen={applyModalOpen}
          initialProgram={applyProgram}
          onClose={() => setApplyModalOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
