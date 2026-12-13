import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(media.matches);
    const listener = (e: MediaQueryListEvent) => setReduced(e.matches);
    media.addEventListener('change', listener);
    return () => media.removeEventListener('change', listener);
  }, []);
  return reduced;
}

/**
 * 1. Animated Counter (0 -> target automatically on mount)
 */
interface AnimatedCounterProps {
  to: number;
  from?: number;
  duration?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}

export function AnimatedCounter({
  to,
  from = 0,
  duration = 1400,
  decimals = 0,
  prefix = '',
  suffix = '',
  className = '',
}: AnimatedCounterProps) {
  const reduced = usePrefersReducedMotion();
  const [value, setValue] = useState(reduced ? to : from);

  useEffect(() => {
    if (reduced) {
      setValue(to);
      return;
    }
    let rafId = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(from + (to - from) * eased);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setValue(to);
      }
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [to, from, duration, reduced]);

  const formatted =
    decimals > 0
      ? value.toFixed(decimals)
      : Math.round(value).toLocaleString('en-IN');

  return (
    <span className={`tabular-nums ${className}`}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

/**
 * 2. Scroll-Triggered Counter (counts up when scrolling into view)
 */
interface ScrollCounterProps {
  to: number;
  duration?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}

export function ScrollCounter({
  to,
  duration = 1500,
  decimals = 0,
  prefix = '',
  suffix = '',
  className = '',
}: ScrollCounterProps) {
  const reduced = usePrefersReducedMotion();
  const ref = useRef<HTMLSpanElement | null>(null);
  const [inView, setInView] = useState(false);
  const [value, setValue] = useState(reduced ? to : 0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;
    if (reduced) {
      setValue(to);
      return;
    }
    let rafId = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(to * eased);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setValue(to);
      }
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, to, duration, reduced]);

  const formatted =
    decimals > 0
      ? value.toFixed(decimals)
      : Math.round(value).toLocaleString('en-IN');

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

/**
 * 3. Odometer Animation (digits roll vertically like a mechanical odometer)
 */
const DIGITS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];

function OdometerDigit({ digit, delayMs }: { digit: string; delayMs: number }) {
  const numeric = Number(digit);
  if (Number.isNaN(numeric)) {
    return <span className="inline-block">{digit}</span>;
  }
  return (
    <span className="inline-block relative h-[1.15em] overflow-hidden align-bottom leading-[1.15em]">
      <span
        className="flex flex-col transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform"
        style={{
          transform: `translateY(-${numeric * 10}%)`,
          transitionDelay: `${delayMs}ms`,
        }}
      >
        {DIGITS.map((d) => (
          <span key={d} className="h-[1.15em] flex items-center justify-center">
            {d}
          </span>
        ))}
      </span>
    </span>
  );
}

interface OdometerNumberProps {
  value: string;
  triggerOnScroll?: boolean;
  className?: string;
}

export function OdometerNumber({
  value,
  triggerOnScroll = true,
  className = '',
}: OdometerNumberProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [activated, setActivated] = useState(!triggerOnScroll);

  useEffect(() => {
    if (!triggerOnScroll) {
      setActivated(true);
      return;
    }
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setActivated(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [triggerOnScroll]);

  const displayed = activated
    ? value
    : value.replace(/[0-9]/g, '0');

  return (
    <span
      ref={ref}
      aria-label={value}
      className={`inline-flex items-baseline tabular-nums ${className}`}
    >
      {displayed.split('').map((char, idx) => (
        <OdometerDigit key={`${idx}-${char === ',' || char === '.' ? char : 'd'}`} digit={char} delayMs={idx * 45} />
      ))}
    </span>
  );
}

/**
 * 4. Live Counter / Real-Time Counter (continuously updates with odometer digits)
 */
interface LiveCounterProps {
  initialValue: number;
  minStep?: number;
  maxStep?: number;
  intervalMs?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}

export function LiveCounter({
  initialValue,
  minStep = 1,
  maxStep = 3,
  intervalMs = 2600,
  prefix = '',
  suffix = '',
  className = '',
}: LiveCounterProps) {
  const reduced = usePrefersReducedMotion();
  const [count, setCount] = useState(initialValue);

  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => {
      const delta = Math.floor(Math.random() * (maxStep - minStep + 1)) + minStep;
      setCount((prev) => prev + delta);
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [minStep, maxStep, intervalMs, reduced]);

  return (
    <OdometerNumber
      value={`${prefix}${count.toLocaleString('en-IN')}${suffix}`}
      triggerOnScroll={false}
      className={className}
    />
  );
}

/**
 * 5. Typing Animation (letters appear one by one with zero layout shift)
 */
interface TypingTextProps {
  words: string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseMs?: number;
  loop?: boolean;
  active?: boolean;
  className?: string;
}

export function TypingText({
  words,
  typingSpeed = 68,
  deletingSpeed = 42,
  pauseMs = 2200,
  loop = true,
  active = true,
  className = '',
}: TypingTextProps) {
  const reduced = usePrefersReducedMotion();
  const [wordIndex, setWordIndex] = useState(0);
  const [charCount, setCharCount] = useState(reduced ? words[0].length : 0);
  const [isDeleting, setIsDeleting] = useState(false);

  const longestWord = words.reduce(
    (longest, current) => (current.length > longest.length ? current : longest),
    words[0] ?? ''
  );

  // Reset typing cleanly whenever active transitions back to false (e.g. replaying splash)
  useEffect(() => {
    if (!active && !reduced) {
      setWordIndex(0);
      setCharCount(0);
      setIsDeleting(false);
    }
  }, [active, reduced]);

  useEffect(() => {
    if (reduced) {
      setCharCount(words[0].length);
      return;
    }
    if (!active) return;

    const currentWord = words[wordIndex % words.length];

    if (!isDeleting && charCount === currentWord.length) {
      if (!loop && words.length <= 1) return;
      const pauseTimer = window.setTimeout(() => setIsDeleting(true), pauseMs);
      return () => window.clearTimeout(pauseTimer);
    }

    if (isDeleting && charCount === 0) {
      setIsDeleting(false);
      setWordIndex((prev) => (prev + 1) % words.length);
      return;
    }

    const timer = window.setTimeout(
      () => {
        setCharCount((prev) => prev + (isDeleting ? -1 : 1));
      },
      isDeleting ? deletingSpeed : typingSpeed
    );

    return () => window.clearTimeout(timer);
  }, [charCount, isDeleting, wordIndex, words, typingSpeed, deletingSpeed, pauseMs, loop, active, reduced]);

  const displayed = reduced ? words[0] : words[wordIndex % words.length].slice(0, charCount);

  return (
    <span className={`relative inline-block align-baseline whitespace-nowrap ${className}`}>
      {/* Invisible ghost reserves exact width/height so words never wrap or jump mid-typing */}
      <span className="invisible select-none whitespace-pre" aria-hidden="true">
        {longestWord}
      </span>
      <span className="sr-only">{words[0]}</span>
      <span
        aria-hidden="true"
        className="absolute left-0 top-0 inline-flex items-baseline whitespace-pre"
      >
        <span>{displayed}</span>
        {!reduced && (
          <span className="inline-block w-[3px] h-[0.82em] ml-1 self-center bg-current animate-caret" />
        )}
      </span>
    </span>
  );
}

/**
 * 6. Text Scramble Animation (letters scramble and resolve into the target word)
 */
const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';

interface ScrambleTextProps {
  text: string;
  triggerOnScroll?: boolean;
  scrambleOnHover?: boolean;
  className?: string;
}

export function ScrambleText({
  text,
  triggerOnScroll = true,
  scrambleOnHover = true,
  className = '',
}: ScrambleTextProps) {
  const reduced = usePrefersReducedMotion();
  const ref = useRef<HTMLSpanElement | null>(null);
  const [display, setDisplay] = useState(text);
  const runningRef = useRef(false);
  const hasScrolledRef = useRef(false);

  const runScramble = () => {
    if (reduced || runningRef.current) return;
    runningRef.current = true;
    let iteration = 0;
    const step = Math.max(1 / 2.5, text.length / 26);

    const interval = window.setInterval(() => {
      setDisplay(
        text
          .split('')
          .map((char, index) => {
            if (char === ' ' || char === '&' || char === '—' || char === '-') return char;
            if (index < iteration) return text[index];
            return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
          })
          .join('')
      );

      iteration += step;
      if (iteration >= text.length) {
        window.clearInterval(interval);
        setDisplay(text);
        runningRef.current = false;
      }
    }, 28);
  };

  useEffect(() => {
    setDisplay(text);
    if (!triggerOnScroll) {
      runScramble();
      return;
    }
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasScrolledRef.current) {
          hasScrolledRef.current = true;
          runScramble();
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    observer.observe(el);
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, triggerOnScroll]);

  return (
    <span
      ref={ref}
      onMouseEnter={scrambleOnHover ? runScramble : undefined}
      className={className}
    >
      {display}
    </span>
  );
}

/**
 * 7. Smooth Count-Up / Text Transition Animation
 */
interface SmoothTextTransitionProps {
  valueKey: string;
  children: React.ReactNode;
  className?: string;
}

export function SmoothTextTransition({
  valueKey,
  children,
  className = '',
}: SmoothTextTransitionProps) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={valueKey}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        className={className}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
