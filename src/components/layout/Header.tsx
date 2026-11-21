import React, { useState, useRef } from 'react';
import gsap from 'gsap';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Search, ChevronDown, ChevronRight, Menu, X, Download } from 'lucide-react';
import { useCatalogModal } from '../../context/CatalogModalContext';
import BrandLogo from '../common/BrandLogo';

const HoverUnderlineLink = ({ to, children, className = '', isActive = false, onMouseEnter, onMouseLeave, onClick }: any) => {
  const lineRef = useRef(null);

  const handleEnter = (e: any) => {
    if (onMouseEnter) onMouseEnter(e);
    if (isActive) return;
    gsap.fromTo(lineRef.current, 
      { scaleX: 0, transformOrigin: 'left center' },
      { scaleX: 1, duration: 0.4, ease: 'power3.out' }
    );
  };

  const handleLeave = (e: any) => {
    if (onMouseLeave) onMouseLeave(e);
    if (isActive) return;
    gsap.to(lineRef.current, {
      scaleX: 0,
      transformOrigin: 'right center',
      duration: 0.4,
      ease: 'power3.inOut'
    });
  };

  return (
    <Link 
      to={to} 
      aria-current={isActive ? 'page' : undefined}
      className={`relative inline-block ${className}`}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      onClick={onClick}
    >
      <span className="relative z-10">{children}</span>
      <span 
        ref={lineRef} 
        className="absolute left-0 -bottom-1 h-[1.5px] w-full bg-[#1a1612]" 
        style={{ transform: isActive ? 'scaleX(1)' : 'scaleX(0)', transformOrigin: isActive ? 'left center' : 'right center' }}
      />
    </Link>
  );
};

interface SubmenuItem {
  name: string;
  href: string;
}

interface ShopCategory {
  id: string;
  name: string;
  href: string;
  subcategories?: SubmenuItem[];
  featuredImage: string;
  featuredTitle: string;
  featuredLink: string;
}

const SHOP_CATEGORIES: ShopCategory[] = [
  {
    id: 'bedroom',
    name: 'Bedroom',
    href: '/product-category/bedroom',
    featuredImage: '/images/home/featured_nibrite_bed.webp',
    featuredTitle: 'Nibrite Bed',
    featuredLink: '/product-category/bedroom/bed',
    subcategories: [
      { name: 'Bed', href: '/product-category/bedroom/bed' },
      { name: 'Side Table', href: '/product-category/bedroom/side-table' }
    ]
  },
  {
    id: 'living',
    name: 'Living',
    href: '/product-category/living',
    featuredImage: '/images/home/featured_sahara_sofa.webp',
    featuredTitle: 'Sahara Sofa',
    featuredLink: '/product-category/living/sofa',
    subcategories: [
      { name: 'Ottoman & Bench', href: '/product-category/living/ottoman-bench' },
      { name: 'TV Unit', href: '/product-category/living/tv-unit' },
      { name: 'Sofa', href: '/product-category/living/sofa' },
      { name: 'Living Side Table', href: '/product-category/living/living-side-table' },
      { name: 'Shoe Stand', href: '/product-category/living/shoe-stand' },
      { name: 'Lounge Chair', href: '/product-category/living/lounge-chair' },
      { name: 'Console Unit', href: '/product-category/living/console-table' },
      { name: 'Swing', href: '/product-category/living/swing' },
      { name: 'Center Table', href: '/product-category/living/center-table' }
    ]
  },
  {
    id: 'dining',
    name: 'Dining',
    href: '/product-category/dining',
    featuredImage: 'https://images.unsplash.com/photo-1617806118233-18e1c1228eb0?q=80&w=1000&auto=format&fit=crop', // Beautiful dining table fallback
    featuredTitle: 'Dining Chairs',
    featuredLink: '/product-category/dining/chairs',
    subcategories: [
      { name: 'Chairs', href: '/product-category/dining/chairs' },
      { name: 'Bar Cabinets', href: '/product-category/dining/bar' },
      { name: 'Bar Chairs', href: '/product-category/dining/bar-chairs' },
      { name: 'Dining Table', href: '/product-category/dining/dining-table' }
    ]
  },
  {
    id: 'one-of-one',
    name: 'One of one',
    href: '/shop?collection=one-of-one',
    featuredImage: '/images/home/featured_moh_swing.webp',
    featuredTitle: 'Moh Swing',
    featuredLink: '/shop?collection=one-of-one'
  }
];

const Header: React.FC = () => {
  const location = useLocation();
  const { openCatalog } = useCatalogModal();
  const [searchQuery, setSearchQuery] = useState('');
  const [isShopOpen, setIsShopOpen] = useState(false);
  const [hoveredCategory, setHoveredCategory] = useState<string>('bedroom');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);
  const [mobileExpandedCat, setMobileExpandedCat] = useState<string | null>(null);

  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const megaMenuRef = useRef<HTMLDivElement>(null);
  const mobileSearchInputRef = useRef<HTMLInputElement>(null);
  const mobileSearchTriggerRef = useRef<HTMLButtonElement>(null);
  const navigate = useNavigate();

  // Force-close mega menu and mobile overlays on every route or query change
  React.useEffect(() => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    setIsShopOpen(false);
    setIsMobileMenuOpen(false);
    setIsMobileSearchOpen(false);
    if (megaMenuRef.current) {
      gsap.killTweensOf(megaMenuRef.current);
      gsap.set(megaMenuRef.current, { autoAlpha: 0, display: 'none', pointerEvents: 'none' });
    }
  }, [location.pathname, location.search]);

  React.useEffect(() => {
    if (isMobileSearchOpen) {
      mobileSearchInputRef.current?.focus();
    }
  }, [isMobileSearchOpen]);

  React.useEffect(() => {
    if (!isMobileSearchOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsMobileSearchOpen(false);
        mobileSearchTriggerRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMobileSearchOpen]);

  React.useEffect(() => {
    if (!megaMenuRef.current) return;
    if (isShopOpen) {
      gsap.killTweensOf(megaMenuRef.current);
      gsap.to(megaMenuRef.current, {
        autoAlpha: 1,
        y: 0,
        scale: 1,
        rotateX: 0,
        transformOrigin: "top center",
        duration: 0.4,
        ease: "power3.out",
        display: "flex",
        pointerEvents: "auto",
      });
      // Stagger child elements
      gsap.fromTo(megaMenuRef.current.querySelectorAll('.mega-menu-col'),
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, stagger: 0.05, duration: 0.4, ease: "power2.out", delay: 0.1 }
      );
      gsap.fromTo(megaMenuRef.current.querySelector('.mega-menu-featured'),
        { opacity: 0, scale: 0.95 },
        { opacity: 1, scale: 1, duration: 0.6, ease: "power3.out", delay: 0.2 }
      );
    } else {
      gsap.killTweensOf(megaMenuRef.current);
      gsap.to(megaMenuRef.current, {
        autoAlpha: 0,
        y: -10,
        scale: 0.98,
        rotateX: -5,
        duration: 0.25,
        ease: "power2.in",
        display: "none",
        pointerEvents: "none",
      });
    }
  }, [isShopOpen]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      setIsMobileMenuOpen(false);
      setIsMobileSearchOpen(false);
    }
  };

  const handleShopMouseEnter = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setIsShopOpen(true);
  };

  const handleShopMouseLeave = () => {
    closeTimeoutRef.current = setTimeout(() => {
      setIsShopOpen(false);
    }, 150);
  };

  const currentCategoryData = SHOP_CATEGORIES.find(c => c.id === hoveredCategory);

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <>
      <header className="bg-white w-full relative z-50 shadow-[0_1px_0_0_rgba(0,0,0,0.06)]">
        <div className="max-w-[1400px] mx-auto px-3 sm:px-6 lg:px-8 xl:px-12 py-3.5 sm:py-5 grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 lg:flex lg:items-center lg:justify-between">
          
          {/* Mobile & Tablet Left: Search Bar (< 1024px) */}
          <div className="lg:hidden justify-self-start flex items-center min-w-0">
            <button
              ref={mobileSearchTriggerRef}
              type="button"
              onClick={() => setIsMobileSearchOpen(true)}
              aria-label="Search products"
              aria-expanded={isMobileSearchOpen}
              aria-controls="mobile-header-search"
              className="sm:hidden inline-flex items-center gap-1.5 h-9 px-2.5 rounded-full bg-[#faf9f5] border border-[#e3ddd2] text-[#4a4238] hover:border-[#1a1612] hover:text-[#1a1612] transition-colors cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1a1612]"
            >
              <Search className="w-3.5 h-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
              <span className="text-[11px] font-medium tracking-wide max-[359px]:hidden">Search</span>
            </button>

            <form
              onSubmit={handleSearch}
              role="search"
              aria-label="Search products"
              className="hidden sm:flex items-center gap-2 w-40 md:w-52 px-3 py-1.5 rounded-full bg-[#faf9f5] border border-[#dfdbd2] focus-within:border-[#1a1612] transition-colors"
            >
              <Search className="w-3.5 h-3.5 text-[#6b6359] shrink-0" strokeWidth={2} aria-hidden="true" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search..."
                aria-label="Search products"
                className="min-w-0 flex-1 bg-transparent text-xs text-[#1a1612] placeholder-[#6b6359] focus:outline-none"
              />
            </form>
          </div>

          {/* Brand Logo: Centered on Mobile/Tablet (< 1024px), Left on Desktop (>= 1024px) */}
          <div className="justify-self-center lg:justify-self-auto flex-shrink-0 lg:mr-8">
            <Link to="/" className="group inline-flex flex-col" onClick={closeMobileMenu}>
              <BrandLogo variant="header" />
            </Link>
          </div>

          {/* Center: Desktop Navigation Links (>= 1024px) */}
          <nav className="hidden lg:flex items-center gap-4 xl:gap-8 2xl:gap-10 mt-1">
            <HoverUnderlineLink to="/about" isActive={location.pathname === '/about'} className="text-[11px] xl:text-[12px] tracking-[0.08em] xl:tracking-[0.1em] text-[#666] hover:text-black font-medium transition-colors uppercase py-1 whitespace-nowrap">
              ABOUT
            </HoverUnderlineLink>
            <HoverUnderlineLink to="/shop" isActive={location.pathname === '/shop'} className="text-[11px] xl:text-[12px] tracking-[0.08em] xl:tracking-[0.1em] text-[#666] hover:text-black font-medium transition-colors uppercase py-1 whitespace-nowrap">
              SHOP
            </HoverUnderlineLink>

            {/* Shop (Collections) Dropdown */}
            <div 
              className="relative"
              onMouseEnter={handleShopMouseEnter}
              onMouseLeave={handleShopMouseLeave}
            >
              <HoverUnderlineLink 
                to="/shop" 
                isActive={location.pathname === '/shop'}
                onClick={(e: React.MouseEvent) => {
                  if (typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(hover: none)').matches) {
                    if (!isShopOpen) {
                      e.preventDefault();
                      setIsShopOpen(true);
                    }
                  }
                }}
                className={`text-[11px] xl:text-[12px] tracking-[0.08em] xl:tracking-[0.1em] font-medium transition-colors uppercase cursor-pointer py-1 whitespace-nowrap ${
                  isShopOpen ? 'text-black' : 'text-[#666] hover:text-black'
                }`}
              >
                <div className="flex items-center gap-1.5">
                  COLLECTIONS
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-300 ${isShopOpen ? 'rotate-180' : ''}`} />
                </div>
              </HoverUnderlineLink>

              {/* Click-outside backdrop */}
              {isShopOpen && (
                <div 
                  className="fixed inset-0 z-[55]" 
                  onClick={() => setIsShopOpen(false)}
                />
              )}

              <div 
                  ref={megaMenuRef}
                  className="fixed top-[72px] left-0 right-0 flex justify-center z-[60] opacity-0 pointer-events-none"
                  style={{ display: "none" }}
                  onMouseEnter={handleShopMouseEnter}
                  onMouseLeave={handleShopMouseLeave}
                >
                  {/* Invisible bridge to keep hover active */}
                  <div className="absolute -top-5 left-0 right-0 h-5 bg-transparent" />
                  
                  <div className="bg-[#fdfbf9] border border-[#e8e4db] shadow-2xl p-10 flex gap-12 lg:gap-16 w-max max-w-[1200px]">
                    <div className="flex gap-12 lg:gap-16">
                      {SHOP_CATEGORIES.map((cat) => (
                        <div 
                          key={cat.id} 
                          className="flex flex-col min-w-[140px] mega-menu-col"
                          onMouseEnter={() => setHoveredCategory(cat.id)}
                        >
                          <Link 
                            to={cat.href} 
                            onClick={() => setIsShopOpen(false)}
                            className="text-[#1a1612] font-semibold uppercase tracking-[0.15em] text-[11px] mb-4 pb-2 border-b border-[#e8e4db] hover:text-[#8a7f72] transition-colors"
                          >
                            {cat.name}
                          </Link>
                          {cat.subcategories ? (
                            <div className="flex flex-col gap-2.5">
                              {cat.subcategories.map((sub) => (
                                <Link
                                  key={sub.name}
                                  to={sub.href}
                                  onClick={() => setIsShopOpen(false)}
                                  className="text-[13px] text-[#4a4238] font-medium hover:text-[#1a1612] hover:translate-x-1 transition-all duration-300"
                                >
                                  {sub.name}
                                </Link>
                              ))}
                            </div>
                          ) : (
                            <Link
                              to={cat.href}
                              onClick={() => setIsShopOpen(false)}
                              className="text-[12px] text-[#5a5248] font-serif italic font-medium hover:text-[#1a1612] transition-colors mt-2 block"
                            >
                              Explore piece &rarr;
                            </Link>
                          )}
                        </div>
                      ))}
                    </div>

                    {/* Featured Mega Menu Block */}
                    <div className="hidden lg:block w-[320px] bg-[#eae5da] relative overflow-hidden group border border-[#dfdbd2] mega-menu-featured">
                      <img 
                        key={currentCategoryData?.featuredImage}
                        src={currentCategoryData?.featuredImage || '/images/home/featured_sahara_sofa.webp'} 
                        alt={currentCategoryData?.featuredTitle || 'Featured'} 
                        loading="lazy"
                        {...({ fetchpriority: 'low' } as React.ImgHTMLAttributes<HTMLImageElement>)}
                        decoding="async"
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 animate-[fadeIn_0.5s_ease-in-out]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#2a251e]/80 via-[#2a251e]/20 to-transparent group-hover:from-[#2a251e]/90 transition-colors duration-500" />
                      <div className="relative z-10 p-6 flex flex-col justify-end h-full text-white w-full">
                        <p className="text-[9px] tracking-[0.3em] uppercase font-bold mb-1 opacity-90 drop-shadow-md">Signature Piece</p>
                        <h3 className="font-serif text-2xl drop-shadow-md tracking-wide animate-[fadeIn_0.5s_ease-in-out]" key={currentCategoryData?.featuredTitle}>
                          {currentCategoryData?.featuredTitle || 'Sahara Sofa'}
                        </h3>
                        <Link 
                          to={currentCategoryData?.featuredLink || '/product-category/living/sofa'} 
                          onClick={() => setIsShopOpen(false)}
                          className="mt-4 text-[10px] font-bold uppercase tracking-[0.15em] border-b border-white self-start pb-0.5 hover:text-[#eae5da] hover:border-[#eae5da] transition-colors drop-shadow-md"
                        >
                          Discover
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
            </div>

            <HoverUnderlineLink to="/news" isActive={location.pathname === '/news'} className="text-[11px] xl:text-[12px] tracking-[0.08em] xl:tracking-[0.1em] text-[#666] hover:text-black font-medium transition-colors uppercase py-1 whitespace-nowrap">
              NEWS
            </HoverUnderlineLink>
            <HoverUnderlineLink to="/get-in-touch" isActive={location.pathname === '/get-in-touch' || location.pathname === '/contact'} className="text-[11px] xl:text-[12px] tracking-[0.08em] xl:tracking-[0.1em] text-[#666] hover:text-black font-medium transition-colors uppercase py-1 whitespace-nowrap">
              GET IN TOUCH
            </HoverUnderlineLink>
          </nav>

          {/* Right: Download Catalog (Desktop >= 1024px) */}
          <div className="hidden lg:flex items-center gap-5 mt-1 shrink-0">
            <button 
              type="button"
              onClick={openCatalog}
              className="group flex items-center gap-2 px-4 xl:px-5 py-2 bg-transparent border border-[#d3cec3] text-[#4a4238] hover:bg-[#1a1612] hover:text-[#eae5da] hover:border-[#1a1612] transition-all duration-300 rounded-full shadow-[0_2px_10px_rgba(0,0,0,0.02)] whitespace-nowrap cursor-pointer active:scale-95"
              aria-label="Download Catalogue"
            >
              <span className="text-[10px] tracking-[0.15em] font-bold uppercase mt-px">Catalog</span>
              <Download className="w-3.5 h-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" strokeWidth={2.5} />
            </button>
          </div>

          {/* Tablet & Mobile Right Actions (< 1024px) */}
          <div className="lg:hidden justify-self-end flex items-center gap-2 sm:gap-4">
            <button 
              type="button"
              onClick={openCatalog}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-transparent border border-[#d3cec3] text-[#4a4238] hover:bg-[#1a1612] hover:text-[#eae5da] hover:border-[#1a1612] transition-all duration-300 rounded-full text-[10px] tracking-[0.12em] font-bold uppercase whitespace-nowrap shadow-sm cursor-pointer active:scale-95"
              aria-label="Download Catalogue"
            >
              <span>Catalog</span>
              <Download className="w-3 h-3" strokeWidth={2.5} />
            </button>
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="w-10 h-10 flex items-center justify-center text-[#1a1612] hover:text-black cursor-pointer rounded-full hover:bg-black/5 transition-colors touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1a1612]"
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Expanded Mobile Inline Search Bar (< 640px) */}
        {isMobileSearchOpen && (
          <div
            id="mobile-header-search"
            className="sm:hidden absolute inset-0 z-20 bg-white px-3 flex items-center"
          >
            <form
              onSubmit={handleSearch}
              role="search"
              aria-label="Search products"
              className="flex items-center gap-2 w-full h-10 px-3 rounded-full bg-[#faf9f5] border border-[#1a1612]"
            >
              <Search className="w-4 h-4 text-[#4a4238] shrink-0" strokeWidth={2} aria-hidden="true" />
              <input
                ref={mobileSearchInputRef}
                type="search"
                enterKeyHint="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search furniture, sofas, tables..."
                aria-label="Search products"
                className="min-w-0 flex-1 bg-transparent text-base text-[#1a1612] placeholder-[#6b6359] focus:outline-none [&::-webkit-search-cancel-button]:appearance-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    mobileSearchInputRef.current?.focus();
                  }}
                  aria-label="Clear search"
                  className="p-1 text-[#6b6359] hover:text-[#1a1612] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  setIsMobileSearchOpen(false);
                  mobileSearchTriggerRef.current?.focus();
                }}
                aria-label="Close search"
                className="p-1.5 -mr-1 text-[#1a1612] hover:bg-black/5 rounded-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1a1612]"
              >
                <X className="w-4 h-4" />
              </button>
            </form>
          </div>
        )}
      </header>

      {/* Mobile & Tablet Menu Overlay - Slide-in Drawer (< 1024px) */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity" 
            onClick={closeMobileMenu}
          />
          
          {/* Drawer Panel */}
          <div className="absolute top-0 left-0 bottom-0 w-[85vw] sm:w-[380px] max-w-[420px] bg-[#FAF9F6] overflow-y-auto shadow-2xl flex flex-col mobile-menu-enter border-t-4 border-t-[#18484B]">
            
            {/* Drawer Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-[#ded7ca]">
              <span className="text-[13px] font-semibold tracking-[0.2em] text-[#1a1612] uppercase font-sans">Menu</span>
              <button onClick={closeMobileMenu} className="p-1.5 text-[#1a1612] hover:opacity-70 transition-opacity rounded-full hover:bg-black/5" aria-label="Close Menu">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Search bar */}
            <div className="px-6 py-4 border-b border-[#ded7ca]">
              <form onSubmit={handleSearch} className="flex items-center border-b border-[#1a1612] pb-2">
                <Search className="w-4 h-4 mr-2.5 text-[#1a1612] shrink-0" />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-transparent text-sm w-full focus:outline-none text-[#1a1612] placeholder-[#1a1612]/60"
                />
              </form>
            </div>

            {/* Nav Links */}
            <nav className="flex-1 px-6 py-3 text-[15px] sm:text-[16px]">
              <Link 
                to="/about" 
                onClick={closeMobileMenu} 
                className="flex items-center py-3.5 border-b border-[#d8d2c4] text-[#1a1612] font-normal hover:text-[#6b6359] transition-colors uppercase tracking-[0.05em]"
              >
                ABOUT
              </Link>
              <Link 
                to="/shop" 
                onClick={closeMobileMenu} 
                className="flex items-center py-3.5 border-b border-[#d8d2c4] text-[#1a1612] font-normal hover:text-[#6b6359] transition-colors uppercase tracking-[0.05em]"
              >
                SHOP
              </Link>

              {/* Shop Accordion */}
              <div className="border-b border-[#d8d2c4]">
                <div className="flex items-center justify-between py-3.5 cursor-pointer text-[#1a1612]">
                  <Link to="/shop" onClick={closeMobileMenu} className="flex-1 hover:text-[#6b6359] transition-colors uppercase tracking-[0.05em] font-normal">COLLECTIONS</Link>
                  <button
                    onClick={() => setMobileExpandedCat(mobileExpandedCat === '__shop__' ? null : '__shop__')}
                    className="p-1.5 hover:bg-black/5 rounded"
                    aria-label="Toggle Collections"
                  >
                    <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${mobileExpandedCat === '__shop__' ? 'rotate-180' : ''}`} />
                  </button>
                </div>

                {mobileExpandedCat === '__shop__' && (
                  <div className="pb-3 space-y-0.5 bg-[#f0eadd] -mx-6 px-8 py-3">
                    {SHOP_CATEGORIES.map((cat) => (
                      <div key={cat.id}>
                        <div className="flex items-center justify-between py-2">
                          <Link 
                            to={cat.href} 
                            onClick={closeMobileMenu}
                            className="text-[14px] sm:text-[15px] text-[#2a241e] hover:text-black transition-colors font-medium"
                          >
                            {cat.name}
                          </Link>
                          {cat.subcategories && cat.subcategories.length > 0 && (
                            <button
                              onClick={() => setMobileExpandedCat(mobileExpandedCat === cat.id ? '__shop__' : cat.id)}
                              className="p-1 hover:bg-black/5 rounded"
                              aria-label={`Toggle ${cat.name}`}
                            >
                              <ChevronDown className={`w-3.5 h-3.5 text-[#666] transition-transform duration-200 ${mobileExpandedCat === cat.id ? 'rotate-180' : ''}`} />
                            </button>
                          )}
                        </div>

                        {cat.subcategories && mobileExpandedCat === cat.id && (
                          <div className="ml-4 mb-2 border-l-2 border-[#8c7f70] pl-3 space-y-2">
                            {cat.subcategories.map(sub => (
                              <Link 
                                key={sub.name} 
                                to={sub.href} 
                                onClick={closeMobileMenu}
                                className="block text-[13px] py-0.5 text-[#554e44] hover:text-black transition-colors"
                              >
                                {sub.name}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <Link 
                to="/news" 
                onClick={closeMobileMenu} 
                className="flex items-center py-3.5 border-b border-[#d8d2c4] text-[#1a1612] font-normal hover:text-[#6b6359] transition-colors uppercase tracking-[0.05em]"
              >
                NEWS
              </Link>
              <Link 
                to="/get-in-touch" 
                onClick={closeMobileMenu} 
                className="flex items-center py-3.5 border-b border-[#d8d2c4] text-[#1a1612] font-normal hover:text-[#6b6359] transition-colors uppercase tracking-[0.05em]"
              >
                GET IN TOUCH
              </Link>

              {/* Download Catalog inside Drawer */}
              <button 
                type="button"
                onClick={() => {
                  closeMobileMenu();
                  openCatalog();
                }}
                className="w-full flex items-center justify-between py-3.5 border-b border-[#d8d2c4] text-[#1a1612] font-medium hover:text-[#6b6359] transition-colors uppercase tracking-[0.05em] text-left cursor-pointer"
              >
                <span>DOWNLOAD CATALOG</span>
                <Download className="w-4 h-4 text-[#4a4238]" />
              </button>

              <a 
                href="tel:+918698814865"
                className="flex items-center py-3.5 border-b border-[#d8d2c4] text-[#554e44] hover:text-black transition-colors mt-2 text-sm"
              >
                +91 8698814865
              </a>
            </nav>

            {/* Drawer Footer */}
            <div className="px-6 py-4 border-t border-[#ded7ca] text-[11px] text-[#666]">
              Handcrafted Luxury Furniture by Ar. Amruta Bade
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;
