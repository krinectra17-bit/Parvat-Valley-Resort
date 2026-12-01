import React from 'react';
import { Waves, HeartHandshake, Mountain, Utensils, Wifi, Zap } from 'lucide-react';
import { RESORT_FACILITIES } from '../data/resortData';

const iconMap = {
  Waves,
  HeartHandshake,
  Mountain,
  Utensils,
  Wifi,
  Zap,
};

// Facility authentic media pairings
const facilityImages = {
  pool: '/media/pool/pool-mountain-view.jpg',
  yoga: '/media/property/cottage-garden-mountain-view.jpg',
  views: '/media/rooms/room-mountain-cottage-balcony.jpg',
  dining: '/media/dining/restaurant-cafe-view.jpg',
};

export default function Facilities() {
  return (
    <section id="facilities" className="py-16 sm:py-24 bg-warm-ivory text-dark-charcoal relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 mb-2 sm:mb-3">
            <span className="h-px w-6 sm:w-8 bg-muted-gold" />
            <span className="text-[10px] sm:text-xs uppercase tracking-[0.25em] text-forest-green font-semibold">
              Facilities & Amenities
            </span>
            <span className="h-px w-6 sm:w-8 bg-muted-gold" />
          </div>

          <h2 className="font-serif text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-bold text-forest-dark tracking-tight mb-3 sm:mb-4">
            Experiences That <span className="italic font-normal text-muted-gold">Restore You.</span>
          </h2>

          <p className="text-sm sm:text-base md:text-lg text-dark-charcoal/80 font-light leading-relaxed">
            Thoughtfully curated retreat facilities designed to nurture peace, wellness, and comfort during your stay in Tapovan, Rishikesh.
          </p>
        </div>

        {/* Facilities Grid: 6 exact facilities */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 text-left">
          {RESORT_FACILITIES.map((facility) => {
            const IconComponent = iconMap[facility.icon] || Waves;
            const mediaImage = facilityImages[facility.id];

            return (
              <div
                key={facility.id}
                className="bg-white rounded-2xl overflow-hidden border border-sand-beige hover:border-muted-gold/80 transition-all duration-300 hover:shadow-luxury group flex flex-col justify-between"
              >
                {/* Visual Thumbnail (if authentic media is available) */}
                {mediaImage && (
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-sand-beige/40">
                    <img
                      src={mediaImage}
                      alt={facility.title}
                      className="w-full h-full object-cover object-center group-hover:scale-104 transition-transform duration-500 ease-out"
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <div className="absolute bottom-2.5 left-3 bg-forest-dark/90 px-2.5 py-1 rounded border border-muted-gold/30 text-warm-ivory text-[10px] uppercase tracking-wider font-semibold">
                      Authentic Facility
                    </div>
                  </div>
                )}

                <div className="p-6 flex-grow flex flex-col justify-between">
                  <div>
                    <div className="w-11 h-11 rounded-xl bg-sand-beige/40 border border-muted-gold/40 flex items-center justify-center text-forest-green mb-4 group-hover:bg-forest-green group-hover:text-warm-ivory transition-colors">
                      <IconComponent className="w-5 h-5 text-muted-gold group-hover:text-warm-ivory transition-colors" />
                    </div>

                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-forest-dark mb-2 group-hover:text-forest-green transition-colors">
                      {facility.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-dark-charcoal/75 leading-relaxed font-light">
                      {facility.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-3.5 border-t border-sand-beige/60 flex items-center justify-between text-[10px] font-semibold tracking-wider text-muted-gold uppercase">
                    <span>Verified Retreat Feature</span>
                    <span className="text-forest-green">&bull; Active</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
