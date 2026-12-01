import React from 'react';
import { MapPin, Phone, MessageSquare, Clock, Shield, Sparkles } from 'lucide-react';
import { RESORT_INFO, ROOM_CATEGORIES } from '../data/resortData';
import BrandLogo from './BrandLogo';

const currentYear = new Date().getFullYear();

export default function Footer({ onOpenBooking }) {
  return (
    <footer className="bg-forest-dark text-warm-ivory border-t border-muted-gold/25 pt-16 pb-28 sm:pb-12 text-left relative overflow-hidden">
      {/* Background Subtle Gradient */}
      <div className="absolute inset-0 bg-radial-gradient from-forest-green/20 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-white/10">
          
          {/* Brand & Identity (4 cols) */}
          <div className="lg:col-span-4">
            <div className="mb-5">
              <BrandLogo variant="light" size="md" className="!items-start !text-left" />
            </div>

            <p className="text-xs sm:text-sm text-sand-beige/80 leading-relaxed font-light mb-6">
              A boutique mountain retreat nestled in Tapovan, Rishikesh. 
              Surrounded by forested Himalayan slopes, our sanctuary offers serene cottages with private balconies, 
              an outdoor mountain-view swimming pool, two dedicated yoga shalas, and an open dining hall.
            </p>

            <div className="flex items-center gap-2 text-xs text-muted-gold">
              <Shield className="w-4 h-4" />
              <span>Direct Property Reservation Assurance</span>
            </div>
          </div>

          {/* Quick Links (2 cols) */}
          <div className="lg:col-span-2">
            <h4 className="font-serif text-lg font-bold text-warm-ivory mb-4 pb-1 border-b border-muted-gold/30 inline-block">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs uppercase tracking-wider text-sand-beige/80">
              <li>
                <a href="#hero" className="hover:text-muted-gold transition-colors">Home</a>
              </li>
              <li>
                <a href="#about" className="hover:text-muted-gold transition-colors">About Retreat</a>
              </li>
              <li>
                <a href="#stay" className="hover:text-muted-gold transition-colors">Accommodations</a>
              </li>
              <li>
                <a href="#pool" className="hover:text-muted-gold transition-colors">Mountain Pool</a>
              </li>
              <li>
                <a href="#yoga" className="hover:text-muted-gold transition-colors">Yoga & Wellness</a>
              </li>
              <li>
                <a href="#dining" className="hover:text-muted-gold transition-colors">Restaurant & Café</a>
              </li>
              <li>
                <a href="#facilities" className="hover:text-muted-gold transition-colors">Facilities</a>
              </li>
              <li>
                <a href="#experiences" className="hover:text-muted-gold transition-colors">Video Showcase</a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-muted-gold transition-colors">Gallery</a>
              </li>
              <li>
                <a href="#policies" className="hover:text-muted-gold transition-colors">Guest Policies</a>
              </li>
            </ul>
          </div>

          {/* Room Categories (3 cols) */}
          <div className="lg:col-span-3">
            <h4 className="font-serif text-lg font-bold text-warm-ivory mb-4 pb-1 border-b border-muted-gold/30 inline-block">
              Accommodations
            </h4>
            <ul className="space-y-3 text-xs text-sand-beige/80">
              {ROOM_CATEGORIES.map((room) => (
                <li key={room.id}>
                  <button
                    onClick={() => onOpenBooking(room.name)}
                    className="hover:text-muted-gold transition-colors text-left group cursor-pointer"
                  >
                    <strong className="block text-warm-ivory font-serif text-sm group-hover:text-muted-gold transition-colors">
                      {room.name}
                    </strong>
                    <span className="text-[11px] font-light text-sand-beige/70">
                      {room.badge} · from ₹{room.pricing.EP.toLocaleString('en-IN')}/nt
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details (3 cols) */}
          <div className="lg:col-span-3">
            <h4 className="font-serif text-lg font-bold text-warm-ivory mb-4 pb-1 border-b border-muted-gold/30 inline-block">
              Location & Contact
            </h4>
            <div className="space-y-3 text-xs text-sand-beige/80">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-muted-gold shrink-0 mt-0.5" />
                <span>Tapovan, Rishikesh, Uttarakhand 249192, India</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-muted-gold shrink-0" />
                <div>
                  <a href={`tel:${RESORT_INFO.contact.phonePrimaryRaw}`} className="hover:text-muted-gold block">
                    +91 96363 52306 (Primary)
                  </a>
                  <a href={`tel:${RESORT_INFO.contact.phoneSecondaryRaw}`} className="hover:text-muted-gold block text-[11px] text-sand-beige/70">
                    +91 91192 12306 (Alternate)
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <MessageSquare className="w-4 h-4 text-[#25D366] shrink-0" />
                <span>WhatsApp: +91 96363 52306</span>
              </div>
              <div className="flex items-center gap-2.5 pt-1">
                <Clock className="w-4 h-4 text-muted-gold shrink-0" />
                <span>Check-in: 02:00 PM | Check-out: 11:00 AM</span>
              </div>
            </div>

            <div className="mt-5">
              <button
                onClick={() => onOpenBooking()}
                className="w-full bg-forest-green hover:bg-forest-dark border border-muted-gold/40 text-warm-ivory py-2.5 px-3 rounded-lg text-xs uppercase tracking-wider font-semibold flex items-center justify-center gap-2 transition-colors min-h-[44px] cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-muted-gold" />
                <span>Book Direct Stay</span>
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-sand-beige/60 gap-4">
          <p>© {currentYear} Nature Nest Retreat, Tapovan, Rishikesh. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            <span>A Return to Yourself · Tapovan, Rishikesh</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
