import React, { useRef, useLayoutEffect, useState, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface HeroSlide {
  src: string;
  srcSet?: string;
  alt: string;
}

interface BentoItem {
  src: string;
  srcSet?: string;
  sizes?: string;
  alt: string;
  className: string;
  isTarget?: boolean;
  mobileHidden?: boolean;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    src: '/images/home/carousel/mainhero.webp',
    srcSet: '/images/home/carousel/mainhero-mobile.webp 720w, /images/home/carousel/mainhero.webp 1400w',
    alt: 'The Raw Project — Cane Lounge Chair & Stone Side Table',
  },
  {
    src: '/images/home/hero/hero_slide1.webp',
    alt: 'The Raw Project — Handcrafted Cane Headboard Bed',
  },
  {
    src: '/images/home/instagram/post4.webp',
    alt: 'The Raw Project — Curved Cane Sofa Collection',
  },
];

const GRID_ITEMS: BentoItem[] = [
  // Left Column (Portrait 0.67–0.71) — Also shown in Mobile Row 1
  {
    src: '/images/experience/exp1.webp',
    srcSet: '/images/experience/optimized/exp1.webp 427w, /images/experience/exp1.webp 934w',
    sizes: '(max-width: 767px) 50vw, 20vw',
    alt: 'Cane Dining Chairs & Arched Cabinetry',
    className: 'item-0',
  },
  {
    src: '/images/experience/exp2.webp',
    srcSet: '/images/experience/optimized/exp2.webp 457w, /images/experience/exp2.webp 1000w',
    sizes: '(max-width: 767px) 50vw, 20vw',
    alt: 'Cane Sideboard & Pendant Lighting',
    className: 'item-1',
  },
  // Top Center Strip (Landscape ~1.48–1.78) — Desktop only
  {
    src: '/instagram/image_85.webp',
    alt: 'Solid Wood Bench & Stone Brass Table',
    className: 'item-2',
    mobileHidden: true,
  },
  {
    src: '/instagram/image_184.webp',
    alt: 'Minimalist Cane Headboard Bed',
    className: 'item-3',
    mobileHidden: true,
  },
  // Center Mega Target (Auto-sliding Hero Banner) — Shown on Desktop & Mobile Row 2
  {
    src: HERO_SLIDES[0].src,
    srcSet: HERO_SLIDES[0].srcSet,
    sizes: '(max-width: 767px) 100vw, 60vw',
    alt: HERO_SLIDES[0].alt,
    className: 'item-4 target-item',
    isTarget: true,
  },
  // Top Right of Center Strip (Landscape ~1.77) — Desktop only
  {
    src: '/instagram/image_57.webp',
    alt: 'Carved Stone & Green Marble Table',
    className: 'item-5',
    mobileHidden: true,
  },
  // Bottom Center Strip (Landscape ~1.38–1.78) — Desktop only
  {
    src: '/images/products/WoudArcCoffeeTable42cmLifestyle3-1-scaled.webp',
    alt: 'Walnut Sculptural Coffee Tables',
    className: 'item-6',
    mobileHidden: true,
  },
  {
    src: '/instagram/image_88.webp',
    alt: 'Boucle Sofa & Armchair Setting',
    className: 'item-7',
    mobileHidden: true,
  },
  {
    src: '/instagram/image_87.webp',
    alt: 'Live Edge Solid Timber Dining Table',
    className: 'item-8',
    mobileHidden: true,
  },
  // Right Column (Portrait 0.67) — Also shown in Mobile Row 3
  {
    src: '/images/experience/exp4.webp',
    srcSet: '/images/experience/optimized/exp4.webp 427w, /images/experience/exp4.webp 934w',
    sizes: '(max-width: 767px) 50vw, 20vw',
    alt: 'Cane Living Sofa & Oval Coffee Table',
    className: 'item-9',
  },
  {
    src: '/images/experience/exp5.webp',
    srcSet: '/images/experience/optimized/exp5.webp 427w, /images/experience/exp5.webp 934w',
    sizes: '(max-width: 767px) 50vw, 20vw',
    alt: 'Sculptural Cane Armchair & Side Table',
    className: 'item-10',
  },
];

const ScrubbedBentoGallery: React.FC = () => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);
  const cloneRef = useRef<HTMLDivElement>(null);
  const touchStartXRef = useRef<number | null>(null);

  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto-slide center banner every 3 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 3000);
    return () => clearTimeout(timer);
  }, [currentSlide]);

  const handlePrevSlide = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNextSlide = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null) return;
    const diff = touchStartXRef.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 35) {
      if (diff > 0) {
        setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
      } else {
        setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
      }
    }
    touchStartXRef.current = null;
  };

  useLayoutEffect(() => {
    let tl: gsap.core.Timeline | null = null;

    const ctx = gsap.context(() => {
      if (!wrapperRef.current || !galleryRef.current || !cloneRef.current) return;

      const targetElement = galleryRef.current.querySelector('.target-item') as HTMLElement;
      if (!targetElement) return;

      const measureTarget = () => {
        if (!wrapperRef.current || !targetElement) {
          return { top: 0, left: 0, width: 0, height: 0 };
        }
        const wrapperRect = wrapperRef.current.getBoundingClientRect();
        const targetRect = targetElement.getBoundingClientRect();
        return {
          top: targetRect.top - wrapperRect.top,
          left: targetRect.left - wrapperRect.left,
          width: targetRect.width,
          height: targetRect.height,
        };
      };

      const syncCloneToTarget = () => {
        if (!cloneRef.current) return;
        const bounds = measureTarget();
        gsap.set(cloneRef.current, bounds);
      };

      const timer = setTimeout(() => {
        syncCloneToTarget();

        gsap.set(targetElement, { opacity: 0 });
        gsap.set(cloneRef.current, { opacity: 1 });

        tl = gsap.timeline({
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: 'top top',
            end: '+=150%',
            scrub: true,
            pin: true,
            invalidateOnRefresh: true,
          },
        });

        tl.fromTo(
          cloneRef.current,
          {
            top: () => measureTarget().top,
            left: () => measureTarget().left,
            width: () => measureTarget().width,
            height: () => measureTarget().height,
          },
          {
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            ease: 'none',
          },
          0
        );

        tl.to(
          galleryRef.current,
          {
            opacity: 0,
            scale: 0.94,
            duration: 0.5,
            ease: 'power2.inOut',
          },
          0
        );
      }, 120);

      const handleResize = () => {
        if (!tl || tl.progress() === 0) {
          syncCloneToTarget();
        }
        ScrollTrigger.refresh();
      };

      window.addEventListener('resize', handleResize);
      return () => {
        clearTimeout(timer);
        window.removeEventListener('resize', handleResize);
      };
    }, wrapperRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
      <style>{`
        .bento-grid {
          position: absolute;
          top: 0;
          left: 50%;
          transform: translateX(-50%);
          pointer-events: none;
        }

        .bento-item {
          position: relative;
          border-radius: 0.25rem;
          overflow: hidden;
          cursor: pointer;
          pointer-events: auto;
          background-color: #f7f5f2;
        }

        /* Mobile Layout: Clean 3-row Bento fitting completely in the first fold without top/bottom cropping */
        @media (max-width: 767px) {
          .bento-grid {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            grid-template-rows: 1fr auto 1fr;
            width: 100vw;
            height: calc(100svh - 64px);
            min-height: 460px;
            padding: 0.5rem;
            gap: 0.5rem;
          }
          .bento-item {
            width: 100%;
            height: 100%;
          }
          .bento-item.mobile-hidden {
            display: none;
          }
          .bento-item.target-item {
            grid-column: 1 / 3;
            grid-row: 2 / 3;
            aspect-ratio: 16 / 9;
            height: auto;
          }
        }

        /* Desktop Layout: Balanced 5x20 Bento fitting inside the first fold below the header */
        @media (min-width: 768px) {
          .bento-grid {
            display: grid;
            grid-template-columns: repeat(5, 1fr);
            grid-template-rows: repeat(20, 1fr);
            width: 100vw;
            height: calc(100vh - 84px);
            min-height: 520px;
            padding: 0.85rem 1rem 1rem;
            gap: 0.85rem;
          }
          .bento-item {
            width: 100%;
            height: 100%;
          }
          .item-0 { grid-column: 1 / 2; grid-row: 1 / 11; }
          .item-1 { grid-column: 1 / 2; grid-row: 11 / 21; }
          .item-2 { grid-column: 2 / 3; grid-row: 1 / 5; }
          .item-3 { grid-column: 3 / 4; grid-row: 1 / 5; }
          .item-4 { grid-column: 2 / 5; grid-row: 5 / 17; }
          .item-5 { grid-column: 4 / 5; grid-row: 1 / 5; }
          .item-6 { grid-column: 2 / 3; grid-row: 17 / 21; }
          .item-7 { grid-column: 3 / 4; grid-row: 17 / 21; }
          .item-8 { grid-column: 4 / 5; grid-row: 17 / 21; }
          .item-9 { grid-column: 5 / 6; grid-row: 1 / 11; }
          .item-10 { grid-column: 5 / 6; grid-row: 11 / 21; }
        }
      `}</style>

      <div
        ref={wrapperRef}
        className="gallery-wrap relative w-full h-[100svh] md:h-[100vh] min-h-[520px] flex items-center justify-center overflow-hidden bg-[#f7f5f2]"
      >
        <div ref={galleryRef} className="bento-grid">
          {GRID_ITEMS.map((item, i) => (
            <div
              key={i}
              className={`bento-item group ${item.className} ${item.isTarget ? 'target-item' : ''} ${
                item.mobileHidden ? 'mobile-hidden' : ''
              }`}
            >
              <img
                src={item.src}
                srcSet={item.srcSet}
                sizes={item.sizes}
                alt={item.alt}
                className={`w-full h-full object-contain transition-all duration-700 ease-out group-hover:scale-[1.03] ${
                  item.isTarget ? '' : 'brightness-[0.92] group-hover:brightness-100'
                }`}
                decoding="async"
                {...(item.isTarget
                  ? {
                      fetchPriority: 'high' as const,
                      loading: 'eager' as const,
                    }
                  : {
                      loading: 'lazy' as const,
                      fetchPriority: 'low' as const,
                    })}
              />
            </div>
          ))}
        </div>

        {/* Center Auto-Sliding Hero Banner (Zooms smoothly to fullscreen on scroll) */}
        <div
          ref={cloneRef}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="group/hero absolute z-20 overflow-hidden opacity-0 rounded-sm bg-[#f7f5f2]"
        >
          <div
            className="flex w-full h-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
          >
            {HERO_SLIDES.map((slide, idx) => (
              <div
                key={slide.src}
                className="w-full h-full shrink-0 flex items-center justify-center bg-[#f7f5f2]"
              >
                <img
                  src={slide.src}
                  srcSet={slide.srcSet}
                  sizes="(max-width: 767px) 100vw, 75vw"
                  alt={slide.alt}
                  fetchPriority={idx === 0 ? 'high' : 'low'}
                  loading={idx === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                  className="w-full h-full object-contain select-none"
                />
              </div>
            ))}
          </div>

          {/* Left / Right Navigation Arrows */}
          <button
            type="button"
            onClick={handlePrevSlide}
            aria-label="Previous banner slide"
            className="absolute left-3 top-1/2 -translate-y-1/2 z-30 w-8 h-8 md:w-9 md:h-9 rounded-full bg-white/80 hover:bg-white text-[#1a1612] flex items-center justify-center shadow-md opacity-0 group-hover/hero:opacity-100 transition-all duration-300 active:scale-95"
          >
            <ChevronLeft className="w-4 h-4 md:w-5 md:h-5" />
          </button>
          <button
            type="button"
            onClick={handleNextSlide}
            aria-label="Next banner slide"
            className="absolute right-3 top-1/2 -translate-y-1/2 z-30 w-8 h-8 md:w-9 md:h-9 rounded-full bg-white/80 hover:bg-white text-[#1a1612] flex items-center justify-center shadow-md opacity-0 group-hover/hero:opacity-100 transition-all duration-300 active:scale-95"
          >
            <ChevronRight className="w-4 h-4 md:w-5 md:h-5" />
          </button>

          {/* Pagination Dots */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/25 backdrop-blur-sm">
            {HERO_SLIDES.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setCurrentSlide(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  currentSlide === idx
                    ? 'w-5 bg-white'
                    : 'w-1.5 bg-white/55 hover:bg-white/85'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default ScrubbedBentoGallery;
