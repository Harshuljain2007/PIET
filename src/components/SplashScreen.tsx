import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { IMAGES } from '../data/pietData';
import { AnimatedCounter, ScrambleText } from './TextEffects';
import { SMOOTH_EASE } from './MotionPrimitives';

interface SplashScreenProps {
  visible: boolean;
  onComplete: () => void;
}

export function SplashScreen({ visible, onComplete }: SplashScreenProps) {
  const [progressDone, setProgressDone] = useState(false);

  useEffect(() => {
    if (!visible) return;
    setProgressDone(false);
    const doneTimer = window.setTimeout(() => setProgressDone(true), 1450);
    const closeTimer = window.setTimeout(() => onComplete(), 1850);
    return () => {
      window.clearTimeout(doneTimer);
      window.clearTimeout(closeTimer);
    };
  }, [visible, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="piet-splash"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.03,
            filter: 'blur(6px)',
          }}
          transition={{ duration: 0.55, ease: SMOOTH_EASE }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#091830] text-white px-6 overflow-hidden will-change-transform"
          role="status"
          aria-label="Loading Poornima Institute of Engineering and Technology"
        >
          <motion.div
            aria-hidden="true"
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.2, ease: SMOOTH_EASE }}
            className="pointer-events-none absolute -right-40 -bottom-40 w-[520px] h-[520px] rounded-full border border-[#60A5FA]/15"
          />
          <motion.div
            aria-hidden="true"
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.1, ease: SMOOTH_EASE }}
            className="pointer-events-none absolute -left-32 -top-32 w-[420px] h-[420px] rounded-full border border-[#1D63ED]/20"
          />

          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.55, ease: SMOOTH_EASE }}
            className="relative z-10 flex flex-col items-center text-center max-w-xl"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, ease: SMOOTH_EASE }}
              className="bg-white rounded-2xl px-5 py-3 shadow-xl shadow-black/25 mb-6"
            >
              <img
                src={IMAGES.logo}
                alt="Poornima Institute of Engineering & Technology (PIET), Jaipur"
                className="h-12 sm:h-14 w-auto object-contain"
              />
            </motion.div>

            <p className="text-xs font-mono tracking-[0.22em] uppercase text-[#60A5FA] mb-3">
              Est. 2007 · Sitapura, Jaipur
            </p>

            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
              <ScrambleText
                text="POORNIMA INSTITUTE"
                triggerOnScroll={false}
                scrambleOnHover={false}
              />
            </h1>

            <p className="mt-2 text-sm sm:text-base text-slate-300 font-medium">
              of Engineering &amp; Technology · NAAC Grade &lsquo;A&rsquo; · UGC Autonomous
            </p>

            <div className="mt-8 w-64 sm:w-72">
              <div className="flex items-center justify-between text-xs font-mono text-slate-300 mb-2">
                <span>{progressDone ? 'Campus Ready' : 'Initializing Experience'}</span>
                <AnimatedCounter
                  to={100}
                  duration={1350}
                  suffix="%"
                  className="text-[#60A5FA] font-semibold"
                />
              </div>
              <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 1.4, ease: SMOOTH_EASE }}
                  style={{ transformOrigin: 'left' }}
                  className="h-full bg-gradient-to-r from-[#1D63ED] to-[#60A5FA]"
                />
              </div>
            </div>

            <button
              type="button"
              onClick={onComplete}
              className="mt-7 text-xs font-medium text-slate-400 hover:text-white transition-colors duration-200 cursor-pointer"
            >
              Enter Website →
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
