import React from 'react';
import { Clock, Baby, AlertCircle, ShieldCheck } from 'lucide-react';
import { RESORT_INFO } from '../data/resortData';

export default function PoliciesInfo() {
  return (
    <section id="policies" className="py-16 sm:py-20 bg-warm-ivory text-dark-charcoal relative border-t border-sand-beige/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 mb-2 sm:mb-3">
            <span className="h-px w-6 sm:w-8 bg-muted-gold" />
            <span className="text-[10px] sm:text-xs uppercase tracking-[0.25em] text-forest-green font-semibold">
              Guest Guidelines
            </span>
            <span className="h-px w-6 sm:w-8 bg-muted-gold" />
          </div>

          <h2 className="font-serif text-2xl xs:text-3xl sm:text-4xl font-bold text-forest-dark tracking-tight mb-3">
            Stay Information & <span className="italic font-normal text-muted-gold">Policies</span>
          </h2>

          <p className="text-xs sm:text-sm text-dark-charcoal/75 font-light leading-relaxed">
            Essential property policies and check-in details to help ensure a peaceful and seamless retreat in Tapovan.
          </p>
        </div>

        {/* 3 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 text-left">
          
          {/* Card 1: Check-in & Check-out */}
          <div className="bg-white p-6 sm:p-7 rounded-2xl border border-sand-beige shadow-sm flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-forest-green/10 flex items-center justify-center text-forest-green mb-4">
                <Clock className="w-5 h-5 text-forest-green" />
              </div>
              <h3 className="font-serif text-xl font-bold text-forest-dark mb-3">
                Check-in & Check-out
              </h3>
              
              <div className="space-y-3 text-xs sm:text-sm text-dark-charcoal/80">
                <div className="flex items-center justify-between pb-2 border-b border-sand-beige/60">
                  <span className="text-dark-charcoal/60">Check-in Time</span>
                  <span className="font-bold text-forest-dark font-serif text-base">{RESORT_INFO.timings.checkIn}</span>
                </div>
                <div className="flex items-center justify-between pb-2 border-b border-sand-beige/60">
                  <span className="text-dark-charcoal/60">Check-out Time</span>
                  <span className="font-bold text-forest-dark font-serif text-base">{RESORT_INFO.timings.checkOut}</span>
                </div>
                <p className="text-[11px] text-dark-charcoal/70 pt-1 leading-relaxed font-light">
                  <strong>Early Check-in / Late Check-out:</strong> {RESORT_INFO.timings.earlyCheckInLateCheckOut}
                </p>
              </div>
            </div>

            <div className="mt-5 pt-3 border-t border-sand-beige/60 flex items-center gap-1.5 text-[11px] text-forest-green font-medium">
              <ShieldCheck className="w-4 h-4 text-muted-gold shrink-0" />
              <span>Standard Hotel Timings</span>
            </div>
          </div>

          {/* Card 2: Child Policy */}
          <div className="bg-white p-6 sm:p-7 rounded-2xl border border-sand-beige shadow-sm flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-forest-green/10 flex items-center justify-center text-forest-green mb-4">
                <Baby className="w-5 h-5 text-forest-green" />
              </div>
              <h3 className="font-serif text-xl font-bold text-forest-dark mb-3">
                Child Policy
              </h3>
              
              <div className="space-y-2.5 text-xs sm:text-sm text-dark-charcoal/80">
                {RESORT_INFO.policies.childPolicy.map((item, idx) => (
                  <div key={idx} className="pb-2 border-b border-sand-beige/60">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-forest-dark">{item.age}</span>
                      <span className={`font-bold text-xs px-2 py-0.5 rounded ${
                        item.charge === 'FREE' ? 'bg-emerald-100 text-emerald-800' : 'bg-sand-beige/60 text-forest-dark'
                      }`}>
                        {item.charge}
                      </span>
                    </div>
                    <span className="text-[11px] text-dark-charcoal/60 block mt-0.5">{item.note}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 pt-3 border-t border-sand-beige/60 flex items-center gap-1.5 text-[11px] text-forest-green font-medium">
              <ShieldCheck className="w-4 h-4 text-muted-gold shrink-0" />
              <span>Family Friendly Retreat</span>
            </div>
          </div>

          {/* Card 3: Rate & Reservation Policy */}
          <div className="bg-white p-6 sm:p-7 rounded-2xl border border-sand-beige shadow-sm flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-forest-green/10 flex items-center justify-center text-forest-green mb-4">
                <AlertCircle className="w-5 h-5 text-forest-green" />
              </div>
              <h3 className="font-serif text-xl font-bold text-forest-dark mb-3">
                Rate & Season Policy
              </h3>
              
              <div className="space-y-2.5 text-xs sm:text-sm text-dark-charcoal/80">
                <p className="leading-relaxed font-light">
                  {RESORT_INFO.policies.ratePolicy}
                </p>
                <div className="p-3 bg-sand-beige/40 rounded-lg text-xs space-y-1">
                  <span className="font-semibold text-forest-dark block">Extra Adult Tariffs:</span>
                  <div className="flex justify-between text-dark-charcoal/70">
                    <span>EP (Room Only):</span>
                    <strong className="text-forest-green">₹{RESORT_INFO.policies.extraAdult.EP}</strong>
                  </div>
                  <div className="flex justify-between text-dark-charcoal/70">
                    <span>CP (Breakfast):</span>
                    <strong className="text-forest-green">₹{RESORT_INFO.policies.extraAdult.CP}</strong>
                  </div>
                  <div className="flex justify-between text-dark-charcoal/70">
                    <span>MAP (Breakfast + Dinner):</span>
                    <strong className="text-forest-green">₹{RESORT_INFO.policies.extraAdult.MAP}</strong>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-5 pt-3 border-t border-sand-beige/60 flex items-center gap-1.5 text-[11px] text-forest-green font-medium">
              <ShieldCheck className="w-4 h-4 text-muted-gold shrink-0" />
              <span>Transparent Property Tariffs</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
