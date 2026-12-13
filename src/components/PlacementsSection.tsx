import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Briefcase, ChevronDown } from 'lucide-react';
import { IMAGES, PLACEMENT_BATCHES, TOP_RECRUITERS } from '../data/pietData';
import { OdometerNumber, ScrambleText, SmoothTextTransition } from './TextEffects';
import { FadeInUp, SmoothExpand, StaggerGrid, StaggerItem } from './MotionPrimitives';

export function PlacementsSection() {
  const [selectedYear, setSelectedYear] = useState<string>('2025');
  const [showRecruiters, setShowRecruiters] = useState(false);

  const activeBatch =
    PLACEMENT_BATCHES.find((b) => b.year === selectedYear) ?? PLACEMENT_BATCHES[0];

  return (
    <section
      id="placements"
      className="py-20 lg:py-28 bg-white dark:bg-[#081224] transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Headline, Spring Batch Switcher, Odometer Stats, CTA */}
          <FadeInUp className="lg:col-span-6">
            <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#1D63ED] dark:text-[#60A5FA] mb-3">
              Careers &amp; Placements
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#0F1E36] dark:text-white tracking-tight leading-[1.12]">
              <ScrambleText text="From Campus to Career" />
            </h2>
            <p className="mt-4 text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
              PIET&rsquo;s Corporate Relations and Placement Cell connects engineering talent with
              leading national and global recruiters through technical mock drives, DSA training,
              and mandatory semester internships.
            </p>

            {/* Spring Shared-Element Batch Selector */}
            <div
              role="tablist"
              aria-label="Select placement batch year"
              className="mt-6 inline-flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800/80 rounded-xl"
            >
              {PLACEMENT_BATCHES.map((batch) => {
                const isSelected = batch.year === selectedYear;
                return (
                  <button
                    key={batch.year}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedYear(batch.year)}
                    className={`relative px-4 py-1.5 text-xs font-semibold rounded-lg transition-colors duration-200 whitespace-nowrap cursor-pointer ${
                      isSelected
                        ? 'text-white'
                        : 'text-slate-600 dark:text-slate-300 hover:text-[#0F1E36] dark:hover:text-white'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="placement-batch-pill"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-0 bg-[#1D63ED] rounded-lg shadow-xs"
                      />
                    )}
                    <span className="relative z-10">{batch.label}</span>
                  </button>
                );
              })}
            </div>

            {/* 3 Blue Odometer KPI Metrics */}
            <div className="mt-8 grid grid-cols-3 gap-5 sm:gap-7">
              <div>
                <p className="text-xl sm:text-3xl font-extrabold text-[#1D63ED] dark:text-[#60A5FA] font-mono">
                  <OdometerNumber value={activeBatch.highestPackage} triggerOnScroll={false} />
                </p>
                <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                  Highest Package
                </p>
              </div>
              <div>
                <p className="text-xl sm:text-3xl font-extrabold text-[#1D63ED] dark:text-[#60A5FA] font-mono">
                  <OdometerNumber value={activeBatch.averagePackage} triggerOnScroll={false} />
                </p>
                <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                  Average Package
                </p>
              </div>
              <div>
                <p className="text-xl sm:text-3xl font-extrabold text-[#1D63ED] dark:text-[#60A5FA] font-mono">
                  <OdometerNumber value={activeBatch.medianPackage} triggerOnScroll={false} />
                </p>
                <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                  Median ({activeBatch.year})
                </p>
              </div>
            </div>

            <SmoothTextTransition valueKey={activeBatch.year} className="mt-5">
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
                {activeBatch.summary}
              </p>
            </SmoothTextTransition>

            <div className="mt-8">
              <button
                type="button"
                onClick={() => setShowRecruiters((prev) => !prev)}
                className="group inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#1D63ED] hover:bg-[#1550C9] rounded-xl shadow-md shadow-[#1D63ED]/25 hover:shadow-lg hover:shadow-[#1D63ED]/35 hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer"
              >
                <span>
                  {showRecruiters ? 'Hide Top Recruiters' : 'Explore Placements & Recruiters'}
                </span>
                {showRecruiters ? (
                  <ChevronDown className="w-4 h-4 rotate-180" />
                ) : (
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                )}
              </button>
            </div>
          </FadeInUp>

          {/* Right: Official PIET Training & Placement Office Photo */}
          <FadeInUp delay={0.1} className="lg:col-span-6 relative">
            <div className="relative overflow-hidden rounded-2xl rounded-tl-[64px] border border-slate-200/80 dark:border-slate-700/80 shadow-xl group">
              <img
                src={IMAGES.tpoOffice}
                alt="Poornima Group Training and Placement Office building at Sitapura, Jaipur"
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full aspect-[4/3] object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
              />
            </div>

            <div className="smooth-card relative sm:absolute sm:bottom-5 sm:-right-4 mt-4 sm:mt-0 inline-flex items-center gap-3.5 bg-white dark:bg-[#0F1E36] border border-slate-200/90 dark:border-slate-700 rounded-2xl px-5 py-4 shadow-xl shadow-slate-900/10 hover:-translate-y-1">
              <div className="w-11 h-11 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                <Briefcase className="w-5 h-5" />
              </div>
              <div>
                <p className="text-base font-extrabold text-[#0F1E36] dark:text-white font-mono">
                  <OdometerNumber value="₹44+ LPA" />
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Poornima Group Peak Pool
                </p>
              </div>
            </div>
          </FadeInUp>
        </div>

        {/* Smooth Expandable Prominent Campus Recruiters */}
        <SmoothExpand
          isOpen={showRecruiters}
          className="mt-14 pt-10 border-t border-slate-200 dark:border-slate-800"
        >
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-6">
            <h3 className="text-xl font-bold text-[#0F1E36] dark:text-white">
              Prominent Campus Recruiters
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              IT services, consulting, software product &amp; core engineering firms
            </p>
          </div>
          <StaggerGrid className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4" stagger={0.04}>
            {TOP_RECRUITERS.map((recruiter) => (
              <StaggerItem key={recruiter.name}>
                <div className="smooth-card p-5 rounded-xl bg-[#F8FAFC] dark:bg-[#0F1E36] border border-slate-200/80 dark:border-slate-800 hover:border-[#1D63ED]/50 hover:-translate-y-1">
                  <p className="text-sm font-bold text-[#0F1E36] dark:text-white">
                    {recruiter.name}
                  </p>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    {recruiter.sector}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </SmoothExpand>
      </div>
    </section>
  );
}
