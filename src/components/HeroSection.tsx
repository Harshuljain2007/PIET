import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, Play, Building2, Users, Award, TrendingUp, Sparkles } from 'lucide-react';
import { IMAGES } from '../data/pietData';
import {
  AnimatedCounter,
  OdometerNumber,
  ScrollCounter,
  TypingText,
} from './TextEffects';
import { SMOOTH_EASE, StaggerGrid, StaggerItem } from './MotionPrimitives';
import { smoothScrollTo } from '../utils/smoothScroll';

interface HeroSectionProps {
  onOpenApply: () => void;
  startTyping?: boolean;
}

const HERO_TYPING_TEXT = ['Quality Education'];

export function HeroSection({ onOpenApply, startTyping = true }: HeroSectionProps) {
  const heroRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.09]);

  return (
    <section id="top" className="relative bg-white dark:bg-[#081224]">
      {/* Full-Bleed Architectural Hero with Smooth Compositor-Only Parallax */}
      <div
        ref={heroRef}
        className="relative min-h-[600px] lg:min-h-[650px] flex items-center overflow-hidden bg-[#091830]"
      >
        <motion.img
          src={IMAGES.campusHero}
          alt="Poornima Institute of Engineering and Technology (PIET) main campus buildings in Sitapura, Jaipur"
          referrerPolicy="no-referrer"
          style={{ y: bgY, scale: bgScale }}
          className="absolute inset-0 w-full h-full object-cover object-center will-change-transform"
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#091529]/95 via-[#091529]/80 to-[#091529]/30"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#091529]/75 via-transparent to-[#091529]/30"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none hidden lg:block absolute -right-24 -bottom-44 w-[680px] h-[680px] rounded-full border border-white/10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none hidden lg:block absolute right-12 -bottom-24 w-[520px] h-[520px] rounded-full border border-white/10"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24 w-full">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: SMOOTH_EASE }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[11px] sm:text-xs font-semibold tracking-wider uppercase text-slate-100 mb-7">
              <Sparkles className="w-3.5 h-3.5 text-[#60A5FA]" />
              <span>Admissions Open for 2026–27 · NAAC Grade &lsquo;A&rsquo; · UGC Autonomous</span>
            </div>

            <h1
              className="font-extrabold text-white tracking-tight leading-[1.12]"
              style={{ fontSize: 'clamp(1.95rem, 4.3vw, 3.75rem)' }}
            >
              <span className="block">Build Your Future</span>
              <span className="block mt-1">
                With{' '}
                <TypingText
                  words={HERO_TYPING_TEXT}
                  loop={false}
                  active={startTyping}
                  typingSpeed={65}
                  className="text-[#60A5FA]"
                />
              </span>
            </h1>

            <p className="mt-6 text-base sm:text-lg text-slate-200/90 leading-relaxed max-w-xl">
              Discover Poornima Institute of Engineering &amp; Technology (PIET), Sitapura, Jaipur
              — an autonomous RTU-affiliated campus where Outcome-Based Education meets AICTE IDEA
              Lab innovation and strong career outcomes.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onOpenApply}
                className="group inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#1D63ED] hover:bg-[#1550C9] rounded-xl shadow-lg shadow-[#1D63ED]/30 hover:shadow-xl hover:shadow-[#1D63ED]/40 hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Apply Now</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>

              <a
                href="#campus"
                onClick={(e) => {
                  e.preventDefault();
                  smoothScrollTo('#campus', -104);
                }}
                className="group inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-[#0F1E36] bg-white hover:bg-slate-50 rounded-xl shadow-md hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] whitespace-nowrap shrink-0"
              >
                <Play className="w-4 h-4 text-[#1D63ED] transition-transform duration-200 group-hover:scale-110" />
                <span>Explore College</span>
              </a>
            </div>

            <div className="mt-10 flex items-center gap-4">
              <div className="flex -space-x-2">
                <span className="w-9 h-9 rounded-full bg-amber-500 text-white text-[11px] font-bold flex items-center justify-center ring-2 ring-[#091529]">
                  A
                </span>
                <span className="w-9 h-9 rounded-full bg-[#1D63ED] text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-[#091529]">
                  NBA
                </span>
                <span className="w-9 h-9 rounded-full bg-emerald-600 text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-[#091529]">
                  UGC
                </span>
              </div>
              <div className="text-xs leading-snug">
                <p className="font-semibold text-white">
                  NAAC Grade &lsquo;A&rsquo; · RTU Top QIV Standing
                </p>
                <p className="text-slate-300 mt-0.5">
                  Est. 2007 · Trusted by{' '}
                  <AnimatedCounter
                    to={10000}
                    duration={1800}
                    suffix="+"
                    className="font-semibold text-[#60A5FA]"
                  />{' '}
                  Poornima Alumni
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* 4-Column Elevated Animated Stats Strip */}
      <div className="bg-white dark:bg-[#0B1526] border-b border-slate-200/80 dark:border-slate-800 shadow-xs transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <StaggerGrid className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-slate-200/80 dark:divide-slate-800">
            <StaggerItem>
              <div className="group py-7 px-4 sm:px-6 flex items-center gap-4 hover:bg-slate-50/80 dark:hover:bg-slate-800/30 transition-colors duration-200">
                <div className="w-11 h-11 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-[#1D63ED] dark:text-[#60A5FA] flex items-center justify-center shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110">
                  <Building2 className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-2xl sm:text-[26px] font-extrabold text-[#0F1E36] dark:text-white tracking-tight">
                    <ScrollCounter to={6} suffix="+" />
                  </p>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    B.Tech Tracks
                  </p>
                </div>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="group py-7 px-4 sm:px-6 flex items-center gap-4 hover:bg-slate-50/80 dark:hover:bg-slate-800/30 transition-colors duration-200">
                <div className="w-11 h-11 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-[#1D63ED] dark:text-[#60A5FA] flex items-center justify-center shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-2xl sm:text-[26px] font-extrabold text-[#0F1E36] dark:text-white tracking-tight font-mono">
                    <OdometerNumber value="1,000+" />
                  </p>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Hackathon Builders
                  </p>
                </div>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="group py-7 px-4 sm:px-6 flex items-center gap-4 hover:bg-slate-50/80 dark:hover:bg-slate-800/30 transition-colors duration-200">
                <div className="w-11 h-11 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-[#1D63ED] dark:text-[#60A5FA] flex items-center justify-center shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-2xl sm:text-[26px] font-extrabold text-[#0F1E36] dark:text-white tracking-tight font-mono">
                    <OdometerNumber value="120+" />
                  </p>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Patents Filed
                  </p>
                </div>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="group py-7 px-4 sm:px-6 flex items-center gap-4 hover:bg-slate-50/80 dark:hover:bg-slate-800/30 transition-colors duration-200">
                <div className="w-11 h-11 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-[#1D63ED] dark:text-[#60A5FA] flex items-center justify-center shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-2xl sm:text-[26px] font-extrabold text-[#0F1E36] dark:text-white tracking-tight">
                    <ScrollCounter to={15} prefix="₹" suffix=" LPA" />
                  </p>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    2025 Highest CTC
                  </p>
                </div>
              </div>
            </StaggerItem>
          </StaggerGrid>
        </div>
      </div>
    </section>
  );
}
