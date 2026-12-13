import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { GraduationCap, Search, Moon, Sun, Menu, X, Phone, Mail } from 'lucide-react';
import { ScrollProgressBar, SMOOTH_EASE } from './MotionPrimitives';
import { smoothScrollTo } from '../utils/smoothScroll';

interface NavbarProps {
  darkMode: boolean;
  onToggleDark: () => void;
  onOpenSearch: () => void;
  onOpenApply: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#top' },
  { label: 'About', href: '#about' },
  { label: 'Programs', href: '#programs' },
  { label: 'Departments', href: '#departments' },
  { label: 'Campus', href: '#campus' },
  { label: 'Placements', href: '#placements' },
  { label: 'Updates', href: '#updates' },
];

export function Navbar({
  darkMode,
  onToggleDark,
  onOpenSearch,
  onOpenApply,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHash, setActiveHash] = useState('#top');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => l.href.replace('#', ''));
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
      const scrollY = window.scrollY + 150;
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollY) {
          setActiveHash(`#${sections[i]}`);
          return;
        }
      }
      setActiveHash('#top');
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setActiveHash(href);
    setMobileOpen(false);
    if (href === '#top') {
      smoothScrollTo(0);
    } else {
      smoothScrollTo(href, -104);
    }
  };

  return (
    <div className="sticky top-0 z-40">
      {/* Midnight Navy Top Contact Bar */}
      <div className="hidden md:block bg-[#0B1A33] text-slate-300 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between text-xs">
          <div className="flex items-center gap-6">
            <a
              href="tel:+919928666222"
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors duration-200 font-mono tabular-nums"
            >
              <Phone className="w-3.5 h-3.5 text-[#60A5FA]" />
              <span>+91-9928666222</span>
            </a>
            <a
              href="mailto:admission@poornima.org"
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors duration-200"
            >
              <Mail className="w-3.5 h-3.5 text-[#60A5FA]" />
              <span>admission@poornima.org</span>
            </a>
          </div>
          <div className="flex items-center gap-5">
            <a
              href="#updates"
              onClick={(e) => handleNavClick(e, '#updates')}
              className="hover:text-white transition-colors duration-200"
            >
              Notices
            </a>
            <a
              href="#admissions"
              onClick={(e) => handleNavClick(e, '#admissions')}
              className="hover:text-white transition-colors duration-200"
            >
              Contact
            </a>
            <button
              type="button"
              onClick={onOpenApply}
              className="hover:text-white transition-colors duration-200 cursor-pointer"
            >
              Admissions 2026
            </button>
          </div>
        </div>
      </div>

      {/* Main White / Dark-Aware Header with Spring Active Indicator */}
      <header
        className={`bg-white/95 dark:bg-[#0B1526]/95 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800 transition-all duration-300 ${
          scrolled ? 'shadow-md shadow-slate-900/5 dark:shadow-black/30' : ''
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-6">
          <a
            href="#top"
            onClick={(e) => handleNavClick(e, '#top')}
            className="flex items-center gap-3 shrink-0 group whitespace-nowrap"
          >
            <div className="w-10 h-10 rounded-xl bg-[#1D63ED] group-hover:bg-[#1550C9] flex items-center justify-center shadow-sm shadow-[#1D63ED]/25 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105">
              <GraduationCap className="w-5 h-5 text-white" />
            </div>
            <div className="leading-none">
              <span className="block text-[17px] font-extrabold tracking-tight text-[#0F1E36] dark:text-white">
                PIET
              </span>
              <span className="block text-[10px] font-semibold tracking-[0.2em] uppercase text-slate-500 dark:text-slate-400 mt-0.5">
                JAIPUR
              </span>
            </div>
          </a>

          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-7 text-sm font-medium"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeHash === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`relative py-2 whitespace-nowrap shrink-0 transition-colors duration-200 ${
                    isActive
                      ? 'text-[#1D63ED] dark:text-[#60A5FA] font-semibold'
                      : 'text-slate-600 dark:text-slate-300 hover:text-[#1D63ED] dark:hover:text-[#60A5FA]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute left-0 right-0 -bottom-[21px] h-[2.5px] bg-[#1D63ED] dark:bg-[#60A5FA] rounded-full"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search programs, departments, and notices"
              className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-[#1D63ED] dark:hover:text-[#60A5FA] active:scale-95 transition-all duration-200 cursor-pointer"
            >
              <Search className="w-[18px] h-[18px]" />
            </button>

            <button
              type="button"
              onClick={onToggleDark}
              aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-[#1D63ED] dark:hover:text-[#60A5FA] active:scale-95 transition-all duration-200 cursor-pointer"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={darkMode ? 'sun' : 'moon'}
                  initial={{ rotate: -45, opacity: 0, scale: 0.7 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 45, opacity: 0, scale: 0.7 }}
                  transition={{ duration: 0.2, ease: SMOOTH_EASE }}
                  className="inline-flex"
                >
                  {darkMode ? (
                    <Sun className="w-[18px] h-[18px]" />
                  ) : (
                    <Moon className="w-[18px] h-[18px]" />
                  )}
                </motion.span>
              </AnimatePresence>
            </button>

            <button
              type="button"
              onClick={onOpenApply}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#1D63ED] hover:bg-[#1550C9] rounded-xl shadow-md shadow-[#1D63ED]/25 hover:shadow-lg hover:shadow-[#1D63ED]/35 hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] whitespace-nowrap shrink-0 cursor-pointer"
            >
              Apply Now
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 active:scale-95 transition-transform cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Spring Scroll Progress Hairline */}
        <ScrollProgressBar />

        {/* Smooth Animated Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              key="mobile-nav"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25, ease: SMOOTH_EASE }}
              className="lg:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1526] px-4 py-4 space-y-1 shadow-lg"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`block py-2.5 px-3 rounded-lg text-sm font-medium transition-colors ${
                    activeHash === link.href
                      ? 'bg-blue-50 dark:bg-blue-950/60 text-[#1D63ED] dark:text-[#60A5FA] font-semibold'
                      : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-3">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenApply();
                  }}
                  className="w-full py-3 px-4 text-sm font-semibold text-white bg-[#1D63ED] hover:bg-[#1550C9] rounded-xl active:scale-[0.98] transition-all cursor-pointer"
                >
                  Apply Now — 2026 Admissions
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </div>
  );
}
