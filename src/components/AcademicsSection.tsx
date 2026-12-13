import { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Clock,
  Users,
  Code2,
  BrainCircuit,
  Cpu,
  BookOpen,
  Wrench,
  Rocket,
  Briefcase,
  Building2,
} from 'lucide-react';
import { DEPARTMENTS, PROGRAMS, ProgramItem } from '../data/pietData';
import { ScrambleText, SmoothTextTransition } from './TextEffects';
import { FadeInUp, StaggerGrid, StaggerItem } from './MotionPrimitives';

interface AcademicsSectionProps {
  onSelectProgram: (program: ProgramItem) => void;
}

const CATEGORIES = ['All Programs', 'Core Computing', 'AI & Data', 'IoT & Emerging'] as const;
type FilterCategory = (typeof CATEGORIES)[number];

const TONE_STYLES = {
  blue: 'bg-blue-50 dark:bg-blue-950/60 text-[#1D63ED] dark:text-[#60A5FA]',
  amber: 'bg-amber-50 dark:bg-amber-950/50 text-amber-600 dark:text-amber-400',
  emerald: 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400',
};

function ProgramIcon({ tone }: { tone: 'blue' | 'amber' | 'emerald' }) {
  if (tone === 'amber') return <Briefcase className="w-5 h-5" />;
  if (tone === 'emerald') return <Building2 className="w-5 h-5" />;
  return <Users className="w-5 h-5" />;
}

function DeptIcon({ type }: { type: (typeof DEPARTMENTS)[number]['icon'] }) {
  switch (type) {
    case 'code':
      return <Code2 className="w-5 h-5" />;
    case 'brain':
      return <BrainCircuit className="w-5 h-5" />;
    case 'cpu':
      return <Cpu className="w-5 h-5" />;
    case 'book':
      return <BookOpen className="w-5 h-5" />;
    case 'wrench':
      return <Wrench className="w-5 h-5" />;
    case 'rocket':
      return <Rocket className="w-5 h-5" />;
  }
}

export function AcademicsSection({ onSelectProgram }: AcademicsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<FilterCategory>('All Programs');
  const [showAllPrograms, setShowAllPrograms] = useState(false);

  const filteredPrograms =
    activeCategory === 'All Programs'
      ? showAllPrograms
        ? PROGRAMS
        : PROGRAMS.slice(0, 3)
      : PROGRAMS.filter((p) => p.category === activeCategory);

  return (
    <>
      {/* SECTION 1: Programs Built for Tomorrow */}
      <section
        id="programs"
        className="py-20 lg:py-24 bg-[#F8FAFC] dark:bg-[#0B1526] border-t border-b border-slate-200/70 dark:border-slate-800 transition-colors duration-300"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInUp className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#1D63ED] dark:text-[#60A5FA] mb-3">
                Academic Excellence
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F1E36] dark:text-white tracking-tight">
                <ScrambleText text="Programs Built for Tomorrow" />
              </h2>
              <p className="mt-3 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                UGC Autonomous B.Tech pathways aligned with NEP 2020, industry minor honors, and
                mandatory semester-long internships.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {/* Spring Shared-Element Category Filter */}
              <div
                role="tablist"
                aria-label="Filter academic programs"
                className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 dark:bg-slate-800 rounded-xl"
              >
                {CATEGORIES.map((category) => {
                  const active = activeCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => {
                        setActiveCategory(category);
                        if (category !== 'All Programs') setShowAllPrograms(true);
                      }}
                      className={`relative px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'text-[#0F1E36] dark:text-white'
                          : 'text-slate-600 dark:text-slate-300 hover:text-[#0F1E36] dark:hover:text-white'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="program-category-pill"
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                          className="absolute inset-0 bg-white dark:bg-[#1D63ED] rounded-lg shadow-xs"
                        />
                      )}
                      <span className="relative z-10">{category}</span>
                    </button>
                  );
                })}
              </div>

              {activeCategory === 'All Programs' && (
                <button
                  type="button"
                  onClick={() => setShowAllPrograms((prev) => !prev)}
                  className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D63ED] dark:text-[#60A5FA] hover:underline whitespace-nowrap cursor-pointer"
                >
                  <span>{showAllPrograms ? 'Show featured' : 'View all programs'}</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </button>
              )}
            </div>
          </FadeInUp>

          <SmoothTextTransition
            valueKey={`${activeCategory}-${showAllPrograms}`}
            className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredPrograms.map((program) => (
              <article
                key={program.id}
                onClick={() => onSelectProgram(program)}
                className="smooth-card group bg-white dark:bg-[#0F1E36] rounded-2xl border border-slate-200/80 dark:border-slate-800 hover:border-[#1D63ED]/60 dark:hover:border-[#60A5FA]/60 p-7 flex flex-col justify-between shadow-xs hover:shadow-xl hover:shadow-[#1D63ED]/10 hover:-translate-y-1.5 cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110 ${
                        TONE_STYLES[program.accentTone]
                      }`}
                    >
                      <ProgramIcon tone={program.accentTone} />
                    </div>
                    <span className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#1D63ED] dark:text-[#60A5FA]">
                      {program.levelLabel}
                    </span>
                  </div>

                  <h3 className="mt-6 text-lg font-bold text-[#0F1E36] dark:text-white group-hover:text-[#1D63ED] dark:group-hover:text-[#60A5FA] transition-colors duration-200 leading-snug">
                    {program.title}
                  </h3>

                  <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {program.summary}
                  </p>
                </div>

                <div>
                  <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-800 flex items-center gap-5 text-xs text-slate-500 dark:text-slate-400">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{program.duration}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5" />
                      <span>{program.intakeLabel}</span>
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectProgram(program);
                    }}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D63ED] dark:text-[#60A5FA] cursor-pointer"
                  >
                    <span>Explore program</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1.5" />
                  </button>
                </div>
              </article>
            ))}
          </SmoothTextTransition>
        </div>
      </section>

      {/* SECTION 2: Our Departments 3x2 Staggered Grid */}
      <section
        id="departments"
        className="py-20 lg:py-24 bg-white dark:bg-[#081224] transition-colors duration-300"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInUp className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F1E36] dark:text-white tracking-tight">
              <ScrambleText text="Our Departments" />
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
              Specialized academic communities and innovation hubs led by experienced educators and
              researchers at PIET Jaipur.
            </p>
          </FadeInUp>

          <StaggerGrid className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {DEPARTMENTS.map((dept) => {
              const linkedProgram = PROGRAMS.find((p) => p.id === dept.programId) ?? PROGRAMS[0];
              return (
                <StaggerItem key={dept.id}>
                  <article
                    onClick={() => onSelectProgram(linkedProgram)}
                    className="smooth-card group relative h-full overflow-hidden bg-white dark:bg-[#0F1E36] rounded-2xl border border-slate-200/80 dark:border-slate-800 hover:border-[#1D63ED]/60 dark:hover:border-[#60A5FA]/60 p-7 shadow-xs hover:shadow-xl hover:shadow-[#1D63ED]/10 hover:-translate-y-1.5 cursor-pointer"
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-7 -right-7 w-20 h-20 rounded-full bg-blue-50/90 dark:bg-blue-950/50 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-135"
                    />

                    <div className="relative z-10">
                      <div className="w-11 h-11 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-[#1D63ED] dark:text-[#60A5FA] flex items-center justify-center transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110">
                        <DeptIcon type={dept.icon} />
                      </div>

                      <h3 className="mt-5 text-lg font-bold text-[#0F1E36] dark:text-white group-hover:text-[#1D63ED] dark:group-hover:text-[#60A5FA] transition-colors duration-200">
                        {dept.name}
                      </h3>

                      <p className="mt-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                        {dept.meta}
                      </p>

                      <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {dept.description}
                      </p>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectProgram(linkedProgram);
                        }}
                        className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D63ED] dark:text-[#60A5FA] cursor-pointer"
                      >
                        <span>Learn more</span>
                        <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1.5" />
                      </button>
                    </div>
                  </article>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>
    </>
  );
}
