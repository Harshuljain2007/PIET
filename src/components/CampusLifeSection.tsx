import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { BookOpen, FlaskConical, Monitor, Landmark, X, ArrowUpRight } from 'lucide-react';
import { CAMPUS_SHOWCASE, CampusHighlightCard } from '../data/pietData';
import { ScrambleText } from './TextEffects';
import { FadeInUp, SMOOTH_EASE, StaggerGrid, StaggerItem } from './MotionPrimitives';

function CampusIcon({ type }: { type: CampusHighlightCard['icon'] }) {
  switch (type) {
    case 'library':
      return <BookOpen className="w-5 h-5" />;
    case 'flask':
      return <FlaskConical className="w-5 h-5" />;
    case 'monitor':
      return <Monitor className="w-5 h-5" />;
    case 'building':
      return <Landmark className="w-5 h-5" />;
  }
}

export function CampusLifeSection() {
  const [selectedCard, setSelectedCard] = useState<CampusHighlightCard | null>(null);

  useEffect(() => {
    if (!selectedCard) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedCard(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedCard]);

  return (
    <section
      id="campus"
      className="py-20 lg:py-28 bg-[#091830] text-white relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeInUp className="text-center max-w-2xl mx-auto">
          <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#60A5FA] mb-3">
            Life at PIET Jaipur
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-white tracking-tight leading-[1.12]">
            <ScrambleText text="A Campus Designed for Growth" />
          </h2>
          <p className="mt-4 text-base text-slate-300 leading-relaxed">
            Modern spaces in Sitapura, Jaipur where ideas are prototyped, friendships are formed,
            and engineering talent thrives across IEEE, ACM, IETE, and ISTE student chapters.
          </p>
        </FadeInUp>

        <StaggerGrid className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CAMPUS_SHOWCASE.map((card) => (
            <StaggerItem key={card.id}>
              <button
                type="button"
                onClick={() => setSelectedCard(card)}
                className="smooth-card group relative w-full h-[360px] rounded-2xl overflow-hidden text-left border border-white/10 hover:border-[#60A5FA]/60 shadow-lg hover:shadow-2xl hover:shadow-[#1D63ED]/25 hover:-translate-y-2 cursor-pointer"
              >
                <img
                  src={card.image}
                  alt={card.title}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110"
                />

                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#071326]/95 via-[#071326]/55 to-[#071326]/15 group-hover:via-[#071326]/45 transition-colors duration-300"
                />

                <div className="absolute top-4 right-4 w-9 h-9 rounded-lg bg-white/10 backdrop-blur-md border border-white/15 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]">
                  <ArrowUpRight className="w-4 h-4" />
                </div>

                <div className="absolute inset-x-0 bottom-0 p-6">
                  <div className="w-11 h-11 rounded-xl bg-[#1D63ED] text-white flex items-center justify-center shadow-md shadow-[#1D63ED]/30 mb-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110">
                    <CampusIcon type={card.icon} />
                  </div>
                  <h3 className="text-lg font-bold text-white leading-snug">{card.title}</h3>
                  <p className="mt-1.5 text-xs sm:text-[13px] text-slate-200/90 leading-relaxed">
                    {card.description}
                  </p>
                </div>
              </button>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>

      {/* Smooth Animated Lightbox Modal */}
      <AnimatePresence>
        {selectedCard && (
          <motion.div
            key="campus-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="campus-modal-title"
            onClick={() => setSelectedCard(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm"
          >
            <motion.div
              key="campus-modal-card"
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.32, ease: SMOOTH_EASE }}
              onClick={(e) => e.stopPropagation()}
              data-lenis-prevent
              className="w-full max-w-2xl bg-white dark:bg-[#0F1E36] text-[#0F1E36] dark:text-white rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 shadow-2xl"
            >
              <div className="relative aspect-[16/9] bg-slate-900">
                <img
                  src={selectedCard.image}
                  alt={selectedCard.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setSelectedCard(null)}
                  aria-label="Close campus detail"
                  className="absolute top-4 right-4 w-10 h-10 rounded-xl bg-slate-950/60 hover:bg-slate-950/85 text-white flex items-center justify-center active:scale-95 transition-all cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-6 sm:p-8">
                <p className="text-xs font-bold uppercase tracking-widest text-[#1D63ED] dark:text-[#60A5FA]">
                  {selectedCard.tag} · PIET Sitapura Campus
                </p>
                <h3 id="campus-modal-title" className="mt-1.5 text-2xl font-extrabold">
                  {selectedCard.title}
                </h3>
                <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  {selectedCard.fullDetail}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
