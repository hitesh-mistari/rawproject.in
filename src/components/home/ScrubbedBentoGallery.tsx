import React, { useRef, useEffect, useState, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';

interface HeroSlide {
  id: string;
  src: string;
  mobileSrc: string;
  alt: string;
  width: number;
  height: number;
  objectPositionClass?: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'hero-1',
    src: '/images/home/carousel/bento-slide-2.webp',
    mobileSrc: '/images/home/carousel/bento-slide-2-mobile.webp',
    alt: 'Open-plan living and dining space featuring the Moh Swing and bespoke timber seating',
    width: 1400,
    height: 933,
    objectPositionClass: 'object-center',
  },
  {
    id: 'hero-2',
    src: '/images/home/carousel/bento-slide-3.webp',
    mobileSrc: '/images/home/carousel/bento-slide-3-mobile.webp',
    alt: 'Handcrafted solid wood canopy bed, cane bedside console, and upholstered bench',
    width: 1400,
    height: 933,
    objectPositionClass: 'object-center',
  },
  {
    id: 'hero-3',
    src: '/images/home/carousel/new-bar-counter.webp',
    mobileSrc: '/images/home/carousel/new-bar-counter-mobile.webp',
    alt: 'Sculptural raw stone and green marble bar counter with integrated glassware storage',
    width: 1400,
    height: 781,
    objectPositionClass: 'object-center',
  },
  {
    id: 'hero-4',
    src: '/images/home/carousel/new-cane-daybed.webp',
    mobileSrc: '/images/home/carousel/new-cane-daybed-mobile.webp',
    alt: 'Sage-green upholstered daybed with woven cane backrest and solid timber frame',
    width: 1400,
    height: 933,
    objectPositionClass: 'object-center',
  },
  {
    id: 'hero-5',
    src: '/images/home/carousel/new-balcony-lounge.webp',
    mobileSrc: '/images/home/carousel/new-balcony-lounge-mobile.webp',
    alt: 'Olive cane-back lounge chairs arranged by a sunlit terrace',
    width: 1400,
    height: 1039,
    objectPositionClass: 'object-center',
  },
  {
    id: 'hero-6',
    src: '/images/home/carousel/new-loft-dining.webp',
    mobileSrc: '/images/home/carousel/new-loft-dining-mobile.webp',
    alt: 'Sunlit loft dining room with curved timber chairs and tufted bench',
    width: 1400,
    height: 788,
    objectPositionClass: 'object-center',
  },
  {
    id: 'hero-7',
    src: '/images/home/carousel/new-carved-table.webp',
    mobileSrc: '/images/home/carousel/new-carved-table-mobile.webp',
    alt: 'Hand-carved timber inlay detail on charred dark wood table',
    width: 1400,
    height: 788,
    objectPositionClass: 'object-center',
  },
];

/**
 * Full-width first-fold hero slider with native CSS scroll-snap, continuous
 * order-based looping, accessible controls, and responsive LCP prioritization.
 */
const ScrubbedBentoGallery: React.FC = () => {
  const trackRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [activeSlide, setActiveSlide] = useState(0);
  const activeSlideRef = useRef(0);
  const [statusMessage, setStatusMessage] = useState('');
  const [isAutoPlaying, setIsAutoPlaying] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? false
      : true
  );
  const [isInteracting, setIsInteracting] = useState(false);

  const pendingTargetRef = useRef<number | null>(null);
  const queuedStepRef = useRef<number>(0);
  const ignoreSettleScrollLeftRef = useRef<number | null>(null);
  const lastSettledRef = useRef(0);
  const userInitiatedRef = useRef(false);
  const settleTimerRef = useRef<number | null>(null);
  const rafScrollRef = useRef<number | null>(null);

  useEffect(() => {
    activeSlideRef.current = activeSlide;
  }, [activeSlide]);

  const getVisualOrder = useCallback((): number[] => {
    return HERO_SLIDES.map((_, idx) => ({
      idx,
      left: slideRefs.current[idx]?.offsetLeft ?? 0,
    }))
      .sort((a, b) => a.left - b.left)
      .map((item) => item.idx);
  }, []);

  const getNearestSlideIndex = useCallback((): number => {
    const track = trackRef.current;
    if (!track) return 0;
    let bestIdx = 0;
    let bestDist = Number.POSITIVE_INFINITY;
    for (let i = 0; i < HERO_SLIDES.length; i++) {
      const slide = slideRefs.current[i];
      if (!slide) continue;
      const dist = Math.abs(slide.offsetLeft - track.scrollLeft);
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = i;
      }
    }
    return bestIdx;
  }, []);

  const applyParkingAndCompensate = useCallback((nextCurrent: number | null, lockOverflow: boolean) => {
    const track = trackRef.current;
    if (!track) return;
    const anchorIdx = getNearestSlideIndex();
    const anchorEl = slideRefs.current[anchorIdx];
    if (!anchorEl) return;

    const beforeLeft = anchorEl.offsetLeft;
    track.style.scrollSnapType = 'none';
    track.style.scrollBehavior = 'auto';
    if (lockOverflow) {
      track.style.overflowX = 'hidden';
    }

    if (nextCurrent === null) {
      track.style.removeProperty('--current');
    } else {
      track.style.setProperty('--current', String(nextCurrent));
    }

    const afterLeft = anchorEl.offsetLeft;
    track.scrollLeft += afterLeft - beforeLeft;
    track.style.scrollSnapType = '';
    track.style.scrollBehavior = '';

    if (lockOverflow) {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          if (trackRef.current) {
            trackRef.current.style.overflowX = '';
          }
        });
      });
    }
  }, [getNearestSlideIndex]);

  const stepSlideRef = useRef<(direction: -1 | 1, isUser: boolean) => void>(() => {});

  const handleScrollSettled = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    if (
      ignoreSettleScrollLeftRef.current !== null &&
      pendingTargetRef.current !== null
    ) {
      const targetEl = slideRefs.current[pendingTargetRef.current];
      const stillAtOrigin = Math.abs(track.scrollLeft - ignoreSettleScrollLeftRef.current) < 2;
      const targetNotReached = targetEl && Math.abs(targetEl.offsetLeft - track.scrollLeft) > 2;
      if (stillAtOrigin && targetNotReached) {
        return;
      }
    }

    pendingTargetRef.current = null;
    ignoreSettleScrollLeftRef.current = null;

    const settledIdx = getNearestSlideIndex();
    if (settledIdx !== activeSlideRef.current) {
      setActiveSlide(settledIdx);
    }

    const currentProp = track.style.getPropertyValue('--current');
    if (currentProp === '' || Number(currentProp) !== settledIdx) {
      applyParkingAndCompensate(settledIdx, queuedStepRef.current === 0);
    }

    if (settledIdx !== lastSettledRef.current) {
      lastSettledRef.current = settledIdx;
      if (userInitiatedRef.current) {
        setStatusMessage(`Slide ${settledIdx + 1} of ${HERO_SLIDES.length}`);
        userInitiatedRef.current = false;
      }
    }

    if (queuedStepRef.current !== 0) {
      const dir = queuedStepRef.current > 0 ? 1 : -1;
      queuedStepRef.current -= dir;
      stepSlideRef.current(dir, true);
    }
  }, [applyParkingAndCompensate, getNearestSlideIndex]);

  const stepSlide = useCallback((direction: -1 | 1, isUser: boolean) => {
    const track = trackRef.current;
    if (!track) return;

    if (pendingTargetRef.current !== null) {
      queuedStepRef.current += direction;
      return;
    }

    userInitiatedRef.current = isUser;
    const baseIdx = getNearestSlideIndex();
    const visualOrder = getVisualOrder();
    const pos = visualOrder.indexOf(baseIdx);
    const nextPos = (pos + direction + visualOrder.length) % visualOrder.length;
    const targetIdx = visualOrder[nextPos];
    const targetEl = slideRefs.current[targetIdx];
    if (!targetEl) return;

    pendingTargetRef.current = targetIdx;
    ignoreSettleScrollLeftRef.current = track.scrollLeft;
    setActiveSlide(targetIdx);

    const delta = targetEl.offsetLeft - track.scrollLeft;
    if (Math.abs(delta) < 2) {
      handleScrollSettled();
    } else {
      track.scrollBy({ left: delta });
    }
  }, [getNearestSlideIndex, getVisualOrder, handleScrollSettled]);

  useEffect(() => {
    stepSlideRef.current = stepSlide;
  }, [stepSlide]);

  const goToSlide = useCallback((targetIdx: number) => {
    const track = trackRef.current;
    if (!track) return;
    if (targetIdx === activeSlideRef.current && pendingTargetRef.current === null) return;

    queuedStepRef.current = 0;
    userInitiatedRef.current = true;
    applyParkingAndCompensate(null, false);
    const targetEl = slideRefs.current[targetIdx];
    if (!targetEl) return;

    pendingTargetRef.current = targetIdx;
    ignoreSettleScrollLeftRef.current = track.scrollLeft;
    setActiveSlide(targetIdx);

    const delta = targetEl.offsetLeft - track.scrollLeft;
    if (Math.abs(delta) < 2) {
      handleScrollSettled();
    } else {
      track.scrollBy({ left: delta });
    }
  }, [applyParkingAndCompensate, handleScrollSettled]);

  // Initialize continuous carousel parking, scroll listeners, and viewport resize alignment
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    if (typeof CSS !== 'undefined' && !CSS.supports('order: sibling-count()')) {
      track.style.setProperty('--children-count', String(track.children.length));
    }

    // Initial silent park on slide 0
    track.style.scrollSnapType = 'none';
    track.style.scrollBehavior = 'auto';
    track.style.setProperty('--current', '0');
    const firstSlide = slideRefs.current[0];
    if (firstSlide) {
      track.scrollLeft = firstSlide.offsetLeft;
    }
    track.style.scrollSnapType = '';
    track.style.scrollBehavior = '';

    const supportsScrollEnd = 'onscrollend' in window;

    const onScroll = () => {
      if (pendingTargetRef.current === null && rafScrollRef.current === null) {
        rafScrollRef.current = requestAnimationFrame(() => {
          rafScrollRef.current = null;
          if (pendingTargetRef.current !== null) return;
          const nearest = getNearestSlideIndex();
          if (nearest !== activeSlideRef.current) {
            userInitiatedRef.current = true;
            setActiveSlide(nearest);
          }
        });
      }

      if (!supportsScrollEnd) {
        if (settleTimerRef.current !== null) {
          window.clearTimeout(settleTimerRef.current);
        }
        settleTimerRef.current = window.setTimeout(() => {
          handleScrollSettled();
        }, 120);
      }
    };

    const onScrollEnd = () => {
      handleScrollSettled();
    };

    track.addEventListener('scroll', onScroll, { passive: true });
    if (supportsScrollEnd) {
      track.addEventListener('scrollend', onScrollEnd);
    }

    // Keep active slide flush when viewport width changes
    const ro = new ResizeObserver(() => {
      if (pendingTargetRef.current !== null) return;
      const currentEl = slideRefs.current[activeSlideRef.current];
      if (!currentEl || !trackRef.current) return;
      trackRef.current.style.scrollSnapType = 'none';
      trackRef.current.style.scrollBehavior = 'auto';
      trackRef.current.scrollLeft = currentEl.offsetLeft;
      trackRef.current.style.scrollSnapType = '';
      trackRef.current.style.scrollBehavior = '';
    });
    ro.observe(track);

    return () => {
      track.removeEventListener('scroll', onScroll);
      if (supportsScrollEnd) {
        track.removeEventListener('scrollend', onScrollEnd);
      }
      if (settleTimerRef.current !== null) {
        window.clearTimeout(settleTimerRef.current);
      }
      if (rafScrollRef.current !== null) {
        cancelAnimationFrame(rafScrollRef.current);
      }
      ro.disconnect();
    };
  }, [getNearestSlideIndex, handleScrollSettled]);

  // Auto-advance hero slideshow unless paused or interacting
  useEffect(() => {
    if (!isAutoPlaying || isInteracting) return;
    const timer = window.setInterval(() => {
      stepSlide(1, false);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [isAutoPlaying, isInteracting, stepSlide]);

  return (
    <>
      <style>{`
        .hero-carousel-track {
          display: flex;
          width: 100%;
          height: 100%;
          overflow-x: auto;
          scroll-snap-type: x mandatory;
          overscroll-behavior-x: contain;
          touch-action: manipulation;
          scrollbar-width: none;
          -ms-overflow-style: none;
        }
        .hero-carousel-track::-webkit-scrollbar {
          display: none;
        }
        @media (prefers-reduced-motion: no-preference) {
          .hero-carousel-track {
            scroll-behavior: smooth;
          }
        }
        .hero-carousel-slide {
          flex: 0 0 100%;
          width: 100%;
          height: 100%;
          scroll-snap-align: center;
        }
        .hero-carousel-track > :first-child {
          order: clamp(0, var(--current) - (var(--children-count, sibling-count()) - 2), 1);
        }
        .hero-carousel-track > :last-child {
          order: calc(-1 * clamp(0, 1 - var(--current), 1));
        }
      `}</style>

      <section
        className="relative w-full h-[clamp(280px,48dvh,400px)] sm:h-[clamp(360px,56dvh,500px)] md:h-[clamp(420px,62dvh,640px)] lg:h-[calc(100dvh-82px)] lg:min-h-[500px] overflow-hidden bg-[#eae5da] group/carousel"
        aria-roledescription="carousel"
        aria-label="Featured Atelier Showcase"
        onMouseEnter={() => setIsInteracting(true)}
        onMouseLeave={() => setIsInteracting(false)}
        onFocus={() => setIsInteracting(true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
            setIsInteracting(false);
          }
        }}
      >
        {/* Previous / Next Controls placed before the track in DOM order */}
        <div className="pointer-events-none absolute inset-0 z-30 flex items-center justify-between px-3 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => stepSlide(-1, true)}
            aria-label="Previous slide"
            className="pointer-events-auto w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-black/45 hover:bg-black/70 text-white border border-white/25 backdrop-blur-sm flex items-center justify-center transition-all duration-200 active:scale-95 cursor-pointer touch-manipulation opacity-85 hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <ChevronLeft className="w-5 h-5" strokeWidth={1.75} />
          </button>
          <button
            type="button"
            onClick={() => stepSlide(1, true)}
            aria-label="Next slide"
            className="pointer-events-auto w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-black/45 hover:bg-black/70 text-white border border-white/25 backdrop-blur-sm flex items-center justify-center transition-all duration-200 active:scale-95 cursor-pointer touch-manipulation opacity-85 hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <ChevronRight className="w-5 h-5" strokeWidth={1.75} />
          </button>
        </div>

        {/* Pause / Play control for auto-advancing hero slideshow */}
        <button
          type="button"
          onClick={() => setIsAutoPlaying((prev) => !prev)}
          aria-label={isAutoPlaying ? 'Pause slideshow' : 'Play slideshow'}
          className="absolute top-3 right-3 sm:top-5 sm:right-6 z-30 w-9 h-9 rounded-full bg-black/45 hover:bg-black/70 text-white border border-white/25 backdrop-blur-sm flex items-center justify-center transition-all duration-200 active:scale-95 cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          {isAutoPlaying ? (
            <Pause className="w-4 h-4" strokeWidth={2} />
          ) : (
            <Play className="w-4 h-4 ml-0.5" strokeWidth={2} />
          )}
        </button>

        {/* Horizontal Scroll-Snap Track */}
        <div
          ref={trackRef}
          tabIndex={0}
          role="group"
          aria-label="Slides"
          className="hero-carousel-track focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-white"
        >
          {HERO_SLIDES.map((slide, idx) => (
            <div
              key={slide.id}
              ref={(el) => {
                slideRefs.current[idx] = el;
              }}
              role="group"
              aria-roledescription="slide"
              aria-label={`${idx + 1} of ${HERO_SLIDES.length}`}
              className="hero-carousel-slide"
            >
              <img
                src={slide.src}
                srcSet={`${slide.mobileSrc} 720w, ${slide.src} 1400w`}
                sizes="100vw"
                alt={slide.alt}
                width={slide.width}
                height={slide.height}
                decoding="async"
                {...(idx === 0
                  ? ({ fetchpriority: 'high', loading: 'eager' } as React.ImgHTMLAttributes<HTMLImageElement>)
                  : ({ fetchpriority: 'low', loading: 'lazy' } as React.ImgHTMLAttributes<HTMLImageElement>))}
                className={`w-full h-full object-cover ${slide.objectPositionClass ?? 'object-center'}`}
              />
            </div>
          ))}
        </div>

        {/* Visually hidden polite status announcement after settled scroll */}
        <p className="sr-only" role="status" aria-live="polite">
          {statusMessage}
        </p>

        {/* Slide Marker Indicators */}
        <nav
          aria-label="Choose a slide"
          className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-30 flex items-center gap-1 bg-black/35 backdrop-blur-sm px-2.5 py-1 rounded-full"
        >
          {HERO_SLIDES.map((slide, idx) => {
            const isActive = activeSlide === idx;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => goToSlide(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                aria-current={isActive ? 'true' : undefined}
                className="min-w-[24px] min-h-[24px] flex items-center justify-center p-1 cursor-pointer touch-manipulation rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span
                  className={`block h-1.5 rounded-full transition-all duration-300 ${
                    isActive ? 'w-7 bg-white ring-1 ring-black/25' : 'w-2 bg-white/55 hover:bg-white/85'
                  }`}
                />
              </button>
            );
          })}
        </nav>
      </section>
    </>
  );
};

export default ScrubbedBentoGallery;
