import React, { useState, useEffect, useRef } from 'react';
import ScrubbedBentoGallery from '../components/home/ScrubbedBentoGallery';
import { Link } from 'react-router-dom';
import { Play, Instagram, ChevronLeft, ChevronRight, Heart, MessageCircle, Send, Bookmark, Camera, ArrowRight, SlidersHorizontal, X, Check } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import productsData from '../data/products.json';

gsap.registerPlugin(ScrollTrigger);

const getOptimizedImg = (src: string) => {
  if (src && src.startsWith('/images/products/') && !src.includes('/optimized/')) {
    return src.replace('/images/products/', '/images/products/optimized/');
  }
  return src;
};

const filterCategories = [
  {
    type: 'bedroom',
    label: 'Bedroom',
    subcategories: [
      { id: 'bed', label: 'Bed' },
      { id: 'side-table', label: 'Side Table' },
    ],
  },
  {
    type: 'living',
    label: 'Living',
    subcategories: [
      { id: 'ottoman-bench', label: 'Ottoman & Bench' },
      { id: 'tv-unit', label: 'TV Unit' },
      { id: 'sofa', label: 'Sofa' },
      { id: 'side-table-living', label: 'Side Table Living' },
      { id: 'shoe-stand', label: 'Shoe Stand' },
      { id: 'lounge-chair', label: 'Lounge Chair' },
      { id: 'console-table', label: 'Console Unit' },
      { id: 'swing', label: 'Swing' },
      { id: 'center-table', label: 'Center Table' },
    ],
  },
  {
    type: 'dining',
    label: 'Dining',
    subcategories: [
      { id: 'chairs', label: 'Chairs' },
      { id: 'bar-cabinates', label: 'Bar Cabinets' },
      { id: 'bar-chairs', label: 'Bar Chairs' },
      { id: 'dining-table', label: 'Dining Table' },
    ],
  },
  {
    type: 'one-of-one',
    label: 'One of One',
    subcategories: [
      { id: 'one-of-one', label: 'Explore piece' },
    ],
  },
];

const HomePage: React.FC = () => {
  const whatsappUrl = "https://api.whatsapp.com/send?phone=918698814865&text=Hi!%20We%27d%20like%20you%20to%20suggest%20some%20furniture.";

  // Load 18 real products dynamically from products.json across varied niches (Beds, Tables, Sofas, Swings, Lounge Chairs, Storage)
  const featuredProducts = productsData
    .filter(p => p.images && p.images.length > 0 && p.images[0].src)
    .slice(0, 18)
    .map(p => ({
      id: p.id,
      title: p.name.toUpperCase(),
      image: p.images[0].src,
      optImage: getOptimizedImg(p.images[0].src),
      slug: p.slug,
      category: p.categories && p.categories.length > 0 ? p.categories[0].name.toUpperCase() : 'FURNITURE'
    }));

  const [featuredProductIndex, setFeaturedProductIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setFeaturedProductIndex((prev) => (prev + 1) % featuredProducts.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [featuredProducts.length]);

  const handlePrevProduct = () => {
    setFeaturedProductIndex((prev) => (prev - 1 + featuredProducts.length) % featuredProducts.length);
  };

  const handleNextProduct = () => {
    setFeaturedProductIndex((prev) => (prev + 1) % featuredProducts.length);
  };

  const instagramPosts = [
    {
      id: 'DAnaTu5I6qo',
      image: '/images/home/instagram/feed1.webp',
      alt: 'Amruta Bade, Founder of The Raw Project, seated in a handcrafted cane armchair',
      caption: 'Hi, I’m Amruta, Founder of The Raw Project, which is a Nature inspired Furniture brand. I’ve perpetually been captivated by the tapestries woven by nature itself—translated into functional art for your home.',
      likes: 341,
      comments: 18,
      time: 'October 2, 2024',
      type: 'image' as const,
      pinned: true,
      url: 'https://www.instagram.com/p/DAnaTu5I6qo/',
    },
    {
      id: 'DdiafiaCPqj',
      image: '/images/home/instagram/feed2.webp',
      alt: 'Handcrafted blue floral sofa with quote Made by a human is the new luxury',
      caption: 'There’s something irreplaceable about the human touch. The little imperfections, the time, the hands behind every detail—that’s the kind of Luxury we believe in. #humanmade #handcraftedfurniture',
      likes: 35,
      comments: 0,
      time: 'September 21, 2026',
      type: 'carousel' as const,
      url: 'https://www.instagram.com/p/DdiafiaCPqj/',
    },
    {
      id: 'Dc-XYYEOcyX',
      image: '/images/home/instagram/feed3.webp',
      alt: 'Handcrafted solid wood dressing console with curved mirror',
      caption: 'Made for slow mornings and beautiful rituals. Handcrafted in India. #bytherawproject #furnituredesign #modernfurniture',
      likes: 50,
      comments: 5,
      time: 'September 7, 2026',
      type: 'reel' as const,
      url: 'https://www.instagram.com/p/Dc-XYYEOcyX/',
    },
    {
      id: 'Dcnoum5RUED',
      image: '/images/home/instagram/feed4.webp',
      alt: 'Monolith Kasara Collection basalt stone and brass side table beside wooden armchair',
      caption: 'MONOLITH • KASARA COLLECTION. A custom made Art oriented Side Table for our recently completed Project of an Office Space. #bytherawproject #collectableart',
      likes: 22,
      comments: 0,
      time: 'August 31, 2026',
      type: 'image' as const,
      url: 'https://www.instagram.com/p/Dcnoum5RUED/',
    },
    {
      id: 'Da4oLMjMZPu',
      image: '/images/home/instagram/feed5.webp',
      alt: 'Close-up of Danish cord woven chair seat beside walnut wood grain table',
      caption: 'The warmth of walnut meets the intricate beauty of Danish cord. A pairing where natural texture doesn’t compete with the wood—it complements it.',
      likes: 12,
      comments: 0,
      time: 'July 17, 2026',
      type: 'image' as const,
      url: 'https://www.instagram.com/p/Da4oLMjMZPu/',
    },
    {
      id: 'DbG7M0qDPtu',
      image: '/images/home/instagram/feed6.webp',
      alt: 'Curved boucle lounge chairs and sculptural side table in custom office interior, part 2',
      caption: 'A project we’re really proud of. This office space was a special one for us — exploring stone, wood, and brass for a balance that felt both grounded and timeless.',
      likes: 38,
      comments: 3,
      time: 'July 15, 2026',
      type: 'carousel' as const,
      url: 'https://www.instagram.com/p/DbG7M0qDPtu/',
    },
    {
      id: 'DaugjHWs0Lc',
      image: '/images/home/instagram/feed7.webp',
      alt: 'Artisan assembling upholstered patterned armchair in The Raw Project workshop',
      caption: 'Favourite part. #bytherawproject #furnituredesign #interiordesign #modernfurniture #luxury',
      likes: 902,
      comments: 4,
      time: 'July 13, 2026',
      type: 'reel' as const,
      url: 'https://www.instagram.com/p/DaugjHWs0Lc/',
    },
    {
      id: 'Da02NN5jK8M',
      image: '/images/home/instagram/feed8.webp',
      alt: 'Monolith Kasara Collection brass top and basalt stone side table spec card',
      caption: 'Monolith - Kasara Series. Crafted to feel like a collectible sculpture. Carved from a single block of natural basalt with a slender brass stem and floating brass top.',
      likes: 24,
      comments: 0,
      time: 'July 11, 2026',
      type: 'carousel' as const,
      url: 'https://www.instagram.com/p/Da02NN5jK8M/',
    },
    {
      id: 'DaR2EjKjMza',
      image: '/images/home/instagram/feed9.webp',
      alt: 'Bespoke office lounge with boucle seating and stone-brass coffee table, part 1',
      caption: 'A project we’re really proud of. For the first time, we worked extensively with stone and loved how its raw, natural irregularities came together with wood and brass.',
      likes: 44,
      comments: 1,
      time: 'July 2, 2026',
      type: 'carousel' as const,
      url: 'https://www.instagram.com/p/DaR2EjKjMza/',
    },
    {
      id: 'ig-office-boucle',
      image: '/instagram/image_18.webp',
      alt: 'Olive green boucle sofa, sculptural stool, and fluted solid wood coffee table in custom lounge',
      caption: 'Soft olive boucle paired with fluted timber and warm wood paneling—designed for quiet conversation and tactile comfort. #bytherawproject #customfurniture',
      likes: 56,
      comments: 2,
      time: 'June 24, 2026',
      type: 'image' as const,
      url: 'https://www.instagram.com/therawproject.in/',
    },
    {
      id: 'ig-veronica-bar',
      image: '/instagram/image_27.webp',
      alt: 'Veronica Bar Chair handcrafted in solid teak wood with cream boucle upholstery',
      caption: 'Veronica Bar Chair — sculpted solid wood joinery paired with textured cream boucle seating for elevated dining and counter spaces.',
      likes: 73,
      comments: 4,
      time: 'June 18, 2026',
      type: 'carousel' as const,
      url: 'https://www.instagram.com/therawproject.in/',
    },
    {
      id: 'ig-bowtie-joinery',
      image: '/instagram/image_10.webp',
      alt: 'Wood and metal butterfly bowtie key joinery inset into a sculpted stone slab',
      caption: 'Detail in process — hand-fitted timber and metal butterfly keys bridging a two-part monolithic conference slab. #craftsmanship #bytherawproject',
      likes: 61,
      comments: 3,
      time: 'June 10, 2026',
      type: 'image' as const,
      url: 'https://www.instagram.com/therawproject.in/',
    },
    {
      id: 'ig-conference-slab',
      image: '/instagram/image_7.webp',
      alt: 'Custom live-edge black stone conference table resting on tapered timber pedestals',
      caption: 'Process photos that made it to the feed — installing a custom live-edge stone conference table anchored by sculpted timber pedestals.',
      likes: 88,
      comments: 5,
      time: 'June 4, 2026',
      type: 'reel' as const,
      url: 'https://www.instagram.com/therawproject.in/',
    },
    {
      id: 'ig-monolith-kasara',
      image: '/instagram/image_23.webp',
      alt: 'Monolith Kasara Collection hand-chiseled basalt stone pedestal side table with brushed brass tray top',
      caption: 'Monolith • Kasara Collection — raw chiseled basalt balanced by a slender brass stem and spun brass tray top. #collectableart #bytherawproject',
      likes: 94,
      comments: 6,
      time: 'May 27, 2026',
      type: 'image' as const,
      url: 'https://www.instagram.com/therawproject.in/',
    },
    {
      id: 'ig-studio-drawings',
      image: '/instagram/image_13.webp',
      alt: 'Architectural conference table shop drawings alongside an ashwood veneer finish sample',
      caption: 'From sectional shop drawings and veneer finish blocks on the studio table to full-scale fabrication in our workshop.',
      likes: 39,
      comments: 1,
      time: 'May 19, 2026',
      type: 'image' as const,
      url: 'https://www.instagram.com/therawproject.in/',
    },
    {
      id: 'ig-workshop-assembly',
      image: '/instagram/image_14.webp',
      alt: 'Artisans in The Raw Project workshop assembling custom tapered table base pedestals',
      caption: 'Behind every finished surface is a workshop floor full of patience, alignment checks, and skilled hands. #humanmade #workshop',
      likes: 67,
      comments: 2,
      time: 'May 11, 2026',
      type: 'reel' as const,
      url: 'https://www.instagram.com/therawproject.in/',
    },
  ];

  const [featuredPost, setFeaturedPost] = useState(0);
  const [isCaptionExpanded, setIsCaptionExpanded] = useState(false);
  const activeIgPost = instagramPosts[featuredPost];
  const selectInstagramPost = (idx: number) => {
    if (idx !== featuredPost) {
      setFeaturedPost(idx);
      setIsCaptionExpanded(false);
    }
  };
  const [activeFilter, setActiveFilter] = useState<{ type: string; sub: string }>({ type: 'bedroom', sub: 'bed' });
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false);
  const [isPortfolioVisible, setIsPortfolioVisible] = useState(false);
  const portfolioRef = useRef<HTMLElement>(null);

  const activeSubLabel = (() => {
    if (activeFilter.sub === 'all') return 'All Works';
    for (const cat of filterCategories) {
      const sub = cat.subcategories.find(s => s.id === activeFilter.sub);
      if (sub) return sub.label;
    }
    return 'Filtered';
  })();

  const portfolioProjects = productsData.map((p) => {
    const parentCats = ['bedroom', 'living', 'dining', 'one-of-one'];
    let mainCategory = 'living';
    let subcategory = 'all';

    if (p.categories && p.categories.length > 0) {
      const slugs = p.categories.map(c => c.slug);
      if (slugs.includes('bedroom')) mainCategory = 'bedroom';
      else if (slugs.includes('dining')) mainCategory = 'dining';
      else if (slugs.includes('one-of-one')) mainCategory = 'one-of-one';
      else if (slugs.includes('living')) mainCategory = 'living';
      
      const sub = p.categories.find(c => !parentCats.includes(c.slug));
      if (sub) subcategory = sub.slug;
      else subcategory = slugs[0];
    }

    const mainSrc = p.images && p.images.length > 0 ? p.images[0].src : '/images/products/Toronto_website_product_page_slideshow_2042_x_1012.webp';
    const detailSrc = p.images && p.images.length > 1 ? p.images[1].src : (p.images && p.images.length > 0 ? p.images[0].src : '/images/products/Toronto_website_product_page_slideshow_2042_x_1012.webp');

    return {
      id: p.id.toString(),
      title: p.name,
      slug: p.slug,
      categoryType: mainCategory,
      subcategory: subcategory,
      category: p.categories && p.categories.length > 0 ? p.categories[0].name : 'Furniture',
      scope: 'Handcrafted Solid Wood',
      location: 'Atelier Collection',
      mainImg: mainSrc,
      optMainImg: getOptimizedImg(mainSrc),
      detailImg: detailSrc,
      optDetailImg: getOptimizedImg(detailSrc)
    };
  });



  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ctx: gsap.Context | null = null;
    const timer = setTimeout(() => {
      ctx = gsap.context(() => {
        // 1. Fade up section headers
        gsap.utils.toArray<HTMLElement>('.gsap-fade-up').forEach((el) => {
          gsap.fromTo(
            el,
            { y: 50, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 1,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: el,
                start: 'top 85%',
                toggleActions: 'play none none reverse',
              },
            }
          );
        });

        // 2. Stagger project cards reveal in Works of Quiet Elegance
        gsap.utils.toArray<HTMLElement>('.gsap-project-card').forEach((el, i) => {
          gsap.fromTo(
            el,
            { y: 60, opacity: 0, scale: 0.98 },
            {
              y: 0,
              opacity: 1,
              scale: 1,
              duration: 1.2,
              delay: (i % 2) * 0.15,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: el,
                start: 'top 85%',
                toggleActions: 'play none none reverse',
              },
            }
          );
        });

        // 3. Stagger reveal why ethos cards
        gsap.utils.toArray<HTMLElement>('.gsap-ethos-card').forEach((el, i) => {
          gsap.fromTo(
            el,
            { y: 40, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.9,
              delay: i * 0.15,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: el,
                start: 'top 85%',
                toggleActions: 'play none none reverse',
              },
            }
          );
        });
      }, sectionRef);
    }, 60);

    return () => {
      clearTimeout(timer);
      if (ctx) ctx.revert();
    };
  }, [activeFilter]);

  useEffect(() => {
    const el = portfolioRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsPortfolioVisible(entry.isIntersecting);
      },
      {
        root: null,
        threshold: 0,
        rootMargin: '-5% 0px -5% 0px',
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isFilterDrawerOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isFilterDrawerOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsFilterDrawerOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div ref={sectionRef} className="bg-white text-[#111111] min-h-screen font-sans">
      
      <ScrubbedBentoGallery />

      {/* 1. HERO BANNER */}
      <section ref={portfolioRef} id="portfolio-section" className="bg-[#faf9f6] min-h-screen flex flex-col justify-between py-12 sm:py-16 pb-24 sm:pb-24 lg:pb-16 border-b border-[#ded7ca]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12 w-full flex-1 flex flex-col justify-between">
          
          {/* Header Row */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 pb-6 border-b border-[#ded7ca]">
            <div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-['IBM_Plex_Sans',sans-serif] tracking-wider uppercase font-light text-[#1a1612] leading-tight">
                OUR PRODUCTS
              </h2>
            </div>
            <div className="mt-4 md:mt-0 max-w-md text-left md:text-right flex flex-col items-start md:items-end">
              <p className="text-[13px] text-[#6b6359] font-medium leading-relaxed mb-3">
                Through architecture and design, we craft environments that honor materiality, light, and the human experience.
              </p>
              <Link 
                to="/shop" 
                className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.2em] uppercase text-[#1a1612] hover:text-[#8a7f72] transition-colors"
              >
                VIEW ALL WORKS →
              </Link>
            </div>
          </div>

          {/* Portfolio Grid Layout (Filter sidebar + Projects) */}
          <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-10 lg:gap-14 items-start my-auto">
            
            {/* Desktop Left Filter Sidebar - Sticky */}
            <div className="hidden lg:flex lg:flex-col lg:items-stretch lg:space-y-6 text-[12px] uppercase tracking-widest text-[#6b6359] sticky top-8">
              
              <div className="font-bold text-[#1a1612] flex items-center justify-between pb-2 border-b border-[#ded7ca] w-full">
                <span>Filter</span>
                {activeFilter.sub !== 'all' && (
                  <button 
                    onClick={() => setActiveFilter({ type: 'all', sub: 'all' })}
                    className="text-[10px] lowercase text-[#8a7f72] hover:text-[#1a1612] tracking-normal font-normal underline"
                  >
                    reset
                  </button>
                )}
              </div>
              
              {/* BEDROOM Filter Group */}
              <div className="flex flex-col items-stretch">
                <div className="font-semibold text-[#1a1612] flex items-center justify-between">
                  <span>Bedroom</span>
                  <span className="text-[10px]">✕</span>
                </div>
                <div className="flex flex-col items-stretch pl-3 space-y-2 text-[#8a7f72] mt-2.5">
                  {[
                    { id: 'bed', label: 'Bed' },
                    { id: 'side-table', label: 'Side Table' },
                  ].map(sub => {
                    const isSelected = activeFilter.type === 'bedroom' && activeFilter.sub === sub.id;
                    return (
                      <div 
                        key={sub.id}
                        onClick={() => setActiveFilter({ type: 'bedroom', sub: sub.id })}
                        className={`cursor-pointer transition-colors flex items-center gap-1.5 ${
                          isSelected ? 'font-bold text-[#1a1612]' : 'hover:text-[#1a1612]'
                        }`}
                      >
                        <span>{sub.label}</span>
                        {isSelected && <span className="text-[14px] leading-none text-[#1a1612]">•</span>}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* LIVING Filter Group */}
              <div className="flex flex-col items-stretch border-t border-[#ded7ca] pt-3">
                <div className="font-semibold text-[#1a1612] flex items-center justify-between">
                  <span>Living</span>
                  <span className="text-[10px]">✕</span>
                </div>
                <div className="flex flex-col items-stretch pl-3 space-y-2 text-[#8a7f72] mt-2.5">
                  {[
                    { id: 'ottoman-bench', label: 'Ottoman & Bench' },
                    { id: 'tv-unit', label: 'TV Unit' },
                    { id: 'sofa', label: 'Sofa' },
                    { id: 'side-table-living', label: 'Side Table Living' },
                    { id: 'shoe-stand', label: 'Shoe Stand' },
                    { id: 'lounge-chair', label: 'Lounge Chair' },
                    { id: 'console-table', label: 'Console Unit' },
                    { id: 'swing', label: 'Swing' },
                    { id: 'center-table', label: 'Center Table' },
                  ].map(sub => {
                    const isSelected = activeFilter.type === 'living' && activeFilter.sub === sub.id;
                    return (
                      <div 
                        key={sub.id}
                        onClick={() => setActiveFilter({ type: 'living', sub: sub.id })}
                        className={`cursor-pointer transition-colors flex items-center gap-1.5 ${
                          isSelected ? 'font-bold text-[#1a1612]' : 'hover:text-[#1a1612]'
                        }`}
                      >
                        <span>{sub.label}</span>
                        {isSelected && <span className="text-[14px] leading-none text-[#1a1612]">•</span>}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* DINING Filter Group */}
              <div className="flex flex-col items-stretch border-t border-[#ded7ca] pt-3">
                <div className="font-semibold text-[#1a1612] flex items-center justify-between">
                  <span>Dining</span>
                  <span className="text-[10px]">✕</span>
                </div>
                <div className="flex flex-col items-stretch pl-3 space-y-2 text-[#8a7f72] mt-2.5">
                  {[
                    { id: 'chairs', label: 'Chairs' },
                    { id: 'bar-cabinates', label: 'Bar Cabinets' },
                    { id: 'bar-chairs', label: 'Bar Chairs' },
                    { id: 'dining-table', label: 'Dining Table' },
                  ].map(sub => {
                    const isSelected = activeFilter.type === 'dining' && activeFilter.sub === sub.id;
                    return (
                      <div 
                        key={sub.id}
                        onClick={() => setActiveFilter({ type: 'dining', sub: sub.id })}
                        className={`cursor-pointer transition-colors flex items-center gap-1.5 ${
                          isSelected ? 'font-bold text-[#1a1612]' : 'hover:text-[#1a1612]'
                        }`}
                      >
                        <span>{sub.label}</span>
                        {isSelected && <span className="text-[14px] leading-none text-[#1a1612]">•</span>}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* ONE OF ONE Filter Group */}
              <div className="flex flex-col items-stretch border-t border-[#ded7ca] pt-3">
                <div className="font-semibold text-[#1a1612] flex items-center justify-between">
                  <span>One of One</span>
                  <span className="text-[10px]">✕</span>
                </div>
                <div className="flex flex-col items-stretch pl-3 space-y-2 text-[#8a7f72] mt-2.5">
                  {[
                    { id: 'one-of-one', label: 'Explore piece' },
                  ].map(sub => {
                    const isSelected = activeFilter.type === 'one-of-one' && activeFilter.sub === sub.id;
                    return (
                      <div 
                        key={sub.id}
                        onClick={() => setActiveFilter({ type: 'one-of-one', sub: sub.id })}
                        className={`cursor-pointer transition-colors flex items-center gap-1.5 ${
                          isSelected ? 'font-bold text-[#1a1612]' : 'hover:text-[#1a1612]'
                        }`}
                      >
                        <span>{sub.label}</span>
                        {isSelected && <span className="text-[14px] leading-none text-[#1a1612]">•</span>}
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>

            {/* Right Portfolio Projects List */}
            <div className="space-y-12">
              {/* Mobile In-flow Category Quick Filter (Non-sticky) */}
              <div className="lg:hidden flex items-center gap-2 overflow-x-auto scrollbar-none pb-2 -mx-4 px-4 sm:-mx-6 sm:px-6">
                <button
                  type="button"
                  onClick={() => setActiveFilter({ type: 'all', sub: 'all' })}
                  className={`px-3.5 py-1.5 rounded-full text-[11px] uppercase tracking-wider font-semibold whitespace-nowrap transition-all ${
                    activeFilter.sub === 'all'
                      ? 'bg-[#1a1612] text-white shadow-sm'
                      : 'bg-[#f4f1ea] text-[#6b6359] border border-[#ded7ca]'
                  }`}
                >
                  All Works
                </button>
                {filterCategories.map((cat) => {
                  const isCatActive = activeFilter.type === cat.type && activeFilter.sub !== 'all';
                  return (
                    <button
                      key={cat.type}
                      type="button"
                      onClick={() => {
                        setActiveFilter({ type: cat.type, sub: cat.subcategories[0].id });
                      }}
                      className={`px-3.5 py-1.5 rounded-full text-[11px] uppercase tracking-wider font-semibold whitespace-nowrap transition-all ${
                        isCatActive
                          ? 'bg-[#1a1612] text-white shadow-sm'
                          : 'bg-[#f4f1ea] text-[#6b6359] border border-[#ded7ca]'
                      }`}
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div>
              {portfolioProjects
                .filter(proj => activeFilter.sub === 'all' || (proj.categoryType === activeFilter.type && proj.subcategory === activeFilter.sub) || activeFilter.type === 'all')
                .concat(
                  activeFilter.sub !== 'all' 
                    ? portfolioProjects.filter(proj => !(proj.categoryType === activeFilter.type && proj.subcategory === activeFilter.sub))
                    : []
                )
                .slice(0, 8)
                .map((project) => (
                  <Link to={`/product/${project.slug}`} key={project.id} className="gsap-project-card group space-y-3 block">
                    <div className="grid grid-cols-[1.5fr_1fr] sm:grid-cols-[2fr_1fr] md:grid-cols-[2.2fr_1fr] gap-2 sm:gap-4">
                      <div className="aspect-[4/3] sm:aspect-[16/9] lg:aspect-[16/10] overflow-hidden bg-[#e0ded8]">
                        <img 
                          src={project.optMainImg} 
                          srcSet={`${project.optMainImg} 640w, ${project.mainImg} 1200w`}
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 60vw, 700px"
                          alt={project.title} 
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                        />
                      </div>
                      <div className="h-full overflow-hidden bg-[#e0ded8]">
                        <img 
                          src={project.optDetailImg} 
                          srcSet={`${project.optDetailImg} 640w, ${project.detailImg} 1200w`}
                          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 30vw, 350px"
                          alt={`${project.title} Detail`} 
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                        />
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center justify-between pt-2 border-b border-[#ded7ca] pb-3">
                      <div>
                        <h3 className="text-xl font-bold tracking-wider uppercase text-[#1a1612] group-hover:text-[#8a7f72] transition-colors">{project.title}</h3>
                        <div className="flex gap-6 sm:gap-8 text-[11px] uppercase tracking-widest text-[#8a7f72] mt-1 flex-wrap">
                          <span>Category: {project.category}</span>
                        </div>
                      </div>
                      <span className="text-[11px] font-bold tracking-widest uppercase text-[#1a1612] group-hover:text-[#8a7f72] transition-colors mt-2 sm:mt-0">
                        VIEW DETAIL →
                      </span>
                    </div>
                  </Link>
                ))}
            </div>
          </div>

        </div>
      </section>

      {/* Mobile Fixed Bottom Floating Filter Bar (Contained, Rounded, Elevated Shadow - Phone only) */}
      <div 
        className={`fixed bottom-5 left-4 right-4 z-40 max-w-sm sm:max-w-md mx-auto pointer-events-none lg:hidden transition-all duration-300 ease-out ${
          isPortfolioVisible 
            ? 'opacity-100 translate-y-0' 
            : 'opacity-0 translate-y-8 pointer-events-none'
        }`}
      >
        <div className="bg-white/95 backdrop-blur-md border border-[#e0dad0] rounded-[30px] p-2 shadow-[0_10px_35px_rgba(0,0,0,0.18)] flex items-center gap-2 pointer-events-auto">
          {/* Active Filter Pill / Quick Reset */}
          <div 
            onClick={() => setIsFilterDrawerOpen(true)}
            className="flex items-center gap-2 bg-[#f4f1ea] rounded-full px-3.5 h-[44px] min-w-0 shrink cursor-pointer hover:bg-[#ece7dc] active:bg-[#e4ded3] transition-colors"
            role="button"
            tabIndex={0}
            aria-label={`Current filter: ${activeSubLabel}. Tap to change.`}
          >
            <span className="text-[11px] uppercase tracking-wider text-[#6b6359] font-medium truncate max-w-[105px] sm:max-w-[130px]">
              {activeFilter.sub === 'all' ? 'All Works' : activeSubLabel}
            </span>
            {activeFilter.sub !== 'all' && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveFilter({ type: 'all', sub: 'all' });
                }}
                className="text-[#8a7f72] hover:text-[#1a1612] p-1 -mr-1 rounded-full hover:bg-[#ded7ca] active:scale-95 transition-all"
                title="Reset filter"
                aria-label="Reset filter"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Filter Action Button */}
          <button
            type="button"
            onClick={() => setIsFilterDrawerOpen(true)}
            className="flex-1 h-[44px] bg-[#1a1612] hover:bg-[#2a2622] active:bg-black text-white text-[12px] font-semibold tracking-widest uppercase rounded-full transition-all duration-200 active:scale-[0.98] flex items-center justify-center gap-2 shadow-sm"
            aria-label="Open filter options"
            aria-expanded={isFilterDrawerOpen}
          >
            <SlidersHorizontal className="w-4 h-4 text-[#c5a880]" />
            <span>Filter</span>
            {activeFilter.sub !== 'all' && (
              <span className="w-2 h-2 rounded-full bg-[#c5a880] ring-2 ring-[#1a1612]" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Filter Drawer / Bottom Sheet */}
      {isFilterDrawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity animate-in fade-in duration-200" 
            onClick={() => setIsFilterDrawerOpen(false)}
            aria-hidden="true"
          />

          {/* Drawer Sheet */}
          <div 
            className="fixed inset-x-0 bottom-0 z-50 max-h-[85vh] bg-[#faf9f6] rounded-t-[28px] border-t border-[#ded7ca] shadow-[0_-12px_40px_rgba(0,0,0,0.25)] flex flex-col animate-in slide-in-from-bottom duration-300"
            role="dialog"
            aria-modal="true"
            aria-label="Filter portfolio works"
          >
            {/* Drag Handle Bar */}
            <div className="w-12 h-1.5 bg-[#d6cfc2] rounded-full mx-auto mt-3.5 shrink-0" />

            {/* Header */}
            <div className="flex items-center justify-between px-6 pt-3 pb-4 border-b border-[#ded7ca] shrink-0">
              <div>
                <h3 className="text-lg font-serif text-[#1a1612] font-normal tracking-tight">
                  Filter Collection
                </h3>
                <p className="text-[11px] uppercase tracking-wider text-[#8a7f72] mt-0.5">
                  {activeFilter.sub === 'all' ? 'Showing all pieces' : `Filtered: ${activeSubLabel}`}
                </p>
              </div>
              <div className="flex items-center gap-2">
                {activeFilter.sub !== 'all' && (
                  <button
                    type="button"
                    onClick={() => setActiveFilter({ type: 'all', sub: 'all' })}
                    className="text-[11px] uppercase tracking-wider text-[#8a7f72] hover:text-[#1a1612] underline underline-offset-2 px-2 py-1 font-medium"
                  >
                    Reset All
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setIsFilterDrawerOpen(false)}
                  className="w-8 h-8 rounded-full bg-[#f0ede6] hover:bg-[#e4ded3] text-[#1a1612] flex items-center justify-center transition-colors"
                  aria-label="Close filters"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Scrollable Categories & Subcategories */}
            <div className="overflow-y-auto px-6 py-5 space-y-6 flex-1">
              {/* All Portfolio Pieces */}
              <div>
                <button
                  type="button"
                  onClick={() => {
                    setActiveFilter({ type: 'all', sub: 'all' });
                    setIsFilterDrawerOpen(false);
                  }}
                  className={`w-full text-left px-4 py-3 rounded-2xl flex items-center justify-between text-xs uppercase tracking-widest font-semibold transition-all ${
                    activeFilter.sub === 'all'
                      ? 'bg-[#1a1612] text-white shadow-sm'
                      : 'bg-[#f4f1ea] text-[#6b6359] border border-[#ded7ca] hover:border-[#1a1612]'
                  }`}
                >
                  <span>All Portfolio Pieces</span>
                  {activeFilter.sub === 'all' && <Check className="w-4 h-4 text-[#c5a880]" />}
                </button>
              </div>

              {/* Grouped Categories */}
              {filterCategories.map((cat) => (
                <div key={cat.type} className="space-y-2.5">
                  <h4 className="text-[11px] uppercase tracking-[0.2em] text-[#8a7f72] font-bold">
                    {cat.label}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {cat.subcategories.map((sub) => {
                      const isSelected = activeFilter.type === cat.type && activeFilter.sub === sub.id;
                      return (
                        <button
                          key={sub.id}
                          type="button"
                          onClick={() => {
                            setActiveFilter({ type: cat.type, sub: sub.id });
                          }}
                          className={`px-4 py-2.5 rounded-full text-[12px] uppercase tracking-wider transition-all flex items-center gap-1.5 ${
                            isSelected
                              ? 'bg-[#1a1612] text-white font-semibold shadow-sm'
                              : 'bg-[#f4f1ea] text-[#5c564f] border border-[#ded7ca] hover:border-[#1a1612] hover:text-[#1a1612]'
                          }`}
                        >
                          <span>{sub.label}</span>
                          {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-[#c5a880]" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom Sticky Action */}
            <div className="p-4 px-6 border-t border-[#ded7ca] bg-white/80 backdrop-blur-sm shrink-0">
              <button
                type="button"
                onClick={() => setIsFilterDrawerOpen(false)}
                className="w-full h-12 bg-[#1a1612] hover:bg-[#2a2622] active:bg-black text-white text-[13px] font-semibold uppercase tracking-wider rounded-full shadow-md flex items-center justify-center gap-2 transition-all active:scale-[0.99]"
              >
                <span>View Results</span>
                {activeFilter.sub !== 'all' && (
                  <span className="text-[#c5a880] text-xs">({activeSubLabel})</span>
                )}
              </button>
            </div>
          </div>
        </div>
      )}



      {/* 3. INSPIRATION SECTION */}
      <section className="bg-[#eae5da] py-20 sm:py-28 lg:py-32 border-b border-[#ded7ca]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 sm:gap-16 lg:gap-24 items-center">
          
          {/* Left Column: Inspiration narrative */}
          <div className="lg:col-span-6 space-y-6 sm:space-y-8">
            <p className="text-[11px] tracking-[0.3em] uppercase text-[#8a7f72] font-bold">
              Inspiration
            </p>
            <h2 className="text-3xl md:text-5xl lg:text-[54px] font-serif font-light text-[#1a1612] leading-tight text-balance">
              Hi, I am <br/><i className="font-serif text-[#6b6359]">Amruta Bade</i>
            </h2>

            <div className="space-y-5 text-[15px] text-[#2a251e] font-medium leading-[1.8] max-w-lg">
              <p>
                I’ve perpetually been captivated by the tapestries woven by nature itself.
                From the exquisite intricacies of veins adorning a leaf to the mesmerizing
                grains etched onto a wooden canvas, I remain enthralled by the manner in which
                nature’s elements collaborate to craft such breathtaking beauty. This enduring
                fascination led to the inception of The Raw Project, my heartfelt endeavor to
                bring the wonders of this intricate ecosystem into the heart of my home.
              </p>

              <p>
                It all began with a single, handcrafted bedside table, envisioned not just as a
                piece of furniture but as a daily source of wonder. Each morning, I wake up to this
                creation, in awe of nature’s boundless artistry.
              </p>

              <p>
                Throughout my journey with The Raw Project, I’ve continued to draw inspiration
                from the diverse tapestry of textures that nature offers. From the sinuous
                patterns on seashells to the rugged, weathered surface of rocks, there is an
                endless reservoir of beauty waiting to be translated into functional art. This
                project has become a deeply personal exploration of the many textures that make
                up our natural world, and I find myself continuously inspired by their subtle
                intricacies and enduring charm.
              </p>
            </div>
          </div>

          {/* Right Column: Founder Portrait */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[500px] aspect-[3/4] overflow-hidden bg-[#e0ded8] shadow-lg shadow-[#d2cdbf]">
              <img
                src="/images/home/inspiration/amruta-founder.webp"
                srcSet="/images/home/inspiration/amruta-founder-mobile.webp 600w, /images/home/inspiration/amruta-founder.webp 937w"
                sizes="(max-width: 1023px) 92vw, 500px"
                width={937}
                height={1250}
                alt="Ar. Amruta Bade, Founder & Designer of The Raw Project, seated in a sculptural wooden lounge chair"
                className="w-full h-full object-cover object-center"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 5. WHY THE RAW PROJECT SECTION */}
      <section 
        className="relative h-screen min-h-[700px] flex items-center overflow-hidden border-t border-[#2e2922]"
      >
        <video 
          autoPlay 
          muted 
          loop 
          playsInline 
          preload="none"
          className="absolute inset-0 w-full h-full object-cover z-0"
        >
          <source src="/images/Video-76275.mp4" type="video/mp4" />
        </video>
        {/* Dark gradient overlay so the white text is readable */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/70 to-transparent z-10 pointer-events-none"></div>
        <div className="max-w-[1400px] w-full mx-auto px-4 sm:px-6 lg:px-12 relative z-20">
          <div className="max-w-2xl text-left">
            <div className="flex items-center gap-4 mb-4">
              <p className="text-[12px] tracking-[0.25em] uppercase text-[#c5a880] font-medium">
                Our Ethos
              </p>
              <div className="w-12 h-[1px] bg-[#c5a880]"></div>
            </div>
            
            <h2 className="text-[42px] sm:text-5xl md:text-6xl lg:text-[70px] font-sans font-light text-white mb-6 leading-[1.1] tracking-tight">
              Why The<br />Raw Project
            </h2>
            
            <p className="text-[15px] sm:text-[17px] text-white/90 leading-[1.6] font-medium mb-10 max-w-[500px]">
              Minimal, versatile, and built to last. We source FSC-certified timber and sustainable organic fabrics to let the raw beauty of the materials speak for themselves. Handcrafted by over 200 artisans across India, every piece is a celebration of traditional heritage, mindful design, and uncompromising quality.
            </p>
            
            <Link 
              to="/about"
              className="inline-flex items-center gap-3 bg-[#fdfbf9] text-[#1a1612] px-7 py-3.5 text-[14px] font-medium tracking-wide hover:bg-[#eae5da] transition-colors"
            >
              Discover More
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 2.5 FEATURED PRODUCTS CAROUSEL */}
      <section className="bg-[#eae5da] py-20 sm:py-28 lg:py-32 overflow-hidden border-b border-[#ded7ca] relative">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12 text-center mb-12">
          <p className="text-[11px] tracking-[0.3em] uppercase text-[#8a7f72] font-bold mb-4">
            Shop Collection
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-light text-[#1a1612]">
            Featured Objects
          </h2>
          <p className="text-[11px] text-[#8a7f72] font-medium tracking-[0.2em] uppercase mt-3">
            Handcrafted Works &bull; Beds, Center Tables, Lounge Chairs, Sofas & Swings
          </p>
        </div>

        {/* Carousel Container with Controls */}
        <div className="relative w-full max-w-[1400px] mx-auto h-[380px] md:h-[520px] flex items-center justify-center px-4">
          
          {/* Left Arrow Button */}
          <button
            onClick={handlePrevProduct}
            className="absolute left-4 sm:left-12 z-50 w-11 h-11 rounded-full bg-white/90 hover:bg-white text-[#1a1612] backdrop-blur-md shadow-lg border border-[#dfdbd2] flex items-center justify-center transition-all hover:scale-110 active:scale-95 group"
            aria-label="Previous Product"
          >
            <ChevronLeft className="w-5 h-5 text-[#1a1612] group-hover:text-[#c5a880] transition-colors" />
          </button>

          {/* Right Arrow Button */}
          <button
            onClick={handleNextProduct}
            className="absolute right-4 sm:right-12 z-50 w-11 h-11 rounded-full bg-white/90 hover:bg-white text-[#1a1612] backdrop-blur-md shadow-lg border border-[#dfdbd2] flex items-center justify-center transition-all hover:scale-110 active:scale-95 group"
            aria-label="Next Product"
          >
            <ChevronRight className="w-5 h-5 text-[#1a1612] group-hover:text-[#c5a880] transition-colors" />
          </button>

          {featuredProducts.map((product, i) => {
            // Calculate shortest distance in a circular array
            let diff = i - featuredProductIndex;
            if (diff > Math.floor(featuredProducts.length / 2)) diff -= featuredProducts.length;
            if (diff < -Math.floor(featuredProducts.length / 2)) diff += featuredProducts.length;

            const isCenter = diff === 0;
            const isLeft = diff === -1;
            const isRight = diff === 1;
            const isFarLeft = diff === -2;
            const isFarRight = diff === 2;
            const isVisible = Math.abs(diff) <= 2;

            // Positioning calculations
            let translateX = "0%";
            let scale = 0.5;
            let opacity = 0;
            let zIndex = 10;
            let pointerEvents: 'auto' | 'none' = 'none';

            if (isCenter) {
              translateX = "0%";
              scale = 1.1;
              opacity = 1;
              zIndex = 50;
              pointerEvents = 'auto';
            } else if (isLeft) {
              translateX = "-115%";
              scale = 0.8;
              opacity = 0.85;
              zIndex = 40;
              pointerEvents = 'auto';
            } else if (isRight) {
              translateX = "115%";
              scale = 0.8;
              opacity = 0.85;
              zIndex = 40;
              pointerEvents = 'auto';
            } else if (isFarLeft) {
              translateX = "-210%";
              scale = 0.6;
              opacity = 0.4;
              zIndex = 30;
              pointerEvents = 'auto';
            } else if (isFarRight) {
              translateX = "210%";
              scale = 0.6;
              opacity = 0.4;
              zIndex = 30;
              pointerEvents = 'auto';
            }

            return (
              <div
                key={product.id}
                onClick={() => setFeaturedProductIndex(i)}
                className={`absolute top-1/2 left-1/2 w-[220px] md:w-[320px] aspect-[4/5] bg-[#e0ded8] shadow-md transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] cursor-pointer overflow-hidden group ${
                  !isVisible ? "pointer-events-none" : ""
                }`}
                style={{
                  transform: `translate(-50%, -50%) translateX(${translateX}) scale(${scale})`,
                  opacity: opacity,
                  zIndex: zIndex,
                  pointerEvents: pointerEvents,
                }}
              >
                <img
                  src={product.optImage}
                  srcSet={`${product.optImage} 640w, ${product.image} 1200w`}
                  sizes="(max-width: 640px) 220px, 320px"
                  alt={product.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                
                {/* Title & Category overlay - only visible on center item */}
                <div 
                  className={`absolute bottom-6 left-1/2 -translate-x-1/2 text-center whitespace-nowrap transition-all duration-500 delay-200 bg-white/95 backdrop-blur-md px-6 py-3 shadow-lg border border-[#dfdbd2] rounded-sm ${isCenter ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}`}
                >
                  <span className="block text-[9px] tracking-[0.25em] font-semibold text-[#8a7f72] uppercase mb-1">
                    {product.category}
                  </span>
                  <Link to={`/product/${product.slug}`} className="text-[12.5px] tracking-[0.18em] font-bold text-[#1a1612] hover:text-[#c5a880] transition-colors block">
                    {product.title}
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Counter indicator */}
        <div className="flex items-center justify-center gap-3 mt-8">
          <span className="text-xs font-mono tracking-widest text-[#8a7f72]">
            {String(featuredProductIndex + 1).padStart(2, '0')} / {String(featuredProducts.length).padStart(2, '0')}
          </span>
        </div>
      </section>

      {/* 2. OUR PROCESS SECTION */}
      <section className="bg-[#eae5da] py-20 sm:py-28 lg:py-32 border-b border-[#ded7ca]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12">
          {/* Header Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 mb-16 lg:mb-20 items-end">
            <div>
              <p className="text-[11px] tracking-[0.3em] uppercase text-[#8a7f72] font-bold mb-4">
                Our Process
              </p>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-light text-[#1a1612] leading-tight">
                From raw material <br className="hidden sm:block" /> to timeless objects.
              </h2>
            </div>
            <div className="lg:pb-2">
              <p className="text-[14px] text-[#4a4238] font-medium leading-relaxed mb-6 lg:mb-8">
                We work with materials that carry memory — wood, stone, cane, brass — and give them another life. Each piece is shaped by skilled hands, with respect for nature, craft and the spaces it will live in.
              </p>
              <div className="w-full h-px bg-[#d8d2c4]" />
            </div>
          </div>

          {/* Cards Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-6 lg:gap-10">
            {/* 01. MATERIAL */}
            <div className="flex flex-col group">
              <div className="relative aspect-[3/2] overflow-hidden bg-[#e0ded8] mb-6 shadow-sm border border-[#dfdbd2]">
                <img 
                  src="/images/home/inspiration/6.webp" 
                  alt="Raw Material" 
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
                />
              </div>
              <div className="flex gap-4">
                <span className="text-[12px] font-medium text-[#8a7f72] mt-0.5 tracking-wider">01.</span>
                <div>
                  <h3 className="text-[13px] font-bold text-[#1a1612] tracking-[0.2em] uppercase mb-2">Material</h3>
                  <p className="text-[13.5px] text-[#4a4238] font-medium leading-[1.6]">
                    We source sustainable wood, natural stone, cane and brass with care.
                  </p>
                </div>
              </div>
            </div>

            {/* 02. CRAFT */}
            <div className="flex flex-col group">
              <div className="relative aspect-[3/2] overflow-hidden bg-[#e0ded8] mb-6 shadow-sm border border-[#dfdbd2]">
                <img 
                  src="/images/home/inspiration/3.webp" 
                  alt="Craft" 
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
                />
              </div>
              <div className="flex gap-4">
                <span className="text-[12px] font-medium text-[#8a7f72] mt-0.5 tracking-wider">02.</span>
                <div>
                  <h3 className="text-[13px] font-bold text-[#1a1612] tracking-[0.2em] uppercase mb-2">Craft</h3>
                  <p className="text-[13.5px] text-[#4a4238] font-medium leading-[1.6]">
                    Our artisans bring decades of skill and knowledge to every detail.
                  </p>
                </div>
              </div>
            </div>

            {/* 03. OBJECT */}
            <div className="flex flex-col group">
              <div className="relative aspect-[3/2] overflow-hidden bg-[#e0ded8] mb-6 shadow-sm border border-[#dfdbd2]">
                <img 
                  src="/images/home/inspiration/4.webp" 
                  alt="Object" 
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
                />
              </div>
              <div className="flex gap-4">
                <span className="text-[12px] font-medium text-[#8a7f72] mt-0.5 tracking-wider">03.</span>
                <div>
                  <h3 className="text-[13px] font-bold text-[#1a1612] tracking-[0.2em] uppercase mb-2">Object</h3>
                  <p className="text-[13.5px] text-[#4a4238] font-medium leading-[1.6]">
                    Honest, durable pieces made to be lived with, for years to come.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
      {/* 4. FOLLOW OUR JOURNEY - ON INSTAGRAM */}
      <section className="bg-[#f2efe9] py-14 sm:py-16 lg:py-[clamp(1.25rem,2.8dvh,2.25rem)] lg:min-h-[100dvh] lg:flex lg:flex-col lg:justify-center border-b border-[#ded7ca]">
        <div className="w-full max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-10">
          
          <div className="text-center mb-8 sm:mb-10 lg:mb-[clamp(0.85rem,2.2dvh,1.75rem)]">
            <p className="text-[11px] tracking-[0.3em] uppercase text-[#8a7f72] font-bold mb-1.5 sm:mb-2">
              Social Journal
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-[clamp(1.75rem,1rem+2.2dvh,2.75rem)] font-serif font-light text-[#1a1612] leading-tight text-balance">
              Follow Our Journey
            </h2>
            <div className="w-px h-6 lg:h-4 bg-[#d8d2c4] mx-auto mt-3 lg:mt-2" />
          </div>

          <div className="flex flex-col lg:flex-row items-center lg:justify-center gap-8 lg:gap-12">
            
            {/* Left: 4x4 Instagram Posts Grid */}
            <div className="w-full min-w-0 lg:flex-1 lg:max-w-[clamp(360px,60dvh,640px)] grid grid-cols-4 gap-1.5 sm:gap-2.5">
              {instagramPosts.slice(0, 16).map((post, idx) => (
                <button
                  key={post.id}
                  type="button"
                  onMouseEnter={() => selectInstagramPost(idx)}
                  onFocus={() => selectInstagramPost(idx)}
                  onClick={() => selectInstagramPost(idx)}
                  aria-pressed={featuredPost === idx}
                  aria-label={`Preview Instagram post ${idx + 1}: ${post.alt}`}
                  className={`relative aspect-[4/5] overflow-hidden group block transition-all duration-300 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1a1612] ${featuredPost === idx ? 'ring-2 ring-offset-2 ring-offset-[#f2efe9] ring-[#8a7f72]' : ''}`}
                >
                  <img
                    src={post.image}
                    alt={post.alt}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 group-focus-visible:scale-105"
                  />
                  {/* Media type / pinned indicator */}
                  {(post.pinned || post.type === 'carousel' || post.type === 'reel') && (
                    <span className="absolute top-2 right-2 text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.65)] pointer-events-none" aria-hidden="true">
                      {post.pinned ? (
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M16 12V4h1V2H7v2h1v8l-2 2v2h5v6l1 1 1-1v-6h5v-2l-2-2z" />
                        </svg>
                      ) : post.type === 'carousel' ? (
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M19 3H8a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2zM4 8H3a1 1 0 0 0-1 1v10a3 3 0 0 0 3 3h10a1 1 0 0 0 1-1v-1H5a1 1 0 0 1-1-1V8z" />
                        </svg>
                      ) : (
                        <Play className="w-4 h-4 fill-white" strokeWidth={1.75} />
                      )}
                    </span>
                  )}
                  <div className="absolute inset-0 bg-[#2a251e]/30 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300 flex items-center justify-center pointer-events-none">
                    <Instagram className="w-7 h-7 text-white" strokeWidth={1.5} />
                  </div>
                </button>
              ))}
            </div>

            {/* Right: Authentic Instagram Embed Replica */}
            <div className="w-full max-w-[420px] lg:w-[clamp(300px,40dvh,380px)] shrink-0 bg-white border border-[#dbdbdb] rounded-[3px] overflow-hidden shadow-sm font-[-apple-system,BlinkMacSystemFont,'Segoe_UI',Roboto,Helvetica,Arial,sans-serif]">
              {/* Header */}
              <div className="px-3.5 py-2.5 lg:py-2.5 flex items-center justify-between border-b border-[#efefef]">
                <div className="flex items-center gap-3">
                  <a
                    href="https://www.instagram.com/therawproject.in/"
                    target="_blank"
                    rel="noreferrer"
                    className="w-8 h-8 rounded-full overflow-hidden border border-[#dbdbdb] block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1a1612]"
                  >
                    <img
                      src="/images/home/instagram/avatar.webp"
                      alt="therawproject.in"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                  </a>
                  <div className="flex flex-col">
                    <a href="https://www.instagram.com/therawproject.in/" target="_blank" rel="noreferrer" className="text-[13px] sm:text-[14px] font-semibold text-[#262626] leading-tight hover:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1a1612]">
                      therawproject.in
                    </a>
                    <span className="text-[11px] sm:text-[12px] text-[#262626] leading-tight mt-0.5">
                      The Raw Project
                    </span>
                  </div>
                </div>
                <a
                  href={activeIgPost.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="View post on Instagram"
                  className="text-[#262626] hover:opacity-50 transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1a1612]"
                >
                  <svg aria-hidden="true" fill="currentColor" height="22" viewBox="0 0 24 24" width="22"><circle cx="12" cy="12" r="1.5"></circle><circle cx="6" cy="12" r="1.5"></circle><circle cx="18" cy="12" r="1.5"></circle></svg>
                </a>
              </div>

              {/* Media */}
              <a
                href={activeIgPost.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block relative aspect-[4/5] lg:aspect-auto lg:h-[clamp(230px,42dvh,420px)] overflow-hidden bg-[#1a1612] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1a1612]"
              >
                <img
                  key={activeIgPost.id}
                  src={activeIgPost.image}
                  alt={activeIgPost.alt}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </a>

              {/* Footer Actions */}
              <div className="px-3.5 pt-2.5 pb-2">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-4">
                    <a href={activeIgPost.url} target="_blank" rel="noopener noreferrer" aria-label="Like on Instagram" className="text-[#262626] hover:opacity-50 transition-opacity rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1a1612]">
                      <svg aria-hidden="true" fill="currentColor" height="22" viewBox="0 0 24 24" width="22"><path d="M16.792 3.904A4.989 4.989 0 0 1 21.5 9.122c0 3.072-2.652 4.959-5.197 7.222-2.512 2.243-3.865 3.469-4.303 3.752-.477-.309-2.143-1.823-4.303-3.752C5.141 14.072 2.5 12.167 2.5 9.122a4.989 4.989 0 0 1 4.708-5.218 4.21 4.21 0 0 1 3.675 1.941c.84 1.175.98 1.763 1.12 1.763s.278-.588 1.11-1.766a4.17 4.17 0 0 1 3.679-1.938m0-2a6.14 6.14 0 0 0-4.204 1.804 6.13 6.13 0 0 0-4.204-1.804C5.56 1.904 2 5.56 2 9.122c0 4.398 4.382 7.274 8.78 11.233 1.05.94 1.76 1.56 2.22 1.56s1.17-.62 2.22-1.56c4.398-3.959 8.78-6.835 8.78-11.233 0-3.562-3.56-7.218-7.208-7.218z"></path></svg>
                    </a>
                    <a href={activeIgPost.url} target="_blank" rel="noopener noreferrer" aria-label="Comment on Instagram" className="text-[#262626] hover:opacity-50 transition-opacity rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1a1612]">
                      <svg aria-hidden="true" fill="currentColor" height="22" viewBox="0 0 24 24" width="22"><path d="M20.656 17.008a9.993 9.993 0 1 0-3.59 3.615L22 22Z" fill="none" stroke="currentColor" strokeLinejoin="round" strokeWidth="2"></path></svg>
                    </a>
                    <a href={activeIgPost.url} target="_blank" rel="noopener noreferrer" aria-label="Share Instagram post" className="text-[#262626] hover:opacity-50 transition-opacity rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1a1612]">
                      <svg aria-hidden="true" fill="currentColor" height="22" viewBox="0 0 24 24" width="22"><line fill="none" stroke="currentColor" strokeLinejoin="round" strokeWidth="2" x1="22" x2="9.218" y1="3" y2="10.083"></line><polygon fill="none" points="11.698 20.334 22 3.001 2 3.001 9.218 10.084 11.698 20.334" stroke="currentColor" strokeLinejoin="round" strokeWidth="2"></polygon></svg>
                    </a>
                  </div>
                  <a href={activeIgPost.url} target="_blank" rel="noopener noreferrer" aria-label="Save Instagram post" className="text-[#262626] hover:opacity-50 transition-opacity rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1a1612]">
                    <svg aria-hidden="true" fill="currentColor" height="22" viewBox="0 0 24 24" width="22"><polygon fill="none" points="20 21 12 13.44 4 21 4 3 20 3 20 21" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></polygon></svg>
                  </a>
                </div>
                
                <div className="text-[13px] font-semibold text-[#262626] mb-1">
                  {activeIgPost.likes} likes
                </div>
                
                <div className="text-[13px] text-[#262626] leading-[1.35] mb-1">
                  <p className={isCaptionExpanded ? 'max-h-[84px] overflow-y-auto overscroll-contain' : 'line-clamp-2'}>
                    <span className="font-semibold mr-1.5">therawproject.in</span>
                    {activeIgPost.caption}
                  </p>
                  {activeIgPost.caption.length > 90 && (
                    <button
                      type="button"
                      onClick={() => setIsCaptionExpanded((prev) => !prev)}
                      className="text-[12px] text-[#8e8e8e] hover:text-[#262626] mt-0.5 font-medium cursor-pointer rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1a1612]"
                    >
                      {isCaptionExpanded ? 'less' : 'more'}
                    </button>
                  )}
                </div>
                
                <div className="text-[10px] text-[#8e8e8e] uppercase tracking-wide mb-0.5">
                  {activeIgPost.time}
                </div>
              </div>
              
              {/* Add Comment */}
              <div className="px-3.5 py-2.5 border-t border-[#efefef] items-center gap-3 hidden sm:flex">
                <svg aria-label="Emoji" className="text-[#262626] shrink-0" fill="currentColor" height="20" viewBox="0 0 24 24" width="20"><path d="M15.83 10.997a1.167 1.167 0 1 0 1.167 1.167 1.167 1.167 0 0 0-1.167-1.167Zm-6.5 1.167a1.167 1.167 0 1 0-1.166 1.167 1.167 1.167 0 0 0 1.166-1.167Zm5.163 3.24a3.406 3.406 0 0 1-4.982.007 1 1 0 1 0-1.557 1.256 5.397 5.397 0 0 0 8.09 0 1 1 0 0 0-1.55-1.263ZM12 .503a11.5 11.5 0 1 0 11.5 11.5A11.513 11.513 0 0 0 12 .503Zm0 21a9.5 9.5 0 1 1 9.5-9.5 9.51 9.51 0 0 1-9.5 9.5Z"></path></svg>
                <input type="text" placeholder="Add a comment..." className="min-w-0 flex-1 bg-transparent border-none text-[13px] placeholder-[#8e8e8e] rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1a1612]" />
                <button type="button" className="text-[#0095f6] font-semibold text-[13px] opacity-50 cursor-default">Post</button>
              </div>
            </div>
            
            <div className="lg:hidden flex justify-center mt-2">
              <a
                href="https://www.instagram.com/therawproject.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#1a1612] text-[#1a1612] text-[11px] tracking-widest uppercase font-semibold px-8 py-3.5 hover:bg-[#1a1612] hover:text-white transition-all duration-300"
              >
                View full journal
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 6. NEED DESIGN ADVICE ? */}
      <section className="w-full py-24 sm:py-32 bg-white">
        <div className="flex flex-col items-center justify-center text-center px-4">
          <p className="text-[11px] tracking-[0.3em] uppercase text-[#a67c52] font-semibold mb-3">
            Bespoke Consultation
          </p>
          <h2 className="text-3xl md:text-5xl font-serif text-[#1a1612] mb-4 tracking-wide">
            Need Design Advice?
          </h2>
          <p className="text-[#666] font-medium mb-8 max-w-lg leading-relaxed text-[15px]">
            Speak to our design architects about custom dimensions, finishes, and bespoke commissions for your space.
          </p>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#1a1612] text-[#eae5da] px-8 py-3.5 text-[11px] tracking-widest uppercase font-bold hover:bg-[#2a2622] transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            Chat with us
          </a>
        </div>
      </section>

    </div>
  );
};

export default HomePage;
