import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X, ArrowRight } from 'lucide-react';
import { ProgramItem } from '../data/pietData';
import { SMOOTH_EASE } from './MotionPrimitives';

interface ProgramDrawerProps {
  program: ProgramItem | null;
  onClose: () => void;
  onApplyForProgram: (programTitle: string) => void;
}

export function ProgramDrawer({ program, onClose, onApplyForProgram }: ProgramDrawerProps) {
  useEffect(() => {
    if (!program) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [program, onClose]);

  return (
    <AnimatePresence>
      {program && (
        <motion.div
          key="program-drawer-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 flex justify-end bg-slate-950/55 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-program-title"
          onClick={onClose}
        >
          <motion.div
            key="program-drawer-panel"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.38, ease: SMOOTH_EASE }}
            data-lenis-prevent
            className="w-full max-w-xl bg-white dark:bg-[#0F1E36] h-full overflow-y-auto border-l border-slate-200 dark:border-slate-800 flex flex-col justify-between shadow-2xl will-change-transform"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6 sm:p-8 space-y-6">
              <div className="flex items-start justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
                <div>
                  <p className="font-mono text-xs font-semibold text-[#1D63ED] dark:text-[#60A5FA]">
                    {program.code} · {program.duration} · {program.intakeLabel}
                  </p>
                  <h2
                    id="drawer-program-title"
                    className="mt-1.5 text-2xl sm:text-3xl font-extrabold text-[#0F1E36] dark:text-white leading-tight"
                  >
                    {program.title}
                  </h2>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    {program.department} · {program.accreditation}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close program details"
                  className="w-10 h-10 inline-flex items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 active:scale-95 transition-all shrink-0 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                {program.summary}
              </p>

              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                  Curriculum &amp; Academic Highlights
                </h3>
                <ul className="space-y-2.5 text-sm text-slate-700 dark:text-slate-200">
                  {program.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 leading-relaxed">
                      <span
                        aria-hidden="true"
                        className="text-[#1D63ED] dark:text-[#60A5FA] font-bold"
                      >
                        —
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <dl className="divide-y divide-slate-200 dark:divide-slate-800 border-t border-b border-slate-200 dark:border-slate-800 text-sm">
                <div className="py-4">
                  <dt className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                    Minor &amp; Specialization Tracks
                  </dt>
                  <dd className="text-slate-700 dark:text-slate-200">
                    {program.minorTracks.join('  ·  ')}
                  </dd>
                </div>
                <div className="py-4">
                  <dt className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                    Dedicated Laboratories
                  </dt>
                  <dd className="text-slate-700 dark:text-slate-200">
                    {program.labs.join('  ·  ')}
                  </dd>
                </div>
                <div className="py-4">
                  <dt className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                    Eligibility &amp; Admission Route
                  </dt>
                  <dd className="text-slate-700 dark:text-slate-200 leading-relaxed">
                    {program.eligibility}
                  </dd>
                </div>
                <div className="py-4">
                  <dt className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                    Graduate Career Pathways
                  </dt>
                  <dd className="text-slate-700 dark:text-slate-200">
                    {program.careerPaths.join('  ·  ')}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="p-6 sm:px-8 border-t border-slate-200 dark:border-slate-800 bg-[#F8FAFC] dark:bg-[#0B1526] flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-[#0F1E36] dark:hover:text-white cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => onApplyForProgram(program.title)}
                className="group inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#1D63ED] hover:bg-[#1550C9] rounded-xl shadow-md shadow-[#1D63ED]/25 active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Apply for this Program</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
