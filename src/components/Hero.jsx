import React from 'react';
import { Calendar, Compass, ChevronDown, Play } from 'lucide-react';

export default function Hero({ onOpenBooking }) {
  return (
    <section
      id="hero"
      className="relative min-h-[94svh] sm:min-h-screen flex flex-col justify-between pt-24 sm:pt-36 pb-8 sm:pb-12 overflow-hidden bg-forest-dark"
    >
      {/* Background Media - Crisp Authentic Pool & Himalayan Mountain Photography */}
      <div className="absolute inset-0 z-0">
        <img
          src="/media/pool/pool-mountain-view.jpg"
          alt="Nature Nest Retreat Tapovan Rishikesh with swimming pool and mountain views"
          className="w-full h-full object-cover object-[center_45%]"
          loading="eager"
          fetchPriority="high"
        />

        {/* Balanced readability gradient preserving crisp mountain sky & pool tones */}
        <div className="absolute inset-0 bg-gradient-to-b from-forest-dark/80 via-forest-dark/45 to-forest-dark/85" />
      </div>

      {/* Main Spacious Hero Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-grow flex items-center justify-center text-center my-auto">
        <div className="w-full max-w-3xl mx-auto flex flex-col items-center">
          
          {/* Eyebrow Label */}
          <div className="inline-flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
            <span className="h-[1px] w-4 sm:w-8 bg-muted-gold/80" />
            <span className="text-[9px] xs:text-[10px] sm:text-xs font-semibold tracking-[0.25em] sm:tracking-[0.32em] text-warm-ivory uppercase">
              A BOUTIQUE MOUNTAIN RETREAT &middot; TAPOVAN, RISHIKESH
            </span>
            <span className="h-[1px] w-4 sm:w-8 bg-muted-gold/80" />
          </div>

          {/* Main Heading: A Return to Yourself. */}
          <h1 className="text-center tracking-tight mb-4 sm:mb-6 drop-shadow-md">
            <span className="block font-serif font-light text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-warm-ivory/95 tracking-wide mb-1 sm:mb-2">
              A Return
            </span>
            <span className="block font-serif italic font-normal text-4xl xs:text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-sand-beige leading-[1.08]">
              to Yourself.
            </span>
          </h1>

          {/* Supporting Text */}
          <p className="text-xs xs:text-sm sm:text-base md:text-lg text-warm-ivory/90 leading-relaxed font-light max-w-xs sm:max-w-lg md:max-w-xl mx-auto mb-6 sm:mb-9 drop-shadow px-2">
            Find your perfect balance of comfort, nature and tranquillity at Nature Nest Retreat, Tapovan, Rishikesh.
          </p>

          {/* Refined CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-5 w-full sm:w-auto px-2 sm:px-0 max-w-xs sm:max-w-none mx-auto">
            <a
              href="#stay"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-muted-gold hover:bg-gold-light text-forest-dark font-semibold text-xs sm:text-sm uppercase tracking-[0.2em] px-7 py-3.5 sm:py-4 rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 active:scale-95 touch-manipulation min-h-[48px] cursor-pointer"
            >
              <Compass className="w-4 h-4 text-forest-dark" />
              <span>EXPLORE OUR STAY</span>
            </a>

            <button
              onClick={() => onOpenBooking()}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-forest-dark/75 hover:bg-forest-dark/95 text-warm-ivory border border-warm-ivory/60 hover:border-warm-ivory text-xs sm:text-sm uppercase tracking-[0.2em] px-7 py-3.5 sm:py-4 rounded-lg transition-all duration-200 active:scale-95 touch-manipulation min-h-[48px] cursor-pointer"
            >
              <Calendar className="w-4 h-4 text-muted-gold" />
              <span>BOOK YOUR STAY</span>
            </button>
          </div>

        </div>
      </div>

      {/* Bottom Controls: Watch Retreat Video Link & Scroll Indicator */}
      <div className="relative z-10 w-full flex items-center justify-between px-4 sm:px-8 mt-4 sm:mt-6">
        <a
          href="#experiences"
          className="bg-forest-dark/80 hover:bg-forest-green text-warm-ivory/90 hover:text-muted-gold px-3 py-2 rounded-full border border-muted-gold/30 transition-colors text-xs flex items-center gap-1.5 focus:outline-none min-h-[38px]"
          aria-label="Watch Retreat Video Tours"
        >
          <Play className="w-3.5 h-3.5 text-muted-gold fill-muted-gold" />
          <span className="text-[10px] uppercase tracking-wider hidden sm:inline">
            Watch Retreat Tours
          </span>
        </a>

        {/* Center Scroll Indicator */}
        <a
          href="#about"
          className="flex flex-col items-center text-warm-ivory/80 hover:text-muted-gold transition-colors focus:outline-none group mx-auto"
          aria-label="Scroll down to explore retreat"
        >
          <span className="text-[8px] sm:text-[9px] uppercase tracking-[0.3em] font-medium mb-1 opacity-80 group-hover:opacity-100">
            Scroll to explore
          </span>
          <ChevronDown className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-muted-gold" />
        </a>

        {/* Spacer for symmetry on desktop */}
        <div className="w-28 hidden sm:block" />
      </div>
    </section>
  );
}
