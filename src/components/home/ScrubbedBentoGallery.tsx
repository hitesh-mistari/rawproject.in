import React, { useRef, useLayoutEffect, useEffect, useState, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface HeroSlide {
  id: string;
  src: string;
  mobileSrc: string;
  alt: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'hero-1',
    src: '/images/home/carousel/mainhero.webp',
    mobileSrc: '/images/home/carousel/mainhero-mobile.webp',
    alt: 'Handcrafted teak cane armchair and sculptural basalt side table in sunlit atelier',
  },
  {
    id: 'hero-2',
    src: '/images/home/carousel/bento-slide-2.webp',
    mobileSrc: '/images/home/carousel/bento-slide-2-mobile.webp',
    alt: 'Open-plan living and dining space featuring the Moh Swing and bespoke timber seating',
  },
  {
    id: 'hero-3',
    src: '/images/home/carousel/bento-slide-3.webp',
    mobileSrc: '/images/home/carousel/bento-slide-3-mobile.webp',
    alt: 'Handcrafted solid wood canopy bed, cane bedside console, and upholstered bench',
  },
];

const GRID_ITEMS = [
  // 0, 1 (Mobile Row 1)
  { src: '/images/experience/optimized/exp1.webp', className: 'item-0' },
  { src: '/images/experience/optimized/exp3.webp', className: 'item-1' },
  // 2, 3 (Mobile Row 2)
  { src: '/images/home/instagram/post1.webp', className: 'item-2' },
  { src: '/images/home/hero/hero_slide2.webp', className: 'item-3' },
  // 4 (MEGA TARGET) (Mobile Row 3 - 100% width)
  { src: '/images/home/carousel/mainhero.webp', className: 'item-4 target-item', isTarget: true },
  // 5, 6 (Mobile Row 4)
  { src: '/images/home/instagram/post2.webp', className: 'item-5' },
  { src: '/images/experience/optimized/exp2.webp', className: 'item-6' },
  // 7, 8 (Mobile Row 5)
  { src: '/images/home/instagram/post1.webp', className: 'item-7' },
  { src: '/images/home/instagram/post2.webp', className: 'item-8' },
  // 9, 10 (Mobile Row 6)
  { src: '/images/experience/optimized/exp3.webp', className: 'item-9' },
  { src: '/images/experience/optimized/exp1.webp', className: 'item-10' },
];

const ScrubbedBentoGallery: React.FC = () => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);
  const cloneRef = useRef<HTMLDivElement>(null);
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

  // Initialize continuous carousel parking, scroll listeners, and GSAP-resize alignment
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

    // Keep active slide flush when GSAP scrub resizes cloneRef width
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

  // Auto-advance the 3-image middle slider unless paused or interacting
  useEffect(() => {
    if (!isAutoPlaying || isInteracting) return;
    const timer = window.setInterval(() => {
      stepSlide(1, false);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [isAutoPlaying, isInteracting, stepSlide]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      if (!wrapperRef.current || !galleryRef.current || !cloneRef.current) return;

      const targetElement = galleryRef.current.querySelector('.target-item') as HTMLElement;
      if (!targetElement) return;

      const setClonePosition = () => {
        requestAnimationFrame(() => {
          if (!wrapperRef.current || !targetElement || !cloneRef.current) return;
          const wrapperRect = wrapperRef.current.getBoundingClientRect();
          const targetRect = targetElement.getBoundingClientRect();

          gsap.set(cloneRef.current, {
            top: targetRect.top - wrapperRect.top,
            left: targetRect.left - wrapperRect.left,
            width: targetRect.width,
            height: targetRect.height,
          });
        });
      };

      const timer = setTimeout(() => {
        setClonePosition();

        gsap.set(targetElement, { opacity: 0 });
        gsap.set(cloneRef.current, { opacity: 1 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: 'top top',
            end: '+=150%',
            scrub: true,
            pin: true,
          },
        });

        tl.to(cloneRef.current, {
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          ease: 'none',
        }, 0);

        tl.to(galleryRef.current, {
          opacity: 0,
          scale: 0.9,
          duration: 0.5,
          ease: 'power2.inOut',
        }, 0);
      }, 150);

      window.addEventListener('resize', setClonePosition);
      return () => {
        clearTimeout(timer);
        window.removeEventListener('resize', setClonePosition);
      };
    }, wrapperRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* 
        Custom CSS Block to handle complex Desktop Grid vs Mobile Flex responsiveness
        and horizontal scroll-snap looping for the center hero slider.
      */}
      <style>{`
        .bento-grid {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          pointer-events: none; /* Let clicks pass through grid gaps */
        }
        
        .bento-item {
          position: relative;
          border-radius: 0.125rem;
          overflow: hidden;
          cursor: pointer;
          pointer-events: auto; /* Enable hover on actual images */
        }

        .bento-carousel-track {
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
        .bento-carousel-track::-webkit-scrollbar {
          display: none;
        }
        @media (prefers-reduced-motion: no-preference) {
          .bento-carousel-track {
            scroll-behavior: smooth;
          }
        }
        .bento-carousel-slide {
          flex: 0 0 100%;
          width: 100%;
          height: 100%;
          scroll-snap-align: center;
        }
        .bento-carousel-track > :first-child {
          order: clamp(0, var(--current) - (var(--children-count, sibling-count()) - 2), 1);
        }
        .bento-carousel-track > :last-child {
          order: calc(-1 * clamp(0, 1 - var(--current), 1));
        }

        /* Mobile Layout (Responsive Flex) */
        @media (max-width: 767px) {
          .bento-grid {
            display: flex;
            flex-wrap: wrap;
            align-content: flex-start;
            width: 100vw;
            height: 150vh; /* Taller than screen to ensure flush bleed */
            padding: 0.25rem;
            gap: 0.5rem;
          }
          .bento-item {
            width: calc(50% - 0.25rem); /* 2 items per row */
            height: calc(15% - 0.5rem);
          }
          .bento-item.target-item {
            width: 100%; /* Mega image spans full width */
            height: calc(25% - 0.5rem); /* Mega image is taller */
          }
        }

        /* Desktop Layout (Perfectly Flush 5x20 Grid) */
        @media (min-width: 768px) {
          .bento-grid {
            display: grid;
            grid-template-columns: repeat(5, 1fr);
            grid-template-rows: repeat(20, 1fr);
            width: 100vw;
            height: 100vh;
            padding: 1rem;
            gap: 1rem;
          }
          .bento-item {
            width: 100%;
            height: 100%;
          }
          /* Mapped to ensure zero aggressive cropping */
          .item-0 { grid-column: 1 / 2; grid-row: 1 / 11; }
          .item-1 { grid-column: 1 / 2; grid-row: 11 / 21; }
          .item-2 { grid-column: 2 / 3; grid-row: 1 / 5; }
          .item-3 { grid-column: 3 / 4; grid-row: 1 / 5; }
          .item-4 { grid-column: 2 / 5; grid-row: 5 / 17; } /* Target Mega */
          .item-5 { grid-column: 4 / 5; grid-row: 1 / 5; }
          .item-6 { grid-column: 2 / 3; grid-row: 17 / 21; }
          .item-7 { grid-column: 3 / 4; grid-row: 17 / 21; }
          .item-8 { grid-column: 4 / 5; grid-row: 17 / 21; }
          .item-9 { grid-column: 5 / 6; grid-row: 1 / 11; }
          .item-10 { grid-column: 5 / 6; grid-row: 11 / 21; }
        }
      `}</style>

      <div ref={wrapperRef} className="gallery-wrap relative w-full h-[100vh] flex items-center justify-center overflow-hidden bg-[#faf9f5]">
        
        <div ref={galleryRef} className="bento-grid">
          {GRID_ITEMS.map((item, i) => (
            <div 
              key={i} 
              className={`bento-item group ${item.className} ${item.isTarget ? 'target-item' : ''}`}
            >
              {!item.isTarget && (
                <div className="absolute inset-0 bg-black/50 transition-opacity duration-500 ease-in-out group-hover:opacity-0 z-10 pointer-events-none" />
              )}
              <img 
                src={item.src} 
                alt={item.isTarget ? '' : 'Atelier Gallery'}
                aria-hidden={item.isTarget || undefined}
                className={`w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${item.isTarget ? '' : 'grayscale'}`}
                decoding="async"
                {...(item.isTarget ? { 
                  loading: 'eager' as const,
                  srcSet: '/images/home/carousel/mainhero-mobile.webp 720w, /images/home/carousel/mainhero.webp 1400w',
                  sizes: '100vw'
                } : { 
                  loading: 'eager' as const
                })}
              />
            </div>
          ))}
        </div>

        <div 
          ref={cloneRef} 
          className="absolute z-20 overflow-hidden opacity-0 rounded-sm"
        >
          <section
            className="relative w-full h-full group/carousel"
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
            <div className="pointer-events-none absolute inset-0 z-30 flex items-center justify-between px-3 sm:px-5">
              <button
                type="button"
                onClick={() => stepSlide(-1, true)}
                aria-label="Previous slide"
                className="pointer-events-auto w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/45 hover:bg-black/70 text-white border border-white/25 backdrop-blur-sm flex items-center justify-center transition-all duration-200 active:scale-95 cursor-pointer touch-manipulation opacity-85 sm:opacity-0 sm:group-hover/carousel:opacity-100 sm:group-focus-within/carousel:opacity-100 focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <ChevronLeft className="w-5 h-5" strokeWidth={1.75} />
              </button>
              <button
                type="button"
                onClick={() => stepSlide(1, true)}
                aria-label="Next slide"
                className="pointer-events-auto w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/45 hover:bg-black/70 text-white border border-white/25 backdrop-blur-sm flex items-center justify-center transition-all duration-200 active:scale-95 cursor-pointer touch-manipulation opacity-85 sm:opacity-0 sm:group-hover/carousel:opacity-100 sm:group-focus-within/carousel:opacity-100 focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <ChevronRight className="w-5 h-5" strokeWidth={1.75} />
              </button>
            </div>

            {/* Pause / Play control for auto-advancing hero slideshow */}
            <button
              type="button"
              onClick={() => setIsAutoPlaying((prev) => !prev)}
              aria-label={isAutoPlaying ? 'Pause slideshow' : 'Play slideshow'}
              className="absolute top-3 right-3 z-30 w-8 h-8 rounded-full bg-black/45 hover:bg-black/70 text-white border border-white/25 backdrop-blur-sm flex items-center justify-center transition-all duration-200 active:scale-95 cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {isAutoPlaying ? (
                <Pause className="w-3.5 h-3.5" strokeWidth={2} />
              ) : (
                <Play className="w-3.5 h-3.5 ml-0.5" strokeWidth={2} />
              )}
            </button>

            {/* Horizontal Scroll-Snap Track */}
            <div
              ref={trackRef}
              tabIndex={0}
              role="group"
              aria-label="Slides"
              className="bento-carousel-track focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-white"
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
                  className="bento-carousel-slide"
                >
                  <img
                    src={slide.src}
                    srcSet={`${slide.mobileSrc} 720w, ${slide.src} 1400w`}
                    sizes="100vw"
                    alt={slide.alt}
                    decoding="async"
                    {...(idx === 0
                      ? { fetchPriority: 'high' as const, loading: 'eager' as const }
                      : { fetchPriority: 'low' as const, loading: 'lazy' as const })}
                    className="w-full h-full object-cover"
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
              className="absolute bottom-3 left-1/2 -translate-x-1/2 z-30 flex items-center gap-1 bg-black/35 backdrop-blur-sm px-2 py-0.5 rounded-full"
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
                        isActive ? 'w-6 bg-white ring-1 ring-black/25' : 'w-2 bg-white/55 hover:bg-white/85'
                      }`}
                    />
                  </button>
                );
              })}
            </nav>
          </section>
        </div>

      </div>
    </>
  );
};

export default ScrubbedBentoGallery;
