import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';

// =========================================================================
// CINEMATIC MOTION TOKENS (Shared across JS & CSS)
// =========================================================================
export const MOTION_TOKENS = {
  duration: {
    fast: 0.14,
    standard: 0.24,
    smooth: 0.42,
    cinematic: 0.7,
  },
  stagger: 0.06,
  ease: {
    standard: [0.2, 0.7, 0.2, 1] as const,
    cinematic: [0.22, 1, 0.36, 1] as const,
    spring: { type: 'spring', stiffness: 380, damping: 28 },
  },
  distance: {
    small: 8,
    medium: 18,
    large: 28,
  },
};

// =========================================================================
// HOOK: usePrefersReducedMotion
// =========================================================================
export function usePrefersReducedMotion() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const listener = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches);
    };

    mediaQuery.addEventListener('change', listener);
    return () => mediaQuery.removeEventListener('change', listener);
  }, []);

  return prefersReducedMotion;
}

// =========================================================================
// COMPONENT: ScrollProgressBar (Thin top gold cinematic indicator)
// =========================================================================
export const ScrollProgressBar: React.FC = () => {
  const [progress, setProgress] = useState(0);
  const prefersReduced = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReduced) return;

    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
          if (totalHeight > 0) {
            const current = Math.min(Math.max(window.scrollY / totalHeight, 0), 1);
            setProgress(current);
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [prefersReduced]);

  if (prefersReduced || progress === 0) return null;

  return (
    <div
      className="fixed top-0 left-0 right-0 h-[2px] z-[60] bg-transparent pointer-events-none"
      aria-hidden="true"
    >
      <div
        className="h-full bg-gradient-to-r from-[#FFD700] via-[#FFE55C] to-[#FFD700] shadow-[0_0_8px_rgba(255,215,0,0.8)] origin-left will-change-transform"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  );
};

// =========================================================================
// COMPONENT: Preloader (Refined 650ms First-Load Cinematic Experience)
// - Displays MT Production brand mark with short opacity & scale transition
// - Reveals thin gold line
// - Reveals tagline "STORIES BEYOND IMAGINATION"
// - Transitions into website smoothly; shown only once per session
// =========================================================================
export const Preloader: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const prefersReduced = usePrefersReducedMotion();

  useEffect(() => {
    // If reduced motion is preferred, or already shown this session, dismiss immediately
    if (prefersReduced || sessionStorage.getItem('mt_intro_seen')) {
      onComplete();
      return;
    }

    // Safety timeout: Never lock the user out, max 850ms duration
    const timer = setTimeout(() => {
      sessionStorage.setItem('mt_intro_seen', 'true');
      onComplete();
    }, 750);

    return () => clearTimeout(timer);
  }, [onComplete, prefersReduced]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35, ease: MOTION_TOKENS.ease.cinematic }}
      className="fixed inset-0 z-[100] bg-[#090909] flex flex-col items-center justify-center pointer-events-none select-none"
      aria-hidden="true"
    >
      <div className="relative flex flex-col items-center space-y-4 px-6 text-center">
        {/* Brand Mark with Scale & Opacity */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.35, ease: MOTION_TOKENS.ease.cinematic }}
          className="flex items-baseline gap-1 text-5xl sm:text-6xl font-bebas tracking-widest text-white"
        >
          <span>MT</span>
          <span className="text-[#E50914] text-6xl sm:text-7xl leading-none">.</span>
        </motion.div>

        {/* Thin Gold Line Reveal */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.4, delay: 0.15, ease: MOTION_TOKENS.ease.cinematic }}
          className="w-24 h-[1.5px] bg-[#FFD700] origin-center shadow-[0_0_12px_rgba(255,215,0,0.6)]"
        />

        {/* Brand Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.25, ease: MOTION_TOKENS.ease.cinematic }}
          className="text-[10px] sm:text-xs font-montserrat tracking-[0.3em] uppercase text-[#AAAAAA] font-semibold"
        >
          Stories Beyond Imagination
        </motion.p>
      </div>
    </motion.div>
  );
};

// =========================================================================
// COMPONENT: FadeUp / Reveal (Scroll-Triggered Viewport Entrance)
// =========================================================================
interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  distance?: number;
  className?: string;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
}

export const Reveal: React.FC<RevealProps> = ({
  children,
  delay = 0,
  duration = MOTION_TOKENS.duration.smooth,
  distance = MOTION_TOKENS.distance.medium,
  className = '',
  direction = 'up',
}) => {
  const prefersReduced = usePrefersReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  const offset = {
    up: { y: distance, x: 0 },
    down: { y: -distance, x: 0 },
    left: { x: distance, y: 0 },
    right: { x: -distance, y: 0 },
    none: { x: 0, y: 0 },
  }[direction];

  return (
    <motion.div
      initial={{ opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '-20px' }}
      transition={{
        duration,
        delay,
        ease: MOTION_TOKENS.ease.cinematic,
      }}
      className={`will-change-transform transform-gpu ${className}`}
    >
      {children}
    </motion.div>
  );
};

// =========================================================================
// COMPONENT: AnimatedCounter (Animates numbers once when in viewport)
// =========================================================================
interface AnimatedCounterProps {
  value: number;
  suffix?: string;
  duration?: number;
}

export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  value,
  suffix = '+',
  duration = 1.2,
}) => {
  const [displayValue, setDisplayValue] = useState(0);
  const prefersReduced = usePrefersReducedMotion();
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (prefersReduced) {
      setDisplayValue(value);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);

          if (value === 0) {
            setDisplayValue(0);
            return;
          }

          let startTimestamp: number | null = null;
          const step = (timestamp: number) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / (duration * 1000), 1);
            // Ease out cubic
            const easeOutProgress = 1 - Math.pow(1 - progress, 3);
            setDisplayValue(Math.floor(easeOutProgress * value));

            if (progress < 1) {
              window.requestAnimationFrame(step);
            } else {
              setDisplayValue(value);
            }
          };
          window.requestAnimationFrame(step);
        }
      },
      { threshold: 0.2 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [value, duration, prefersReduced, hasAnimated]);

  return (
    <span ref={ref} className="tabular-nums">
      {displayValue}
      {suffix}
    </span>
  );
};
