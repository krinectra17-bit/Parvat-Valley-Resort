import React from 'react';
import { HeartHandshake, Mountain, Sparkles, Wind } from 'lucide-react';

export default function YogaExperience({ onOpenBooking }) {
  return (
    <section id="yoga" className="py-16 sm:py-24 bg-warm-ivory text-dark-charcoal relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Left Column: Editorial Text & Values */}
          <div className="lg:col-span-6 text-left">
            <div className="inline-flex items-center gap-2 mb-2 sm:mb-3">
              <span className="h-px w-6 sm:w-8 bg-muted-gold" />
              <span className="text-[10px] sm:text-xs uppercase tracking-[0.25em] text-forest-green font-semibold">
                Yoga & Wellness
              </span>
              <span className="h-px w-6 sm:w-8 bg-muted-gold" />
            </div>

            <h2 className="font-serif text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-bold text-forest-dark tracking-tight leading-tight mb-4 sm:mb-5">
              Reconnect <span className="italic font-normal text-muted-gold">With Yourself.</span>
            </h2>

            <p className="text-dark-charcoal/85 text-sm sm:text-base md:text-lg leading-relaxed mb-6 font-light">
              A peaceful environment surrounded by nature, mountains and the calming atmosphere of Tapovan.
            </p>

            <p className="text-dark-charcoal/80 text-xs sm:text-sm leading-relaxed mb-7 font-light">
              Rishikesh has drawn seekers and travelers from across the globe for generations. At Nature Nest Retreat, 
              two dedicated yoga shalas provide tranquil, sheltered spaces where you can unfurl your mat, practice pranayama, 
              and experience moments of deep stillness amidst Himalayan greenery.
            </p>

            {/* 3 Pillars */}
            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-3.5 bg-sand-beige/30 p-3.5 rounded-xl border border-sand-beige/80">
                <div className="w-9 h-9 rounded-lg bg-forest-green text-warm-ivory flex items-center justify-center shrink-0">
                  <HeartHandshake className="w-4 h-4 text-muted-gold" />
                </div>
                <div>
                  <h4 className="font-serif text-base font-bold text-forest-dark">Two Dedicated Yoga Shalas</h4>
                  <p className="text-xs text-dark-charcoal/75 mt-0.5 font-light">
                    Spacious, serene practice halls designed specifically for mindful movement, meditation, and quiet reflection.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 bg-sand-beige/30 p-3.5 rounded-xl border border-sand-beige/80">
                <div className="w-9 h-9 rounded-lg bg-forest-green text-warm-ivory flex items-center justify-center shrink-0">
                  <Wind className="w-4 h-4 text-muted-gold" />
                </div>
                <div>
                  <h4 className="font-serif text-base font-bold text-forest-dark">Fresh Mountain Energy</h4>
                  <p className="text-xs text-dark-charcoal/75 mt-0.5 font-light">
                    Breathe pure alpine Himalayan valley air away from city congestion, listening to birdsong and mountain breezes.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 bg-sand-beige/30 p-3.5 rounded-xl border border-sand-beige/80">
                <div className="w-9 h-9 rounded-lg bg-forest-green text-warm-ivory flex items-center justify-center shrink-0">
                  <Sparkles className="w-4 h-4 text-muted-gold" />
                </div>
                <div>
                  <h4 className="font-serif text-base font-bold text-forest-dark">Tapovan Tranquillity</h4>
                  <p className="text-xs text-dark-charcoal/75 mt-0.5 font-light">
                    Situated in peaceful Tapovan, close to the sacred Ganga yet tucked into the quiet foothills.
                  </p>
                </div>
              </div>
            </div>

            <button
              onClick={() => onOpenBooking()}
              className="bg-forest-green hover:bg-forest-dark text-warm-ivory px-6 py-3.5 rounded-lg text-xs uppercase tracking-widest font-semibold transition-all shadow hover:shadow-md active:scale-95 touch-manipulation min-h-[44px] cursor-pointer"
            >
              Enquire About a Wellness Stay
            </button>
          </div>

          {/* Right Column: Editorial Visual Showcase */}
          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              {/* Outer Decorative Border */}
              <div className="hidden sm:block absolute -top-3 -right-3 sm:-top-4 sm:-right-4 w-full h-full border-2 border-sage/50 rounded-2xl pointer-events-none" />

              {/* Main Image */}
              <div className="relative z-10 rounded-xl sm:rounded-2xl overflow-hidden shadow-luxury bg-sand-beige">
                <img
                  src="/media/property/cottage-garden-mountain-view.jpg"
                  alt="Nature Nest Retreat grounds surrounded by peaceful forested mountain slopes in Tapovan Rishikesh"
                  className="w-full h-[280px] xs:h-[340px] sm:h-[420px] object-cover object-center"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-dark/85 via-transparent to-transparent" />
                
                <div className="absolute bottom-4 left-4 right-4 text-warm-ivory text-left">
                  <span className="text-[10px] uppercase tracking-widest text-muted-gold font-semibold block">
                    Two Yoga Shalas On-Site
                  </span>
                  <p className="font-serif text-lg sm:text-xl font-bold mt-0.5">
                    Surrounded by Himalayan Greenery
                  </p>
                </div>
              </div>

              {/* Small Detail Floating Card */}
              <div className="hidden sm:flex absolute -bottom-5 -left-5 z-20 bg-warm-ivory p-3.5 rounded-xl border border-muted-gold/40 shadow-xl items-center gap-3 max-w-xs text-left">
                <div className="w-9 h-9 rounded-full bg-forest-green flex items-center justify-center text-muted-gold shrink-0">
                  <Mountain className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-forest-green font-bold block">
                    Tapovan, Rishikesh
                  </span>
                  <span className="text-xs text-dark-charcoal/80 font-light block">
                    A peaceful space for your daily practice
                  </span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
