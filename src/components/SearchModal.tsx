import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Search, X, ArrowRight } from 'lucide-react';
import { PROGRAMS, DEPARTMENTS, NOTICES, ProgramItem } from '../data/pietData';
import { SMOOTH_EASE } from './MotionPrimitives';
import { smoothScrollTo } from '../utils/smoothScroll';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProgram: (program: ProgramItem) => void;
}

export function SearchModal({ isOpen, onClose, onSelectProgram }: SearchModalProps) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const q = query.trim().toLowerCase();
  const matchedPrograms = PROGRAMS.filter(
    (p) =>
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.department.toLowerCase().includes(q) ||
      p.summary.toLowerCase().includes(q)
  );
  const matchedDepts = DEPARTMENTS.filter(
    (d) => !q || d.name.toLowerCase().includes(q) || d.description.toLowerCase().includes(q)
  );
  const matchedNotices = NOTICES.filter(
    (n) => !q || n.title.toLowerCase().includes(q) || n.summary.toLowerCase().includes(q)
  );

  const jumpTo = (hash: string) => {
    onClose();
    window.setTimeout(() => smoothScrollTo(hash, -104), 80);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="search-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          role="dialog"
          aria-modal="true"
          aria-label="Search PIET Jaipur"
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-slate-950/60 backdrop-blur-xs"
        >
          <motion.div
            key="search-modal-card"
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.26, ease: SMOOTH_EASE }}
            data-lenis-prevent
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl bg-white dark:bg-[#0F1E36] border border-slate-200 dark:border-slate-700 rounded-2xl shadow-2xl overflow-hidden"
          >
            <div className="flex items-center gap-3 px-5 py-4 border-b border-slate-200 dark:border-slate-800">
              <Search className="w-5 h-5 text-[#1D63ED]" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search B.Tech programs, departments, AICTE IDEA Lab, or notices..."
                className="flex-1 bg-transparent text-sm text-[#0F1E36] dark:text-white placeholder:text-slate-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="w-8 h-8 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 flex items-center justify-center active:scale-95 transition-transform cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto p-5 space-y-6">
              {matchedPrograms.length > 0 && (
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400 mb-2.5">
                    Academic Programs
                  </p>
                  <div className="space-y-1.5">
                    {matchedPrograms.map((prog) => (
                      <button
                        key={prog.id}
                        type="button"
                        onClick={() => {
                          onSelectProgram(prog);
                          onClose();
                        }}
                        className="w-full text-left px-3.5 py-2.5 rounded-xl hover:bg-blue-50 dark:hover:bg-slate-800 flex items-center justify-between gap-3 transition-colors duration-150 cursor-pointer"
                      >
                        <div>
                          <p className="text-sm font-semibold text-[#0F1E36] dark:text-white">
                            {prog.title}
                          </p>
                          <p className="text-xs text-slate-500 dark:text-slate-400">
                            {prog.department}
                          </p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-[#1D63ED] shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {matchedDepts.length > 0 && (
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400 mb-2.5">
                    Departments &amp; Centers
                  </p>
                  <div className="space-y-1.5">
                    {matchedDepts.map((dept) => (
                      <button
                        key={dept.id}
                        type="button"
                        onClick={() => jumpTo('#departments')}
                        className="w-full text-left px-3.5 py-2.5 rounded-xl hover:bg-blue-50 dark:hover:bg-slate-800 transition-colors duration-150 cursor-pointer"
                      >
                        <p className="text-sm font-semibold text-[#0F1E36] dark:text-white">
                          {dept.name}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">{dept.meta}</p>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {matchedNotices.length > 0 && (
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400 mb-2.5">
                    Latest Notices
                  </p>
                  <div className="space-y-1.5">
                    {matchedNotices.map((notice) => (
                      <button
                        key={notice.id}
                        type="button"
                        onClick={() => jumpTo('#updates')}
                        className="w-full text-left px-3.5 py-2.5 rounded-xl hover:bg-blue-50 dark:hover:bg-slate-800 transition-colors duration-150 cursor-pointer"
                      >
                        <p className="text-sm font-semibold text-[#0F1E36] dark:text-white">
                          {notice.title}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">{notice.date}</p>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {matchedPrograms.length === 0 &&
                matchedDepts.length === 0 &&
                matchedNotices.length === 0 && (
                  <p className="py-8 text-center text-sm text-slate-500 dark:text-slate-400">
                    No matching results for &ldquo;{query}&rdquo;. Try searching &ldquo;AI&rdquo;,
                    &ldquo;IDEA Lab&rdquo;, or &ldquo;REAP&rdquo;.
                  </p>
                )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
