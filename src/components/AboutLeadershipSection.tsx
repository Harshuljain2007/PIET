import { useState } from 'react';
import { ArrowRight, CheckCircle2, ChevronDown, ChevronUp } from 'lucide-react';
import { ACCREDITATIONS, IMAGES, LEADERSHIP } from '../data/pietData';
import { ScrambleText, ScrollCounter } from './TextEffects';
import { FadeInUp, SmoothExpand, StaggerGrid, StaggerItem } from './MotionPrimitives';

export function AboutLeadershipSection() {
  const [showStory, setShowStory] = useState(false);

  return (
    <section
      id="about"
      className="py-20 lg:py-28 bg-white dark:bg-[#081224] transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Official PIET Campus Photo with signature rounded-tr-[64px], dot pattern & floating Years card */}
          <FadeInUp className="lg:col-span-6 relative">
            <div
              aria-hidden="true"
              className="dot-pattern absolute -bottom-7 -left-5 w-48 h-48 rounded-2xl pointer-events-none"
            />
            <div
              aria-hidden="true"
              className="dot-pattern absolute -right-4 bottom-8 w-24 h-44 pointer-events-none"
            />

            <div className="relative overflow-hidden rounded-2xl rounded-tr-[64px] border border-slate-200/80 dark:border-slate-700/80 shadow-lg group">
              <img
                src={IMAGES.campusSide}
                alt="Poornima Institute of Engineering and Technology Academic Block A courtyard in Sitapura, Jaipur"
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full aspect-[4/3] object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
              />
            </div>

            <div className="smooth-card relative sm:absolute sm:bottom-5 sm:-right-4 mt-4 sm:mt-0 inline-flex items-center gap-3.5 bg-white dark:bg-[#0F1E36] border border-slate-200/90 dark:border-slate-700 rounded-2xl px-6 py-4 shadow-xl shadow-slate-900/10 hover:-translate-y-1">
              <span className="text-3xl sm:text-4xl font-extrabold text-[#1D63ED] dark:text-[#60A5FA] font-mono">
                <ScrollCounter to={19} suffix="+" />
              </span>
              <span className="text-xs font-medium text-slate-600 dark:text-slate-300 leading-tight">
                Years of
                <br />
                Excellence
              </span>
            </div>
          </FadeInUp>

          {/* Right: Welcome Story & 2x2 Checkmarks */}
          <FadeInUp delay={0.1} className="lg:col-span-6">
            <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#1D63ED] dark:text-[#60A5FA] mb-3">
              Welcome to PIET Jaipur
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#0F1E36] dark:text-white tracking-tight leading-[1.14]">
              <ScrambleText text="Where Ambition Finds Its Direction" />
            </h2>

            <p className="mt-5 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Established in 2007 under the Shanti Education Society (Poornima Foundation),
              Poornima Institute of Engineering &amp; Technology goes beyond classroom lectures.
              We nurture scientific temper, support student startups via PBIC, and prepare engineers
              through Outcome-Based Education and autonomous curricula.
            </p>

            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                'UGC Autonomous & NAAC Grade ‘A’',
                'AICTE IDEA Lab & PBIC Incubation',
                'NBA Accredited & NEP 2020 Tracks',
                'Strong Placement & Internship Cell',
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2.5 text-sm font-semibold text-[#0F1E36] dark:text-slate-100"
                >
                  <CheckCircle2 className="w-[18px] h-[18px] text-emerald-500 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => setShowStory((prev) => !prev)}
                className="group inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#0F1E36] dark:text-white bg-white dark:bg-[#0F1E36] border border-slate-200 dark:border-slate-700 hover:border-[#1D63ED] dark:hover:border-[#60A5FA] hover:text-[#1D63ED] dark:hover:text-[#60A5FA] rounded-xl shadow-xs hover:shadow-md hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer"
              >
                <span>{showStory ? 'Hide Accreditations & Leadership' : 'Discover Our Story'}</span>
                {showStory ? (
                  <ChevronUp className="w-4 h-4" />
                ) : (
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                )}
              </button>
            </div>
          </FadeInUp>
        </div>

        {/* Smooth Expandable Governance, Vision/Mission & Accreditations */}
        <SmoothExpand
          isOpen={showStory}
          className="mt-14 pt-12 border-t border-slate-200 dark:border-slate-800 space-y-12"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="smooth-card p-7 rounded-2xl bg-[#F8FAFC] dark:bg-[#0D1A2F] border border-slate-200/80 dark:border-slate-800 hover:border-[#1D63ED]/40">
              <p className="text-xs font-bold tracking-widest uppercase text-[#1D63ED] dark:text-[#60A5FA] mb-2">
                Institute Vision
              </p>
              <p className="text-base font-medium text-[#0F1E36] dark:text-slate-100 leading-relaxed">
                &ldquo;To create a knowledge-based society with scientific temper through
                cutting-edge technologies, innovative research and to become a valuable resource for
                enriching mankind.&rdquo;
              </p>
            </div>
            <div className="smooth-card p-7 rounded-2xl bg-[#F8FAFC] dark:bg-[#0D1A2F] border border-slate-200/80 dark:border-slate-800 hover:border-[#1D63ED]/40">
              <p className="text-xs font-bold tracking-widest uppercase text-[#1D63ED] dark:text-[#60A5FA] mb-2">
                Institute Mission
              </p>
              <p className="text-base font-medium text-[#0F1E36] dark:text-slate-100 leading-relaxed">
                &ldquo;To provide an environment that will allow students and faculty members to be
                skilled in the creation and implementation of new ideas.&rdquo;
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold text-[#0F1E36] dark:text-white mb-5">
              Approvals, Accreditations &amp; University Standings
            </h3>
            <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {ACCREDITATIONS.map((acc) => (
                <StaggerItem key={acc.authority}>
                  <div className="smooth-card h-full p-5 rounded-xl bg-white dark:bg-[#0D1A2F] border border-slate-200 dark:border-slate-800 hover:border-[#1D63ED]/50 hover:-translate-y-1">
                    <p className="text-xs font-mono font-semibold text-[#1D63ED] dark:text-[#60A5FA]">
                      {acc.status}
                    </p>
                    <h4 className="mt-1 text-sm font-bold text-[#0F1E36] dark:text-white">
                      {acc.authority}
                    </h4>
                    <p className="mt-2 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                      {acc.detail}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>

          <div>
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-xl font-bold text-[#0F1E36] dark:text-white">
                Institutional Leadership &amp; Board of Governors
              </h3>
              <button
                type="button"
                onClick={() => setShowStory(false)}
                className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-[#1D63ED] cursor-pointer"
              >
                <span>Collapse</span>
                <ChevronDown className="w-3.5 h-3.5 rotate-180" />
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {LEADERSHIP.map((leader) => (
                <article
                  key={leader.name}
                  className="smooth-card p-6 rounded-2xl bg-[#F8FAFC] dark:bg-[#0D1A2F] border border-slate-200 dark:border-slate-800 hover:border-[#1D63ED]/40 hover:-translate-y-1"
                >
                  <p className="text-xs font-semibold text-[#1D63ED] dark:text-[#60A5FA]">
                    {leader.role}
                  </p>
                  <h4 className="mt-1 text-lg font-bold text-[#0F1E36] dark:text-white">
                    {leader.name}
                  </h4>
                  <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {leader.bio}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </SmoothExpand>
      </div>
    </section>
  );
}
