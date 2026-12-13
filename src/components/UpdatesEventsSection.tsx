import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Calendar, Clock, MapPin, X } from 'lucide-react';
import { IMAGES, NOTICES, UPCOMING_EVENTS, NoticeItem, EventItem } from '../data/pietData';
import { ScrambleText } from './TextEffects';
import { FadeInUp, SMOOTH_EASE } from './MotionPrimitives';

const TAG_TONES = {
  amber: 'bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300',
  blue: 'bg-blue-50 dark:bg-blue-950/60 text-[#1D63ED] dark:text-[#60A5FA]',
  emerald: 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300',
};

export function UpdatesEventsSection() {
  const [showAllNotices, setShowAllNotices] = useState(false);
  const [activeModal, setActiveModal] = useState<
    { type: 'notice'; item: NoticeItem } | { type: 'event'; item: EventItem } | null
  >(null);

  useEffect(() => {
    if (!activeModal) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveModal(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeModal]);

  const displayedNotices = showAllNotices ? NOTICES : NOTICES.slice(0, 3);

  return (
    <section
      id="updates"
      className="py-20 lg:py-24 bg-[#F8FAFC] dark:bg-[#0B1526] border-t border-b border-slate-200/70 dark:border-slate-800 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeInUp className="max-w-2xl">
          <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#1D63ED] dark:text-[#60A5FA] mb-3">
            Stay Informed
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F1E36] dark:text-white tracking-tight">
            <ScrambleText text="Latest Updates" />
          </h2>
          <p className="mt-2.5 text-base text-slate-600 dark:text-slate-300">
            Announcements, autonomous academic schedules, international conferences, and events on
            campus.
          </p>
        </FadeInUp>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left 7 Cols: Notice Rows */}
          <FadeInUp className="lg:col-span-7">
            <div className="divide-y divide-slate-200 dark:divide-slate-800 border-t border-b border-slate-200 dark:border-slate-800">
              {displayedNotices.map((notice) => (
                <motion.button
                  layout
                  key={notice.id}
                  type="button"
                  onClick={() => setActiveModal({ type: 'notice', item: notice })}
                  className="group w-full text-left py-6 px-2 sm:px-3 flex items-start justify-between gap-4 hover:bg-white dark:hover:bg-[#0F1E36] rounded-xl transition-colors duration-200 cursor-pointer"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-5">
                    <span
                      className={`inline-block px-2.5 py-1 rounded-md text-[10px] font-bold tracking-wider uppercase whitespace-nowrap shrink-0 mt-0.5 ${
                        TAG_TONES[notice.tone]
                      }`}
                    >
                      {notice.tag}
                    </span>
                    <div>
                      <h3 className="text-base font-bold text-[#0F1E36] dark:text-white group-hover:text-[#1D63ED] dark:group-hover:text-[#60A5FA] transition-colors duration-200">
                        {notice.title}
                      </h3>
                      <p className="mt-1 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                        {notice.summary}
                      </p>
                      <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 font-mono">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{notice.date}</span>
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#1D63ED] dark:text-[#60A5FA] shrink-0 mt-1.5 transition-transform duration-200 group-hover:translate-x-1.5" />
                </motion.button>
              ))}
            </div>

            <div className="mt-7">
              <button
                type="button"
                onClick={() => setShowAllNotices((prev) => !prev)}
                className="px-5 py-2.5 text-sm font-semibold text-[#0F1E36] dark:text-white bg-white dark:bg-[#0F1E36] border border-slate-200 dark:border-slate-700 hover:border-[#1D63ED] hover:text-[#1D63ED] rounded-xl shadow-xs hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-200 cursor-pointer"
              >
                {showAllNotices ? 'Show fewer notices' : 'View all notices'}
              </button>
            </div>
          </FadeInUp>

          {/* Right 5 Cols: Elevated Upcoming Events Card */}
          <FadeInUp
            delay={0.12}
            className="lg:col-span-5 bg-white dark:bg-[#0F1E36] border border-slate-200/80 dark:border-slate-800 rounded-2xl p-6 sm:p-7 shadow-lg shadow-slate-900/5"
          >
            <h3 className="text-lg font-bold text-[#0F1E36] dark:text-white pb-4 border-b border-slate-100 dark:border-slate-800">
              Upcoming events
            </h3>

            <div className="mt-5 mb-5 overflow-hidden rounded-xl border border-slate-200/70 dark:border-slate-700/70 group">
              <img
                src={IMAGES.conference}
                alt="International delegates and students during ICRACS conference at PIET Jaipur"
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full aspect-[16/9] object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
              />
            </div>

            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {UPCOMING_EVENTS.map((evt) => (
                <button
                  key={evt.id}
                  type="button"
                  onClick={() => setActiveModal({ type: 'event', item: evt })}
                  className="group w-full text-left py-4 flex items-start gap-4 hover:bg-slate-50 dark:hover:bg-slate-800/40 rounded-xl px-2 -mx-2 transition-colors duration-200 cursor-pointer"
                >
                  <div className="w-14 h-14 rounded-xl bg-[#091830] dark:bg-[#1D63ED] text-white flex flex-col items-center justify-center shrink-0 shadow-xs transition-transform duration-200 group-hover:scale-105">
                    <span className="text-lg font-extrabold leading-none font-mono">{evt.day}</span>
                    <span className="text-[10px] font-bold tracking-widest uppercase text-slate-300 dark:text-blue-100 mt-0.5">
                      {evt.month}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <span className="inline-block px-2 py-0.5 rounded bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 text-[10px] font-bold tracking-wider uppercase">
                      {evt.category}
                    </span>
                    <h4 className="mt-1.5 text-sm font-bold text-[#0F1E36] dark:text-white group-hover:text-[#1D63ED] dark:group-hover:text-[#60A5FA] transition-colors duration-200">
                      {evt.title}
                    </h4>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">{evt.timeVenue}</span>
                    </p>
                  </div>
                </button>
              ))}
            </div>

            <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setActiveModal({ type: 'event', item: UPCOMING_EVENTS[0] })}
                className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D63ED] dark:text-[#60A5FA] cursor-pointer"
              >
                <span>Browse event details</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1.5" />
              </button>
            </div>
          </FadeInUp>
        </div>
      </div>

      {/* Smooth Animated Notice / Event Modal */}
      <AnimatePresence>
        {activeModal && (
          <motion.div
            key="notice-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            role="dialog"
            aria-modal="true"
            onClick={() => setActiveModal(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs"
          >
            <motion.div
              key="notice-modal-card"
              initial={{ opacity: 0, scale: 0.94, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.28, ease: SMOOTH_EASE }}
              onClick={(e) => e.stopPropagation()}
              data-lenis-prevent
              className="w-full max-w-lg bg-white dark:bg-[#0F1E36] border border-slate-200 dark:border-slate-700 rounded-2xl p-6 sm:p-8 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
                <div>
                  <span className="text-xs font-bold tracking-widest uppercase text-[#1D63ED] dark:text-[#60A5FA]">
                    {activeModal.type === 'notice'
                      ? activeModal.item.tag
                      : activeModal.item.category}
                  </span>
                  <h3 className="mt-1 text-xl font-extrabold text-[#0F1E36] dark:text-white">
                    {activeModal.item.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  aria-label="Close modal"
                  className="w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300 active:scale-95 transition-transform cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {activeModal.type === 'notice' ? (
                  <>
                    <p className="text-xs font-mono text-slate-500">
                      Published: {activeModal.item.date}
                    </p>
                    <p>{activeModal.item.detail}</p>
                  </>
                ) : (
                  <>
                    <p className="inline-flex items-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400">
                      <MapPin className="w-3.5 h-3.5 text-[#1D63ED]" />
                      <span>
                        {activeModal.item.day} {activeModal.item.month} ·{' '}
                        {activeModal.item.timeVenue}
                      </span>
                    </p>
                    <p>{activeModal.item.description}</p>
                  </>
                )}
              </div>

              <div className="mt-6 flex justify-end">
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  className="px-5 py-2.5 text-sm font-semibold text-white bg-[#1D63ED] hover:bg-[#1550C9] rounded-xl active:scale-[0.98] transition-all cursor-pointer"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
