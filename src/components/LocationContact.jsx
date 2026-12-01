import React from 'react';
import { MapPin, Phone, MessageSquare, Clock, Navigation, ExternalLink } from 'lucide-react';
import { RESORT_INFO } from '../data/resortData';
import BrandLogo from './BrandLogo';

export default function LocationContact({ onOpenBooking }) {
  return (
    <section id="contact" className="py-20 sm:py-28 bg-[#FAF7F2] text-dark-charcoal relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="h-px w-8 bg-muted-gold" />
            <span className="text-xs uppercase tracking-[0.25em] text-forest-green font-semibold">
              Location & Contact
            </span>
            <span className="h-px w-8 bg-muted-gold" />
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-forest-dark tracking-tight mb-4">
            Your Retreat <span className="italic font-normal text-muted-gold">Awaits.</span>
          </h2>

          <p className="text-base sm:text-lg text-dark-charcoal/80 font-light leading-relaxed">
            Conveniently situated in Tapovan, Rishikesh, nestled amidst peaceful green Himalayan hillsides. 
            Reach out directly for room reservations, retreat group bookings, or travel directions.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Contact Details Card (5 cols) */}
          <div className="lg:col-span-5 bg-warm-ivory rounded-2xl p-7 sm:p-8 border border-sand-beige/90 shadow-luxury flex flex-col justify-between text-left">
            <div>
              <div className="pb-6 border-b border-sand-beige mb-6">
                <BrandLogo variant="dark" size="sm" className="!items-start !text-left" />
              </div>

              {/* Information List */}
              <div className="space-y-6">
                {/* Address */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-sand-beige/50 border border-muted-gold/30 flex items-center justify-center text-forest-green shrink-0 mt-0.5">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs uppercase tracking-wider text-forest-green font-bold">
                      Retreat Address
                    </h4>
                    <p className="text-sm text-dark-charcoal/90 mt-1 leading-relaxed">
                      Tapovan, Rishikesh,<br />
                      Uttarakhand 249192, India.
                    </p>
                  </div>
                </div>

                {/* Telephone & WhatsApp */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-sand-beige/50 border border-muted-gold/30 flex items-center justify-center text-forest-green shrink-0 mt-0.5">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs uppercase tracking-wider text-forest-green font-bold">
                      Direct Telephone & WhatsApp
                    </h4>
                    <div className="mt-1 space-y-1">
                      <p className="text-sm font-semibold text-forest-dark">
                        <a
                          href={`tel:${RESORT_INFO.contact.phonePrimaryRaw}`}
                          className="hover:text-muted-gold transition-colors inline-block mr-3"
                        >
                          +91 96363 52306
                        </a>
                        <span className="text-[11px] text-muted-gold font-normal">(Primary WhatsApp)</span>
                      </p>
                      <p className="text-sm font-semibold text-forest-dark">
                        <a
                          href={`tel:${RESORT_INFO.contact.phoneSecondaryRaw}`}
                          className="hover:text-muted-gold transition-colors inline-block mr-3"
                        >
                          +91 91192 12306
                        </a>
                        <span className="text-[11px] text-muted-gold font-normal">(Direct Line)</span>
                      </p>
                    </div>
                    <p className="text-xs text-dark-charcoal/60 mt-1.5">
                      Available daily for voice calls, queries & instant WhatsApp support
                    </p>
                  </div>
                </div>

                {/* Timings */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-sand-beige/50 border border-muted-gold/30 flex items-center justify-center text-forest-green shrink-0 mt-0.5">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs uppercase tracking-wider text-forest-green font-bold">
                      Check-in / Check-out Timings
                    </h4>
                    <div className="flex items-center gap-6 mt-1 text-sm text-dark-charcoal/90">
                      <div>
                        <span className="text-xs text-dark-charcoal/60 block">Check-in</span>
                        <span className="font-semibold text-forest-dark">{RESORT_INFO.timings.checkIn}</span>
                      </div>
                      <div>
                        <span className="text-xs text-dark-charcoal/60 block">Check-out</span>
                        <span className="font-semibold text-forest-dark">{RESORT_INFO.timings.checkOut}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="pt-6 sm:pt-8 border-t border-sand-beige mt-6 sm:mt-8 space-y-3">
              <button
                onClick={() => onOpenBooking()}
                className="w-full bg-forest-green hover:bg-forest-dark text-warm-ivory py-3.5 px-4 rounded-xl text-xs uppercase tracking-widest font-semibold flex items-center justify-center gap-2 transition-all active:scale-95 shadow min-h-[48px] touch-manipulation cursor-pointer"
              >
                <MessageSquare className="w-4 h-4 text-muted-gold" />
                <span>Enquire via WhatsApp</span>
              </button>

              <div className="grid grid-cols-1 xs:grid-cols-2 gap-2.5 sm:gap-3">
                <a
                  href={`tel:${RESORT_INFO.contact.phonePrimaryRaw}`}
                  className="bg-sand-beige hover:bg-sand-beige/80 text-forest-dark py-2.5 px-3 rounded-lg text-xs uppercase tracking-wider font-semibold flex items-center justify-center gap-1.5 transition-colors border border-muted-gold/40 min-h-[44px] touch-manipulation active:scale-95"
                >
                  <Phone className="w-3.5 h-3.5 text-forest-green" />
                  <span>Call Primary</span>
                </a>

                <a
                  href={RESORT_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-sand-beige hover:bg-sand-beige/80 text-forest-dark py-2.5 px-3 rounded-lg text-xs uppercase tracking-wider font-semibold flex items-center justify-center gap-1.5 transition-colors border border-muted-gold/40 min-h-[44px] touch-manipulation active:scale-95"
                >
                  <Navigation className="w-3.5 h-3.5 text-forest-green" />
                  <span>Google Maps</span>
                </a>
              </div>
            </div>

          </div>

          {/* Interactive Map View (7 cols) */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="bg-white rounded-2xl overflow-hidden border border-sand-beige shadow-luxury flex-grow flex flex-col">
              {/* Map Top Bar */}
              <div className="p-3.5 sm:p-4 bg-warm-ivory border-b border-sand-beige flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-forest-green shrink-0" />
                  <span className="text-[11px] sm:text-xs font-semibold text-forest-dark uppercase tracking-wider truncate">
                    Tapovan, Rishikesh, Uttarakhand
                  </span>
                </div>
                <a
                  href={RESORT_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-forest-green hover:text-muted-gold inline-flex items-center gap-1 shrink-0 ml-2"
                >
                  <span>Open in App</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              {/* Map Iframe */}
              <div className="relative w-full h-[260px] xs:h-[300px] sm:h-[400px] flex-grow bg-sand-beige/30">
                <iframe
                  title="Nature Nest Retreat Location Map"
                  src={RESORT_INFO.googleMapsEmbed}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full"
                />
              </div>

              {/* Driving Note */}
              <div className="p-4 bg-warm-ivory text-xs text-dark-charcoal/75 text-left border-t border-sand-beige">
                <strong>Arrival Note:</strong> Conveniently located in Tapovan, Rishikesh. Easily reachable from Laxman Jhula Road, Rishikesh Railway Station (approx. 5 km), and Dehradun Jolly Grant Airport (approx. 21 km). On-site guest parking is available.
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
