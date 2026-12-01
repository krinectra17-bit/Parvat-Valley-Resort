import React, { useState } from 'react';
import { Waves, Mountain, Sun, Calendar, Play, Image } from 'lucide-react';

export default function PoolExperience({ onOpenBooking }) {
  const [showVideo, setShowVideo] = useState(false);

  return (
    <section id="pool" className="py-16 sm:py-24 bg-forest-dark text-warm-ivory relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 mb-2 sm:mb-3">
            <span className="h-px w-6 sm:w-8 bg-muted-gold" />
            <span className="text-[10px] sm:text-xs uppercase tracking-[0.25em] text-sand-beige font-semibold">
              Mountain View Swimming Pool
            </span>
            <span className="h-px w-6 sm:w-8 bg-muted-gold" />
          </div>

          <h2 className="font-serif text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-bold text-warm-ivory tracking-tight mb-3 sm:mb-4">
            Moments Above <span className="italic font-normal text-muted-gold">the Ordinary.</span>
          </h2>

          <p className="text-sm sm:text-base md:text-lg text-sand-beige/90 font-light leading-relaxed">
            Immerse yourself in clean mountain air and crystalline waters, framed by towering forested Himalayan ridges in Tapovan, Rishikesh.
          </p>
        </div>

        {/* Feature Cinematic Media Showcase */}
        <div className="relative rounded-2xl overflow-hidden border border-muted-gold/40 shadow-2xl group bg-[#0d221b]">
          
          {showVideo ? (
            /* Native 9:16 Portrait Theater Box so pool video stays 100% crisp without stretching */
            <div className="relative py-14 sm:py-16 px-4 flex flex-col items-center justify-center bg-[#0d221b]">
              {/* Top Controls */}
              <div className="absolute top-3 sm:top-5 left-3 sm:left-6 right-3 sm:right-6 flex items-center justify-between z-10">
                <div className="bg-forest-dark px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full border border-muted-gold/40 text-warm-ivory text-[10px] sm:text-xs flex items-center gap-1.5 sm:gap-2 shadow">
                  <Waves className="w-3.5 h-3.5 text-muted-gold" />
                  <span className="font-medium tracking-wide">Outdoor Pool & Mountain Ridge</span>
                </div>

                <button
                  onClick={() => setShowVideo(false)}
                  className="bg-forest-dark hover:bg-forest-green text-warm-ivory text-[10px] sm:text-xs px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full border border-muted-gold/40 flex items-center gap-1.5 transition-colors cursor-pointer shadow min-h-[36px]"
                  aria-label="View High-Res Photo"
                >
                  <Image className="w-3.5 h-3.5 text-muted-gold" />
                  <span>View Photo</span>
                </button>
              </div>

              <div className="w-full max-w-[300px] sm:max-w-[340px] aspect-[9/16] rounded-xl overflow-hidden shadow-2xl border border-muted-gold/40 bg-black">
                <video
                  src="/media/videos/pool-experience.mp4"
                  poster="/media/pool/pool-mountain-view.jpg"
                  preload="metadata"
                  autoPlay
                  controls
                  playsInline
                  className="w-full h-full object-contain bg-black"
                />
              </div>
            </div>
          ) : (
            <div className="relative aspect-[4/3] xs:aspect-[16/10] sm:aspect-[16/9] lg:aspect-[21/9] max-h-[580px] w-full overflow-hidden">
              <img
                src="/media/pool/pool-mountain-view.jpg"
                alt="Scenic mountain view swimming pool at Nature Nest Retreat Tapovan Rishikesh"
                className="w-full h-full object-cover object-[center_45%] group-hover:scale-102 transition-transform duration-700 ease-out"
                loading="lazy"
                decoding="async"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-forest-dark/95 via-forest-dark/25 to-black/35 pointer-events-none" />

              {/* Overlaid Badge & Media Switcher */}
              <div className="absolute top-3 sm:top-5 left-3 sm:left-6 right-3 sm:right-6 flex items-center justify-between pointer-events-auto">
                <div className="bg-forest-dark/90 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full border border-muted-gold/40 text-warm-ivory text-[10px] sm:text-xs flex items-center gap-1.5 sm:gap-2 shadow">
                  <Waves className="w-3.5 h-3.5 text-muted-gold" />
                  <span className="font-medium tracking-wide">Outdoor Pool & Mountain Ridge</span>
                </div>

                <button
                  onClick={() => setShowVideo(true)}
                  className="bg-forest-dark/90 hover:bg-forest-green text-warm-ivory text-[10px] sm:text-xs px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full border border-muted-gold/40 flex items-center gap-1.5 transition-colors cursor-pointer shadow min-h-[36px]"
                  aria-label="Watch Authentic Pool Video"
                >
                  <Play className="w-3.5 h-3.5 text-muted-gold fill-muted-gold" />
                  <span>Watch Video</span>
                </button>
              </div>

              {/* Bottom Caption Overlay */}
              <div className="absolute bottom-3 sm:bottom-7 left-3 sm:left-7 right-3 sm:right-7 flex flex-col md:flex-row items-start md:items-end justify-between gap-3 sm:gap-4 pointer-events-auto">
                <div className="max-w-xl text-left">
                  <span className="text-[10px] sm:text-xs uppercase tracking-widest text-muted-gold font-semibold">
                    Tapovan Foothills
                  </span>
                  <p className="text-xs sm:text-sm md:text-base text-warm-ivory/95 mt-0.5 sm:mt-1 font-light leading-snug">
                    Unwind in refreshing mountain water with the serene forest slopes of Rishikesh stretching before you.
                  </p>
                </div>

                <button
                  onClick={() => onOpenBooking()}
                  className="w-full sm:w-auto bg-muted-gold hover:bg-gold-light text-forest-dark font-semibold text-xs uppercase tracking-widest px-5 py-3 rounded-lg shadow-lg transition-all active:scale-95 shrink-0 flex items-center justify-center gap-2 touch-manipulation min-h-[44px] cursor-pointer"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Book Poolside Stay</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* 3 Experience Highlights Under Pool */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mt-8 sm:mt-10">
          <div className="bg-forest-green/50 border border-muted-gold/25 rounded-xl p-5 sm:p-6 text-left hover:border-muted-gold/50 transition-colors">
            <div className="w-10 h-10 rounded-lg bg-forest-dark flex items-center justify-center text-muted-gold mb-3.5 border border-muted-gold/30">
              <Mountain className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-lg sm:text-xl font-bold text-warm-ivory mb-1.5">Forested Hill Vantage</h3>
            <p className="text-xs sm:text-sm text-sand-beige/80 leading-relaxed font-light">
              Enjoy unobstructed views of lush deodar and pine-covered Himalayan ridges right from the water’s edge.
            </p>
          </div>

          <div className="bg-forest-green/50 border border-muted-gold/25 rounded-xl p-5 sm:p-6 text-left hover:border-muted-gold/50 transition-colors">
            <div className="w-10 h-10 rounded-lg bg-forest-dark flex items-center justify-center text-muted-gold mb-3.5 border border-muted-gold/30">
              <Sun className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-lg sm:text-xl font-bold text-warm-ivory mb-1.5">Twilight Sky Panoramas</h3>
            <p className="text-xs sm:text-sm text-sand-beige/80 leading-relaxed font-light">
              Golden-hour skies illuminate the valley as day turns into cool, refreshing Himalayan evening twilight.
            </p>
          </div>

          <div className="bg-forest-green/50 border border-muted-gold/25 rounded-xl p-5 sm:p-6 text-left hover:border-muted-gold/50 transition-colors">
            <div className="w-10 h-10 rounded-lg bg-forest-dark flex items-center justify-center text-muted-gold mb-3.5 border border-muted-gold/30">
              <Waves className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-lg sm:text-xl font-bold text-warm-ivory mb-1.5">Shallow Lounge Section</h3>
            <p className="text-xs sm:text-sm text-sand-beige/80 leading-relaxed font-light">
              Features a relaxed stepped shallow area perfect for cooling down, wading, and relaxing under the sun.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
