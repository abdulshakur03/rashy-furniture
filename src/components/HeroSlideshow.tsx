import {
  useEffect,
  useRef,
  useState,
  useCallback,
  useMemo,
  type ReactNode,
  type TouchEvent,
} from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import {
  buildUnsplashSrcSet,
  buildUnsplashUrl,
  type HeroSlide,
} from '../data/heroSlides';

const SLIDE_INTERVAL_MS = 4000;
const SWIPE_THRESHOLD_PX = 40;

interface NetworkInfo {
  saveData?: boolean;
  effectiveType?: string;
}

function isSlowOrSaveData(): boolean {
  if (typeof navigator === 'undefined') return false;
  const conn = (navigator as Navigator & { connection?: NetworkInfo }).connection;
  if (!conn) return false;
  if (conn.saveData === true) return true;
  return conn.effectiveType === '2g' || conn.effectiveType === 'slow-2g';
}

export interface HeroSlideshowProps {
  slides: HeroSlide[];
  /** 'home' = 100vh desktop / 85vh mobile; 'page' = 60vh desktop / 50vh mobile */
  variant?: 'home' | 'page';
  badge?: ReactNode;
  headline: string;
  subtext: string;
  actions?: ReactNode;
}

export function HeroSlideshow({
  slides,
  variant = 'page',
  badge,
  headline,
  subtext,
  actions,
}: HeroSlideshowProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const touchStartX = useRef<number | null>(null);
  const touchResumeTimer = useRef<number | null>(null);

  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(() =>
    typeof window !== 'undefined' && typeof window.matchMedia === 'function'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );
  const [isLowBandwidth] = useState<boolean>(() => isSlowOrSaveData());

  const [activeIndex, setActiveIndex] = useState(0);
  const [bgLoadEnabled, setBgLoadEnabled] = useState(false);
  const [loadedMap, setLoadedMap] = useState<Record<number, boolean>>({});
  const [failedMap, setFailedMap] = useState<Record<number, boolean>>({});

  const [isHovered, setIsHovered] = useState(false);
  const [isTouching, setIsTouching] = useState(false);
  const [isTabHidden, setIsTabHidden] = useState<boolean>(() =>
    typeof document !== 'undefined' ? document.hidden : false
  );
  const [isInView, setIsInView] = useState(true);

  const staticOnly = prefersReducedMotion || isLowBandwidth;

  // Use only 4 slides on mobile (< 768px) and only 1 slide on Data Saver / 2g / reduced motion
  const activeSlides = useMemo(() => {
    if (staticOnly) return slides.slice(0, 1);
    return isMobile ? slides.slice(0, 4) : slides.slice(0, 5);
  }, [slides, isMobile, staticOnly]);

  // Keep activeIndex in bounds when viewport resizes between mobile (4) and desktop (5)
  useEffect(() => {
    setActiveIndex((prev) => (prev >= activeSlides.length ? 0 : prev));
  }, [activeSlides.length]);

  // Track viewport width for 4-slide mobile optimization
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(max-width: 767px)');
    setIsMobile(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Track prefers-reduced-motion
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Pause when browser tab is hidden
  useEffect(() => {
    if (typeof document === 'undefined') return;
    const onVisibility = () => setIsTabHidden(document.hidden);
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  // Pause when hero is scrolled out of view
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof window === 'undefined' || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setIsInView(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Background-load slides 2–N ONLY AFTER slide 1 has loaded and the page finishes loading
  const firstSlideReady = Boolean(loadedMap[0] || failedMap[0]);
  useEffect(() => {
    if (staticOnly || activeSlides.length <= 1 || !firstSlideReady || bgLoadEnabled) return;

    let cancelled = false;
    let idleId: number | undefined;
    let timeoutId: number | undefined;

    const trigger = () => {
      if (cancelled) return;
      const win = window as Window & {
        requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
        cancelIdleCallback?: (id: number) => void;
      };
      if (typeof win.requestIdleCallback === 'function') {
        idleId = win.requestIdleCallback(() => {
          if (!cancelled) setBgLoadEnabled(true);
        }, { timeout: 1500 });
      } else {
        timeoutId = window.setTimeout(() => {
          if (!cancelled) setBgLoadEnabled(true);
        }, 400);
      }
    };

    if (document.readyState === 'complete') {
      trigger();
    } else {
      window.addEventListener('load', trigger, { once: true });
      // Fallback in case load event already fired or slow third-party stalls it
      timeoutId = window.setTimeout(trigger, 2000);
    }

    return () => {
      cancelled = true;
      window.removeEventListener('load', trigger);
      const win = window as Window & { cancelIdleCallback?: (id: number) => void };
      if (idleId !== undefined && typeof win.cancelIdleCallback === 'function') {
        win.cancelIdleCallback(idleId);
      }
      if (timeoutId !== undefined) window.clearTimeout(timeoutId);
    };
  }, [staticOnly, activeSlides.length, firstSlideReady, bgLoadEnabled]);

  // Reset state cleanly if slide set changes across route reuse
  useEffect(() => {
    setActiveIndex(0);
    setLoadedMap({});
    setFailedMap({});
    setBgLoadEnabled(false);
  }, [slides]);

  const handleSlideLoad = useCallback((idx: number) => {
    setLoadedMap((prev) => (prev[idx] ? prev : { ...prev, [idx]: true }));
  }, []);

  const handleSlideError = useCallback((idx: number) => {
    setFailedMap((prev) => {
      if (prev[idx]) return prev;
      return { ...prev, [idx]: true };
    });
  }, []);

  const canShowSlide = useCallback(
    (idx: number) => Boolean(loadedMap[idx] || failedMap[idx]),
    [loadedMap, failedMap]
  );

  // Auto-advance every 4 seconds; if next slide isn't loaded yet, stay put and retry next tick
  const isPaused = isHovered || isTouching || isTabHidden || !isInView;
  useEffect(() => {
    if (staticOnly || isPaused || activeSlides.length <= 1 || !bgLoadEnabled) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => {
        const next = (prev + 1) % activeSlides.length;
        return loadedMap[next] || failedMap[next] ? next : prev;
      });
    }, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [staticOnly, isPaused, activeSlides.length, bgLoadEnabled, loadedMap, failedMap]);

  const goPrev = useCallback(() => {
    if (activeSlides.length <= 1) return;
    setBgLoadEnabled(true);
    setActiveIndex((prev) => {
      const candidate = (prev - 1 + activeSlides.length) % activeSlides.length;
      if (canShowSlide(candidate)) return candidate;
      return prev;
    });
  }, [activeSlides.length, canShowSlide]);

  const goNext = useCallback(() => {
    if (activeSlides.length <= 1) return;
    setBgLoadEnabled(true);
    setActiveIndex((prev) => {
      const candidate = (prev + 1) % activeSlides.length;
      if (canShowSlide(candidate)) return candidate;
      return prev;
    });
  }, [activeSlides.length, canShowSlide]);

  const goToSlide = useCallback(
    (idx: number) => {
      setBgLoadEnabled(true);
      if (canShowSlide(idx)) {
        setActiveIndex(idx);
      }
    },
    [canShowSlide]
  );

  // Touch swipe handlers (pause while touching/swiping, resume after)
  const handleTouchStart = (e: TouchEvent<HTMLElement>) => {
    if (staticOnly || activeSlides.length <= 1) return;
    if (touchResumeTimer.current !== null) {
      window.clearTimeout(touchResumeTimer.current);
      touchResumeTimer.current = null;
    }
    setIsTouching(true);
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: TouchEvent<HTMLElement>) => {
    if (staticOnly || activeSlides.length <= 1) return;
    const startX = touchStartX.current;
    const endX = e.changedTouches[0]?.clientX ?? null;
    touchStartX.current = null;

    if (startX !== null && endX !== null) {
      const delta = endX - startX;
      if (Math.abs(delta) >= SWIPE_THRESHOLD_PX) {
        if (delta < 0) goNext();
        else goPrev();
      }
    }

    touchResumeTimer.current = window.setTimeout(() => {
      setIsTouching(false);
    }, 600);
  };

  const handleTouchCancel = () => {
    touchStartX.current = null;
    setIsTouching(false);
  };

  useEffect(() => {
    return () => {
      if (touchResumeTimer.current !== null) {
        window.clearTimeout(touchResumeTimer.current);
      }
    };
  }, []);

  const heightClasses =
    variant === 'home'
      ? 'h-[85vh] min-h-[540px] lg:h-screen lg:min-h-[680px]'
      : 'h-[50vh] min-h-[380px] md:h-[60vh] md:min-h-[460px]';

  const showControls = !staticOnly && activeSlides.length > 1;

  return (
    <section
      ref={sectionRef}
      className={`relative w-full ${heightClasses} overflow-hidden bg-[#1F2D2A] flex items-center`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={handleTouchCancel}
      aria-roledescription="carousel"
      aria-label={headline}
    >
      {/* Background slides — solid #1F2D2A sits behind while slide 1 arrives */}
      {activeSlides.map((slide, idx) => {
        const shouldMountImage = idx === 0 || bgLoadEnabled;
        if (!shouldMountImage) return null;

        const isActive = idx === activeIndex;
        const useFallback = Boolean(failedMap[idx]);
        const src = useFallback ? slide.fallbackSrc : buildUnsplashUrl(slide.photoId, 1200);
        const srcSet = useFallback ? undefined : buildUnsplashSrcSet(slide.photoId);

        return (
          <img
            key={`${slide.photoId}-${idx}`}
            src={src}
            srcSet={srcSet}
            sizes={srcSet ? '100vw' : undefined}
            alt={slide.alt}
            loading={idx === 0 ? 'eager' : 'lazy'}
            decoding={idx === 0 ? 'sync' : 'async'}
            fetchPriority={idx === 0 ? 'high' : 'low'}
            aria-hidden={!isActive}
            ref={(node) => {
              if (node && node.complete && node.naturalWidth > 0 && !loadedMap[idx]) {
                handleSlideLoad(idx);
              }
            }}
            onLoad={() => handleSlideLoad(idx)}
            onError={() => handleSlideError(idx)}
            className={`absolute inset-0 z-0 w-full h-full object-cover object-center transition-opacity duration-1000 ease-in-out will-change-[opacity] ${
              isActive ? 'opacity-100' : 'opacity-0'
            }`}
          />
        );
      })}

      {/* Dark charcoal-green overlay: stronger uniform tint on mobile, left-to-right gradient on desktop */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] bg-[rgba(31,45,42,0.85)] md:bg-[linear-gradient(to_right,rgba(31,45,42,0.80)_0%,rgba(31,45,42,0.60)_45%,rgba(31,45,42,0.35)_100%)]"
      />
      {/* Bottom fade */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-32 md:h-36 z-[1] bg-gradient-to-t from-[rgba(31,45,42,0.85)] to-transparent"
      />

      {/* Left-aligned, vertically centred static content */}
      <div
        className={`relative z-10 w-full max-w-[1360px] mx-auto ${
          showControls ? 'px-12 sm:px-14 md:px-16 lg:px-20' : 'px-6 sm:px-8 lg:px-10'
        } ${variant === 'home' ? 'py-16 lg:py-24' : 'py-10 md:py-16'}`}
      >
        <div
          className={`max-w-2xl lg:max-w-3xl text-left ${
            variant === 'home' ? 'space-y-5 sm:space-y-6' : 'space-y-3.5 sm:space-y-5'
          }`}
        >
          {badge}

          <h1
            className={`font-serif font-bold text-[#F7F5F0] leading-[1.08] tracking-tight ${
              variant === 'home'
                ? 'text-3xl sm:text-5xl lg:text-[62px]'
                : 'text-3xl sm:text-4xl lg:text-[54px]'
            }`}
          >
            {headline}
          </h1>

          <p
            className={`text-[#F7F5F0]/90 max-w-2xl leading-relaxed font-normal ${
              variant === 'home'
                ? 'text-base sm:text-xl lg:text-[22px]'
                : 'text-sm sm:text-lg lg:text-xl'
            }`}
          >
            {subtext}
          </p>

          {actions && (
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 pt-2">
              {actions}
            </div>
          )}
        </div>
      </div>

      {/* Left / Right Arrows — visible on ALL screen sizes (36px visual on mobile with 44px touch target) */}
      {showControls && (
        <>
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous slide"
            className="absolute left-0.5 md:left-4 lg:left-6 top-1/2 -translate-y-1/2 z-20 min-w-[44px] min-h-[44px] flex items-center justify-center text-white focus-visible:outline-2 focus-visible:outline-[#3DDC57] rounded-full"
          >
            <span className="w-9 h-9 md:w-11 md:h-11 rounded-full bg-[rgba(10,24,22,0.40)] md:bg-[rgba(10,24,22,0.45)] hover:bg-[rgba(10,24,22,0.75)] border border-white/20 flex items-center justify-center backdrop-blur-xs transition-colors">
              <ChevronLeft className="w-4 h-4 md:w-5 md:h-5" />
            </span>
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next slide"
            className="absolute right-0.5 md:right-4 lg:right-6 top-1/2 -translate-y-1/2 z-20 min-w-[44px] min-h-[44px] flex items-center justify-center text-white focus-visible:outline-2 focus-visible:outline-[#3DDC57] rounded-full"
          >
            <span className="w-9 h-9 md:w-11 md:h-11 rounded-full bg-[rgba(10,24,22,0.40)] md:bg-[rgba(10,24,22,0.45)] hover:bg-[rgba(10,24,22,0.75)] border border-white/20 flex items-center justify-center backdrop-blur-xs transition-colors">
              <ChevronRight className="w-4 h-4 md:w-5 md:h-5" />
            </span>
          </button>
        </>
      )}

      {/* Bottom Slide Indicator Dots — 44px touch targets on mobile */}
      {showControls && (
        <div
          className="absolute bottom-2 md:bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center"
          role="tablist"
          aria-label="Choose background slide"
        >
          {activeSlides.map((slide, idx) => {
            const isActive = idx === activeIndex;
            const ready = canShowSlide(idx);
            return (
              <button
                key={`${slide.photoId}-dot-${idx}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Go to slide ${idx + 1} of ${activeSlides.length}`}
                onClick={() => goToSlide(idx)}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-[#3DDC57]"
              >
                <span
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    isActive
                      ? 'w-7 bg-[#3DDC57]'
                      : ready
                        ? 'w-2.5 bg-white/50 hover:bg-white/85'
                        : 'w-2.5 bg-white/25'
                  }`}
                />
              </button>
            );
          })}
        </div>
      )}
    </section>
  );
}
