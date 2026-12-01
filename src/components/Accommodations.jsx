import React, { useState } from 'react';
import { Check, Calendar, Users, Coffee, Utensils, BedDouble } from 'lucide-react';
import { ROOM_CATEGORIES, MEAL_PLANS, RESORT_INFO } from '../data/resortData';

export default function Accommodations({ onOpenBooking }) {
  // Track selected meal plan per room card (defaults to CP: Room + Breakfast)
  const [selectedPlans, setSelectedPlans] = useState({
    'garden-serenity-room': 'CP',
    'mountain-view-cottage': 'CP',
    'family-retreat-room': 'CP',
    'family-harmony-room': 'CP',
  });

  const handlePlanChange = (roomId, planCode) => {
    setSelectedPlans((prev) => ({
      ...prev,
      [roomId]: planCode,
    }));
  };

  return (
    <section id="stay" className="py-16 sm:py-24 bg-[#F5EFE6] text-dark-charcoal relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 mb-2 sm:mb-3">
            <span className="h-px w-6 sm:w-8 bg-muted-gold" />
            <span className="text-[10px] sm:text-xs uppercase tracking-[0.25em] text-forest-green font-semibold">
              Boutique Accommodations
            </span>
            <span className="h-px w-6 sm:w-8 bg-muted-gold" />
          </div>

          <h2 className="font-serif text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-bold text-forest-dark tracking-tight mb-3 sm:mb-4">
            Sanctuaries in the Hills
          </h2>

          <p className="text-sm sm:text-base md:text-lg text-dark-charcoal/80 font-light leading-relaxed">
            Every room at Nature Nest Retreat features a private balcony overlooking serene gardens and forested Himalayan peaks. 
            Choose your preferred room category and meal plan below.
          </p>

          {/* Transparent Meal Plan Legend */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2 sm:gap-4 text-xs">
            <div className="bg-warm-ivory border border-sand-beige px-3 py-1.5 rounded-lg shadow-sm flex items-center gap-2">
              <span className="font-bold text-forest-green">EP:</span>
              <span className="text-dark-charcoal/80">Room Only</span>
            </div>
            <div className="bg-warm-ivory border border-sand-beige px-3 py-1.5 rounded-lg shadow-sm flex items-center gap-2">
              <Coffee className="w-3.5 h-3.5 text-muted-gold" />
              <span className="font-bold text-forest-green">CP:</span>
              <span className="text-dark-charcoal/80">Room + Breakfast</span>
            </div>
            <div className="bg-warm-ivory border border-sand-beige px-3 py-1.5 rounded-lg shadow-sm flex items-center gap-2">
              <Utensils className="w-3.5 h-3.5 text-muted-gold" />
              <span className="font-bold text-forest-green">MAP:</span>
              <span className="text-dark-charcoal/80">Room + Breakfast + Dinner</span>
            </div>
          </div>
        </div>

        {/* Accommodation Cards Grid: 2 columns on lg, 1 column on mobile/tablet */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {ROOM_CATEGORIES.map((room) => {
            const currentPlan = selectedPlans[room.id] || 'CP';
            const currentPrice = room.pricing[currentPlan];

            return (
              <div
                key={room.id}
                className="flex flex-col bg-warm-ivory rounded-2xl overflow-hidden border border-sand-beige/90 shadow-luxury hover:shadow-luxury-hover transition-all duration-300 group"
              >
                {/* Image Container with Visual Badges */}
                <div className="relative aspect-[16/10] overflow-hidden bg-sand-beige/40">
                  <img
                    src={room.image}
                    alt={room.imageAlt}
                    className="w-full h-full object-cover object-center group-hover:scale-104 transition-transform duration-700 ease-out"
                    loading="lazy"
                  />
                  
                  {/* Top Badges */}
                  <div className="absolute top-3 left-3 flex flex-wrap gap-2">
                    <span className="bg-forest-dark/90 border border-muted-gold/40 px-3 py-1 rounded text-warm-ivory text-[10px] sm:text-xs uppercase tracking-wider font-semibold">
                      {room.badge}
                    </span>
                  </div>

                  {/* Bottom Capacity & View Ribbon */}
                  <div className="absolute bottom-3 left-3 right-3 bg-forest-dark/90 px-3.5 py-2 rounded-lg border border-muted-gold/30 text-warm-ivory flex items-center justify-between text-xs">
                    <div className="flex items-center gap-1.5 text-sand-beige">
                      <BedDouble className="w-3.5 h-3.5 text-muted-gold" />
                      <span>{room.view}</span>
                    </div>
                    <div className="flex items-center gap-1 text-warm-ivory font-medium">
                      <Users className="w-3.5 h-3.5 text-muted-gold" />
                      <span>{room.capacity}</span>
                    </div>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 sm:p-7 flex flex-col flex-grow justify-between text-left">
                  <div>
                    {/* Room Name & Description */}
                    <div className="mb-4">
                      <h3 className="font-serif text-2xl sm:text-3xl font-bold text-forest-dark group-hover:text-forest-green transition-colors">
                        {room.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-dark-charcoal/80 leading-relaxed mt-2 font-light">
                        {room.description}
                      </p>
                    </div>

                    {/* Interactive Meal Plan Selector */}
                    <div className="my-5 p-3.5 bg-[#EFE8DC]/60 rounded-xl border border-sand-beige">
                      <div className="flex items-center justify-between mb-2.5">
                        <span className="text-[11px] uppercase tracking-wider font-semibold text-forest-dark">
                          Select Meal Plan
                        </span>
                        <span className="text-[10px] text-muted-gold font-medium uppercase tracking-wider">
                          Instant Price Update
                        </span>
                      </div>

                      {/* 3 Meal Plan Buttons */}
                      <div className="grid grid-cols-3 gap-2">
                        {['EP', 'CP', 'MAP'].map((code) => {
                          const isSelected = currentPlan === code;
                          const price = room.pricing[code];
                          const planInfo = MEAL_PLANS[code];

                          return (
                            <button
                              key={code}
                              type="button"
                              onClick={() => handlePlanChange(room.id, code)}
                              className={`p-2.5 rounded-lg border text-center transition-all cursor-pointer ${
                                isSelected
                                  ? 'bg-forest-green text-warm-ivory border-forest-green shadow-sm ring-1 ring-forest-green'
                                  : 'bg-warm-ivory text-dark-charcoal border-sand-beige hover:border-muted-gold/60'
                              }`}
                            >
                              <div className="font-bold text-xs">{code}</div>
                              <div className={`text-[9px] ${isSelected ? 'text-sand-beige' : 'text-dark-charcoal/70'}`}>
                                {planInfo.short}
                              </div>
                              <div className={`text-xs font-semibold mt-1 ${isSelected ? 'text-muted-gold' : 'text-forest-dark'}`}>
                                ₹{price.toLocaleString('en-IN')}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Active Price Summary Row */}
                    <div className="flex items-baseline justify-between pb-4 mb-4 border-b border-sand-beige/80">
                      <div>
                        <span className="text-[10px] uppercase tracking-wider text-dark-charcoal/60 block">
                          Selected Tariff ({MEAL_PLANS[currentPlan].short})
                        </span>
                        <div className="flex items-baseline gap-1.5 mt-0.5">
                          <span className="font-serif text-3xl sm:text-4xl font-bold text-forest-dark">
                            ₹{currentPrice.toLocaleString('en-IN')}
                          </span>
                          <span className="text-xs text-dark-charcoal/70 font-light">/ night</span>
                        </div>
                      </div>

                      <div className="text-right">
                        <span className="text-[10px] text-dark-charcoal/60 block">Extra Adult</span>
                        <span className="text-xs font-semibold text-forest-green">
                          +₹{room.extraAdultPricing[currentPlan].toLocaleString('en-IN')} / night
                        </span>
                      </div>
                    </div>

                    {/* Verified Amenities */}
                    <div className="space-y-2 mb-6">
                      <p className="text-[10px] uppercase tracking-wider text-forest-green font-bold">
                        Room Inclusions & Amenities
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {room.features.map((feature, idx) => (
                          <div key={idx} className="flex items-start gap-2">
                            <Check className="w-3.5 h-3.5 text-muted-gold shrink-0 mt-0.5" />
                            <span className="text-xs text-dark-charcoal/85 leading-snug">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Book This Room Action */}
                  <div className="pt-2">
                    <button
                      onClick={() => onOpenBooking(room.name, currentPlan)}
                      className="w-full bg-forest-green hover:bg-forest-dark text-warm-ivory py-3.5 px-4 rounded-xl font-semibold text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-all active:scale-95 touch-manipulation min-h-[44px] shadow hover:shadow-md cursor-pointer"
                    >
                      <Calendar className="w-4 h-4 text-muted-gold" />
                      <span>Book This Room &middot; {currentPlan} (₹{currentPrice.toLocaleString('en-IN')})</span>
                    </button>
                    <p className="text-[10px] text-center text-dark-charcoal/60 mt-2">
                      Direct WhatsApp Enquiry with Resort Desk &middot; No Advance Payment Here
                    </p>
                  </div>

                </div>
              </div>
            );
          })}
        </div>

        {/* Extra Adult Policy Strip */}
        <div className="mt-12 bg-warm-ivory rounded-xl p-5 sm:p-6 border border-muted-gold/40 shadow-sm max-w-4xl mx-auto text-left">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h4 className="font-serif text-lg font-bold text-forest-dark">
                Extra Adult & Child Policy
              </h4>
              <p className="text-xs text-dark-charcoal/80 mt-1 font-light">
                Extra adult tariff: EP: ₹{RESORT_INFO.policies.extraAdult.EP} &middot; CP: ₹{RESORT_INFO.policies.extraAdult.CP} &middot; MAP: ₹{RESORT_INFO.policies.extraAdult.MAP} per night.
                Children 0–6 years stay complimentary.
              </p>
            </div>
            <a
              href="#policies"
              className="text-xs font-semibold uppercase tracking-wider text-forest-green hover:text-muted-gold transition-colors shrink-0"
            >
              View Full Policy Details &rarr;
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
