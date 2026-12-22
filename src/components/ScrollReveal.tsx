import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';

export type RevealVariant = 'fade-up' | 'pop-up' | 'zoom';

interface ScrollRevealProps {
  children: ReactNode;
  variant?: RevealVariant;
  /** Stagger step index; each step adds 100ms delay (capped at 500ms) */
  delayIndex?: number;
  threshold?: number;
  className?: string;
}

const DELAY_CLASSES = [
  'reveal-delay-0',
  'reveal-delay-100',
  'reveal-delay-200',
  'reveal-delay-300',
  'reveal-delay-400',
  'reveal-delay-500',
] as const;

const HIDDEN_CLASS_BY_VARIANT: Record<RevealVariant, string> = {
  'fade-up': 'scroll-reveal-fade-up',
  'pop-up': 'scroll-reveal-pop-up',
  zoom: 'scroll-reveal-zoom',
};

/**
 * Progressive-enhancement scroll reveal component.
 * Re-initializes on route change (pathname) so every page visit animates each
 * section ONCE while remaining fully visible without JavaScript or when
 * prefers-reduced-motion is enabled.
 */
export function ScrollReveal({
  children,
  variant = 'pop-up',
  delayIndex = 0,
  threshold = 0.15,
  className = '',
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { pathname } = useLocation();
  const [phase, setPhase] = useState<'static' | 'hidden' | 'visible'>('static');

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || typeof window === 'undefined') return;

    const prefersReduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || !('IntersectionObserver' in window)) {
      setPhase('visible');
      return;
    }

    const rect = el.getBoundingClientRect();
    const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
    if (rect.top < viewportHeight * 0.96 && rect.bottom > 0) {
      setPhase('visible');
      return;
    }

    setPhase('hidden');

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry && entry.isIntersecting) {
          setPhase('visible');
          observer.unobserve(el);
          observer.disconnect();
        }
      },
      {
        threshold,
        rootMargin: '0px 0px -28px 0px',
      }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
    };
  }, [threshold, pathname]);

  const clampedDelay = Math.max(0, Math.min(delayIndex, DELAY_CLASSES.length - 1));
  const stateClass =
    phase === 'hidden'
      ? `scroll-reveal ${HIDDEN_CLASS_BY_VARIANT[variant]} ${DELAY_CLASSES[clampedDelay]}`
      : phase === 'visible'
        ? `scroll-reveal scroll-reveal-visible ${DELAY_CLASSES[clampedDelay]}`
        : '';

  return (
    <div ref={ref} className={`${stateClass} ${className}`.trim()}>
      {children}
    </div>
  );
}
