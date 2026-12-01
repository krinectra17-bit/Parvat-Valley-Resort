import React from 'react';

/**
 * Premium Brand Wordmark & Emblem for Nature Nest Retreat, Tapovan, Rishikesh.
 * Designed with nature-inspired luxury hospitality aesthetics.
 * Features minimalist typography and mountain-inspired contour emblem.
 */
export default function BrandLogo({ variant = 'light', size = 'md', className = '' }) {
  // Color configuration depending on background context
  const isDark = variant === 'dark'; // on light bg (e.g., ivory)
  const isGold = variant === 'gold';

  const primaryColor = isDark ? '#102A22' : isGold ? '#B99A62' : '#F8F6F0';
  const accentColor = '#B99A62'; // Champagne gold
  const subtitleColor = isDark ? '#183B2E' : '#E9E0D1';

  // Size configurations
  const scaleConfig = {
    sm: {
      titleSize: 'text-sm sm:text-base',
      subSize: 'text-[8px] sm:text-[9px]',
      tracking: 'tracking-[0.24em]',
      subTracking: 'tracking-[0.3em]',
      gap: 'gap-0.5',
    },
    md: {
      titleSize: 'text-lg sm:text-xl',
      subSize: 'text-[9px] sm:text-[10px]',
      tracking: 'tracking-[0.28em]',
      subTracking: 'tracking-[0.34em]',
      gap: 'gap-1',
    },
    lg: {
      titleSize: 'text-2xl sm:text-3xl',
      subSize: 'text-[11px] sm:text-xs',
      tracking: 'tracking-[0.32em]',
      subTracking: 'tracking-[0.38em]',
      gap: 'gap-1.5',
    },
  }[size] || {
    titleSize: 'text-lg sm:text-xl',
    subSize: 'text-[9px] sm:text-[10px]',
    tracking: 'tracking-[0.28em]',
    subTracking: 'tracking-[0.34em]',
    gap: 'gap-1',
  };

  return (
    <div className={`inline-flex flex-col items-center select-none text-center ${scaleConfig.gap} ${className}`}>
      {/* Minimalist Mountain & Nest Contour Emblem */}
      <svg
        width={size === 'sm' ? '28' : size === 'lg' ? '42' : '34'}
        height={size === 'sm' ? '14' : size === 'lg' ? '20' : '16'}
        viewBox="0 0 48 22"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="opacity-95 transition-opacity"
        aria-hidden="true"
      >
        {/* Subtle Champagne Gold Sun / Horizon Dot */}
        <circle cx="24" cy="7" r="2.2" fill={accentColor} />
        {/* Himalayan Mountain Peaks */}
        <path
          d="M4 18L16 6L24 14L32 8L44 18"
          stroke={accentColor}
          strokeWidth="1.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Gentle Organic Valley & Nest Curve */}
        <path
          d="M12 18C18 20.5 30 20.5 36 18"
          stroke="#A7B49B"
          strokeWidth="1.1"
          strokeLinecap="round"
        />
      </svg>

      {/* Main Brand Wordmark */}
      <span
        className={`font-serif font-semibold uppercase leading-none whitespace-nowrap ${scaleConfig.titleSize} ${scaleConfig.tracking}`}
        style={{ color: primaryColor }}
      >
        NATURE NEST
      </span>

      {/* Supporting Subtitle with Balanced Hairline Rules */}
      <div className="flex items-center justify-center w-full gap-1.5 sm:gap-2 mt-0.5">
        <span className="h-[1px] w-2 sm:w-4 bg-gradient-to-r from-transparent to-[#B99A62]/60" />
        <span
          className={`font-sans font-medium uppercase leading-none whitespace-nowrap ${scaleConfig.subSize} ${scaleConfig.subTracking}`}
          style={{ color: subtitleColor }}
        >
          RETREAT &middot; TAPOVAN, RISHIKESH
        </span>
        <span className="h-[1px] w-2 sm:w-4 bg-gradient-to-l from-transparent to-[#B99A62]/60" />
      </div>
    </div>
  );
}
