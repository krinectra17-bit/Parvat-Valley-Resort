import React from 'react';
import { Utensils, Coffee, Sun } from 'lucide-react';

export default function DiningExperience({ onOpenBooking }) {
  return (
    <section id="dining" className="py-16 sm:py-24 bg-[#FAF7F2] text-dark-charcoal relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 mb-2 sm:mb-3">
            <span className="h-px w-6 sm:w-8 bg-muted-gold" />
            <span className="text-[10px] sm:text-xs uppercase tracking-[0.25em] text-forest-green font-semibold">
              Restaurant & Café
            </span>
            <span className="h-px w-6 sm:w-8 bg-muted-gold" />
          </div>

          <h2 className="font-serif text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-bold text-forest-dark tracking-tight mb-3 sm:mb-4">
            A Taste of <span className="italic font-normal text-muted-gold">Togetherness.</span>
          </h2>

          <p className="text-sm sm:text-base md:text-lg text-dark-charcoal/80 font-light leading-relaxed">
            Gather in our bright, sunlit dining hall surrounded by panoramic mountain views. Enjoy fresh meals, 
            warm conversations, and comforting mountain beverages in a relaxed setting.
          </p>
        </div>

        {/* Dual Asymmetrical Photography Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Main Landscape Shot (7 cols) */}
          <div className="lg:col-span-7">
            <div className="relative rounded-2xl overflow-hidden shadow-luxury border border-sand-beige group bg-warm-ivory">
              <img
                src="/media/dining/restaurant-cafe-view.jpg"
                alt="Restaurant and Café dining hall with mountain views at Nature Nest Retreat Tapovan Rishikesh"
                className="w-full h-[280px] xs:h-[340px] sm:h-[440px] object-cover object-center group-hover:scale-102 transition-transform duration-700 ease-out"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-dark/85 via-transparent to-transparent pointer-events-none" />
              
              <div className="absolute bottom-4 left-4 right-4 text-warm-ivory text-left flex items-center justify-between">
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-muted-gold font-semibold block">
                    Authentic Dining Hall
                  </span>
                  <p className="font-serif text-base sm:text-lg font-bold mt-0.5">
                    Floor-to-Ceiling Mountain Windows
                  </p>
                </div>
                <span className="text-[10px] bg-forest-dark/80 px-2.5 py-1 rounded border border-muted-gold/40 text-sand-beige uppercase tracking-wider font-medium">
                  On-Site Dining
                </span>
              </div>
            </div>
          </div>

          {/* Secondary Detail Shot & Copy (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6 text-left">
            <div className="relative rounded-2xl overflow-hidden shadow-luxury border border-sand-beige group bg-warm-ivory">
              <img
                src="/media/dining/restaurant-cafe-seating.jpg"
                alt="Plush armchairs and dining table arrangement at Nature Nest Retreat Café"
                className="w-full h-[200px] xs:h-[230px] sm:h-[260px] object-cover object-center group-hover:scale-102 transition-transform duration-700 ease-out"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-dark/70 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-3 left-4 text-warm-ivory">
                <span className="text-[9px] uppercase tracking-wider text-muted-gold font-semibold block">
                  Intimate Seating
                </span>
                <span className="text-xs sm:text-sm font-medium">Comfortable Banquettes & Armchairs</span>
              </div>
            </div>

            {/* Feature Cards */}
            <div className="space-y-3">
              <div className="flex items-start gap-3 bg-warm-ivory p-3.5 rounded-xl border border-sand-beige/80">
                <div className="w-8 h-8 rounded-lg bg-forest-green/10 flex items-center justify-center text-forest-green shrink-0 mt-0.5">
                  <Sun className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-serif text-sm font-bold text-forest-dark">Natural Daylight & Mountain Vistas</h4>
                  <p className="text-xs text-dark-charcoal/70 mt-0.5 font-light">
                    Large glass windows flood the dining hall with natural light and scenic views of the surrounding hills.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 bg-warm-ivory p-3.5 rounded-xl border border-sand-beige/80">
                <div className="w-8 h-8 rounded-lg bg-forest-green/10 flex items-center justify-center text-forest-green shrink-0 mt-0.5">
                  <Coffee className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-serif text-sm font-bold text-forest-dark">Flexible Meal Plans Available</h4>
                  <p className="text-xs text-dark-charcoal/70 mt-0.5 font-light">
                    Choose from EP (Room Only), CP (Breakfast Included), or MAP (Breakfast & Dinner Included) with any room.
                  </p>
                </div>
              </div>
            </div>

            <button
              onClick={() => onOpenBooking()}
              className="w-full bg-forest-green hover:bg-forest-dark text-warm-ivory py-3 px-4 rounded-xl text-xs uppercase tracking-widest font-semibold transition-all shadow hover:shadow-md cursor-pointer active:scale-95 touch-manipulation min-h-[44px] flex items-center justify-center gap-2"
            >
              <Utensils className="w-3.5 h-3.5 text-muted-gold" />
              <span>Book Stay with Meal Plan</span>
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
