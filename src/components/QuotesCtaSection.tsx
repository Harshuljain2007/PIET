import { useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Activity } from 'lucide-react';
import { QUOTES } from '../data/pietData';
import { LiveCounter, ScrambleText, SmoothTextTransition } from './TextEffects';
import { FadeInUp, StaggerGrid, StaggerItem } from './MotionPrimitives';
import { smoothScrollTo } from '../utils/smoothScroll';

interface QuotesCtaSectionProps {
  onOpenApply: () => void;
}

export function QuotesCtaSection({ onOpenApply }: QuotesCtaSectionProps) {
  const [quoteIdx, setQuoteIdx] = useState(0);
  const currentQuote = QUOTES[quoteIdx];

  const handleNext = () => setQuoteIdx((prev) => (prev + 1) % QUOTES.length);
  const handlePrev = () => setQuoteIdx((prev) => (prev - 1 + QUOTES.length) % QUOTES.length);

  return (
    <>
      <section className="py-20 lg:py-28 bg-white dark:bg-[#081224] transition-colors duration-300">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeInUp>
            <div
              aria-hidden="true"
              className="text-6xl font-extrabold text-blue-200 dark:text-blue-900/80 leading-none select-none mb-4"
            >
              &ldquo;
            </div>

            <SmoothTextTransition valueKey={currentQuote.id}>
              <blockquote className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#0F1E36] dark:text-white tracking-tight leading-[1.3]">
                &ldquo;{currentQuote.quote}&rdquo;
              </blockquote>

              <div className="mt-8 inline-flex items-center gap-3.5 text-left">
                <div className="w-11 h-11 rounded-full bg-blue-50 dark:bg-blue-950/70 text-[#1D63ED] dark:text-[#60A5FA] font-bold text-sm flex items-center justify-center shrink-0">
                  {currentQuote.initials}
                </div>
                <div>
                  <p className="text-sm font-bold text-[#0F1E36] dark:text-white">
                    {currentQuote.author}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{currentQuote.role}</p>
                </div>
              </div>
            </SmoothTextTransition>

            <div className="mt-8 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous institutional quote"
                className="w-10 h-10 rounded-full border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-[#1D63ED] hover:text-[#1D63ED] active:scale-95 flex items-center justify-center transition-all duration-200 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <div className="flex items-center gap-2">
                {QUOTES.map((q, i) => (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setQuoteIdx(i)}
                    aria-label={`Read quote by ${q.author}`}
                    className={`h-2 rounded-full transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer ${
                      i === quoteIdx
                        ? 'w-7 bg-[#1D63ED]'
                        : 'w-2 bg-slate-300 dark:bg-slate-700 hover:bg-slate-400'
                    }`}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next institutional quote"
                className="w-10 h-10 rounded-full border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-[#1D63ED] hover:text-[#1D63ED] active:scale-95 flex items-center justify-center transition-all duration-200 cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </FadeInUp>

          {/* Live Real-Time Campus Pulse Strip */}
          <StaggerGrid className="mt-14 pt-8 border-t border-slate-200/80 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
            <StaggerItem>
              <div className="smooth-card p-5 rounded-2xl bg-[#F8FAFC] dark:bg-[#0F1E36] border border-slate-200/80 dark:border-slate-800 hover:border-[#1D63ED]/40 hover:-translate-y-1">
                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <span>Live Digital Library Accesses</span>
                  <Activity className="w-3.5 h-3.5 text-[#1D63ED]" />
                </div>
                <p className="mt-2 text-2xl font-extrabold text-[#0F1E36] dark:text-white font-mono">
                  <LiveCounter initialValue={14280} minStep={1} maxStep={4} intervalMs={2400} />
                </p>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="smooth-card p-5 rounded-2xl bg-[#F8FAFC] dark:bg-[#0F1E36] border border-slate-200/80 dark:border-slate-800 hover:border-[#1D63ED]/40 hover:-translate-y-1">
                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <span>2026 Admissions Queries Logged</span>
                  <Activity className="w-3.5 h-3.5 text-[#1D63ED]" />
                </div>
                <p className="mt-2 text-2xl font-extrabold text-[#0F1E36] dark:text-white font-mono">
                  <LiveCounter initialValue={3842} minStep={1} maxStep={2} intervalMs={3100} />
                </p>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="smooth-card p-5 rounded-2xl bg-[#F8FAFC] dark:bg-[#0F1E36] border border-slate-200/80 dark:border-slate-800 hover:border-[#1D63ED]/40 hover:-translate-y-1">
                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <span>IDEA Lab Prototype Hours</span>
                  <Activity className="w-3.5 h-3.5 text-[#1D63ED]" />
                </div>
                <p className="mt-2 text-2xl font-extrabold text-[#0F1E36] dark:text-white font-mono">
                  <LiveCounter
                    initialValue={9640}
                    minStep={1}
                    maxStep={3}
                    intervalMs={2800}
                    suffix=" hrs"
                  />
                </p>
              </div>
            </StaggerItem>
          </StaggerGrid>
        </div>
      </section>

      {/* Full-Width Electric Royal Blue CTA Banner */}
      <section className="bg-[#1565F6] text-white py-16 lg:py-20">
        <FadeInUp className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-blue-100 mb-2">
              Admissions 2026–27 · REAP &amp; Direct Counselling
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-white">
              <ScrambleText text="Ready to Begin Your Journey?" />
            </h2>
            <p className="mt-3 text-base text-blue-100/90 leading-relaxed">
              Join an autonomous, NAAC Grade &lsquo;A&rsquo; engineering institute in Sitapura,
              Jaipur backed by the AICTE IDEA Lab and Poornima Group placement network.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={onOpenApply}
              className="group inline-flex items-center gap-2 px-6 py-3.5 text-sm font-bold text-[#1565F6] bg-white hover:bg-blue-50 rounded-xl shadow-lg hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] whitespace-nowrap cursor-pointer"
            >
              <span>Apply Now</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
            <a
              href="#admissions"
              onClick={(e) => {
                e.preventDefault();
                smoothScrollTo('#admissions', -104);
              }}
              className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold text-white border border-white/35 hover:bg-white/10 rounded-xl active:scale-[0.98] transition-all duration-200 whitespace-nowrap"
            >
              Contact Admissions
            </a>
          </div>
        </FadeInUp>
      </section>
    </>
  );
}
