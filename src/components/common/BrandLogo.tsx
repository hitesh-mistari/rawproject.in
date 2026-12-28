import React from 'react';

interface BrandLogoProps {
  variant?: 'header' | 'footer' | 'intro';
  className?: string;
}

const VARIANT_STYLES: Record<NonNullable<BrandLogoProps['variant']>, {
  containerSize: string;
  colorClass: string;
  alignClass: string;
  subtitleClass: string;
}> = {
  header: {
    containerSize: 'text-[clamp(0.9375rem,0.78rem+0.55vw,1.3125rem)]',
    colorClass: 'text-[#1a1612]',
    alignClass: 'items-center text-center',
    // Matches the desktop nav links in Header.tsx
    subtitleClass: 'text-[10px] lg:text-[11px] xl:text-[12px] text-[#666]',
  },
  footer: {
    containerSize: 'text-[clamp(1.125rem,0.95rem+0.75vw,1.5625rem)]',
    colorClass: 'text-[#f2eee7]',
    alignClass: 'items-start text-start',
    subtitleClass: 'text-[max(0.625rem,0.56em)]',
  },
  intro: {
    containerSize: 'text-[clamp(1.25rem,1rem+1.8vw,2.5rem)]',
    colorClass: 'text-[#faf9f5]',
    alignClass: 'items-center text-center',
    subtitleClass: 'text-[max(0.625rem,0.56em)]',
  },
};

/** Renders the two-line brand lockup: uppercase Arial title with a Quicksand subtitle. */
const BrandLogo: React.FC<BrandLogoProps> = ({ variant = 'header', className = '' }) => {
  const { containerSize, colorClass, alignClass, subtitleClass } = VARIANT_STYLES[variant];

  return (
    <span
      className={`inline-flex flex-col select-none whitespace-nowrap ${alignClass} ${containerSize} ${colorClass} ${className}`}
    >
      <span className="font-arial font-normal uppercase leading-[1.15] tracking-[0.25em] me-[-0.25em]">
        THE RAW PROJECT
      </span>
      <span
        className={`font-quicksand font-medium leading-[1.2] tracking-[0.08em] me-[-0.08em] xl:tracking-[0.1em] xl:me-[-0.1em] mt-[0.35em] ${subtitleClass}`}
      >
        BY AR. AMRUTA BADE
      </span>
    </span>
  );
};

export default BrandLogo;
