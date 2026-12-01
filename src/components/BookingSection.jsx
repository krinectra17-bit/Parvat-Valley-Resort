import React, { useState } from 'react';
import { Calendar, User, Phone, Home, MessageSquare, ShieldCheck, CheckCircle2, AlertCircle, UtensilsCrossed } from 'lucide-react';
import { RESORT_INFO, ROOM_CATEGORIES, MEAL_PLANS } from '../data/resortData';

function getDefaultDates() {
  const d = new Date();
  const today = d.toISOString().split('T')[0];
  const nextDay = new Date(d);
  nextDay.setDate(nextDay.getDate() + 1);
  const tomorrow = nextDay.toISOString().split('T')[0];
  return { today, tomorrow };
}

export default function BookingSection() {
  const { today, tomorrow } = getDefaultDates();

  const [formData, setFormData] = useState({
    guestName: '',
    mobileNumber: '',
    checkInDate: today,
    checkOutDate: tomorrow,
    adults: '2',
    children: '0',
    rooms: '1',
    roomCategory: 'Mountain View Boutique Cottage',
    mealPlan: 'CP',
    specialRequests: '',
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const currentRoomObj = ROOM_CATEGORIES.find((r) => r.name === formData.roomCategory) || ROOM_CATEGORIES[1];
  const unitRate = currentRoomObj?.pricing?.[formData.mealPlan] || 3999;
  const formattedPrice = `₹${unitRate.toLocaleString('en-IN')} / night`;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (name === 'checkInDate') {
      if (formData.checkOutDate <= value) {
        const nextDay = new Date(value);
        nextDay.setDate(nextDay.getDate() + 1);
        setFormData((prev) => ({
          ...prev,
          checkInDate: value,
          checkOutDate: nextDay.toISOString().split('T')[0],
        }));
      }
    }

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.guestName.trim()) newErrors.guestName = 'Please enter your name.';
    const cleanPhone = formData.mobileNumber.replace(/\D/g, '');
    if (!cleanPhone || cleanPhone.length < 10) newErrors.mobileNumber = 'Please provide a valid 10-digit phone number.';
    if (!formData.checkInDate) newErrors.checkInDate = 'Select check-in date.';
    else if (formData.checkInDate < today) newErrors.checkInDate = 'Check-in cannot be in the past.';
    if (!formData.checkOutDate) newErrors.checkOutDate = 'Select check-out date.';
    else if (formData.checkOutDate <= formData.checkInDate) newErrors.checkOutDate = 'Check-out must be after check-in.';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    // Strict WhatsApp message template per specification:
    const message = `Hello Nature Nest Retreat!\n\nI would like to enquire about a booking.\n\nGuest Name: ${formData.guestName.trim()}\nPhone: ${formData.mobileNumber.trim()}\nRoom Category: ${formData.roomCategory}\nCheck-in: ${formData.checkInDate}\nCheck-out: ${formData.checkOutDate}\nAdults: ${formData.adults}\nChildren: ${formData.children || '0'}\nMeal Plan: ${formData.mealPlan} (${MEAL_PLANS[formData.mealPlan]?.name || formData.mealPlan})\nSelected Price: ${formattedPrice}\n\nAdditional Requirements: ${formData.specialRequests.trim() || 'None'}\n\nPlease share availability and booking confirmation details.\n\nThank you!`;

    const whatsappUrl = `https://wa.me/${RESORT_INFO.contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    setSubmitted(true);
  };

  return (
    <section id="book" className="py-20 sm:py-28 bg-forest-dark text-warm-ivory relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Direct Booking Benefits */}
          <div className="lg:col-span-5 text-left">
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="h-px w-8 bg-muted-gold" />
              <span className="text-xs uppercase tracking-[0.25em] text-sand-beige font-semibold">
                Direct Reservations
              </span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-warm-ivory tracking-tight mb-6">
              Reserve Your <span className="block italic font-normal text-muted-gold">Himalayan Sanctuary</span>
            </h2>

            <p className="text-sand-beige/90 text-sm sm:text-base leading-relaxed mb-8 font-light">
              Connect directly with our retreat management in Tapovan, Rishikesh for confirmed room availability, 
              custom yoga retreats, and restful family stays. Direct rates with no intermediary commissions.
            </p>

            <div className="space-y-4 mb-8">
              {[
                { title: 'Best Direct Tariff Assurance', desc: 'Direct rates for EP, CP, and MAP meal plans with zero middleman commissions.' },
                { title: 'Personalized Retreat Experience', desc: 'Custom meal preparations, yoga shala timing coordination, and river excursions.' },
                { title: 'Instant WhatsApp Communication', desc: 'Chat directly with the property team on +91 96363 52306 or +91 91192 12306.' },
              ].map((item, idx) => (
                <div key={idx} className="flex items-start gap-3 bg-forest-green/40 p-4 rounded-xl border border-muted-gold/20">
                  <CheckCircle2 className="w-5 h-5 text-muted-gold shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-serif text-base font-bold text-warm-ivory">{item.title}</h4>
                    <p className="text-xs text-sand-beige/80 mt-0.5 font-light">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2 flex items-center gap-4 text-xs text-sand-beige/70">
              <ShieldCheck className="w-4 h-4 text-muted-gold" />
              <span>Check-in: 02:00 PM | Check-out: 11:00 AM</span>
            </div>
          </div>

          {/* Right Column: In-page Booking Card */}
          <div className="lg:col-span-7">
            <div className="bg-warm-ivory text-dark-charcoal rounded-2xl p-6 sm:p-8 shadow-2xl border border-muted-gold/60 text-left">
              <div className="border-b border-sand-beige/80 pb-4 mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                <div>
                  <h3 className="font-serif text-2xl font-bold text-forest-dark">
                    Plan Your Stay
                  </h3>
                  <p className="text-xs text-dark-charcoal/70">
                    Fill the details below to generate your direct WhatsApp enquiry.
                  </p>
                </div>
                <div className="flex items-center gap-1.5 bg-forest-green/10 text-forest-green px-3 py-1 rounded-full text-xs font-semibold">
                  <span>Direct Desk</span>
                </div>
              </div>

              {submitted ? (
                <div className="py-8 text-center space-y-4">
                  <CheckCircle2 className="w-12 h-12 text-[#25D366] mx-auto" />
                  <h4 className="font-serif text-xl font-bold text-forest-dark">
                    Enquiry Form Submitted via WhatsApp!
                  </h4>
                  <p className="text-xs sm:text-sm text-dark-charcoal/80 max-w-md mx-auto">
                    Your request details have been dispatched to <strong>+91 96363 52306</strong>. 
                    We look forward to welcoming you to Nature Nest Retreat in Tapovan, Rishikesh.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="text-xs uppercase tracking-wider text-forest-green hover:underline font-semibold cursor-pointer"
                  >
                    Send another enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  {/* Name and Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-forest-dark uppercase tracking-wider mb-1">
                        Your Full Name <span className="text-red-600">*</span>
                      </label>
                      <div className="relative">
                        <User className="w-4 h-4 text-muted-gold absolute left-3 top-3.5 pointer-events-none" />
                        <input
                          type="text"
                          name="guestName"
                          value={formData.guestName}
                          onChange={handleChange}
                          placeholder="Your name"
                          className={`w-full pl-9 pr-3 py-2.5 sm:py-2 text-base sm:text-sm min-h-[44px] rounded-lg border bg-white ${
                            errors.guestName ? 'border-red-500' : 'border-sand-beige focus:border-muted-gold'
                          }`}
                          required
                        />
                      </div>
                      {errors.guestName && (
                        <p className="text-[11px] text-red-600 mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3 shrink-0" />
                          <span>{errors.guestName}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-forest-dark uppercase tracking-wider mb-1">
                        Phone / Mobile <span className="text-red-600">*</span>
                      </label>
                      <div className="relative">
                        <Phone className="w-4 h-4 text-muted-gold absolute left-3 top-3.5 pointer-events-none" />
                        <input
                          type="tel"
                          name="mobileNumber"
                          value={formData.mobileNumber}
                          onChange={handleChange}
                          placeholder="10-digit mobile"
                          className={`w-full pl-9 pr-3 py-2.5 sm:py-2 text-base sm:text-sm min-h-[44px] rounded-lg border bg-white ${
                            errors.mobileNumber ? 'border-red-500' : 'border-sand-beige focus:border-muted-gold'
                          }`}
                          required
                        />
                      </div>
                      {errors.mobileNumber && (
                        <p className="text-[11px] text-red-600 mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3 shrink-0" />
                          <span>{errors.mobileNumber}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Dates */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-forest-dark uppercase tracking-wider mb-1">
                        Check-in Date <span className="text-red-600">*</span>
                      </label>
                      <div className="relative">
                        <Calendar className="w-4 h-4 text-muted-gold absolute left-3 top-3.5 pointer-events-none" />
                        <input
                          type="date"
                          name="checkInDate"
                          min={today}
                          value={formData.checkInDate}
                          onChange={handleChange}
                          className={`w-full pl-9 pr-3 py-2.5 sm:py-2 text-base sm:text-sm min-h-[44px] rounded-lg border bg-white ${
                            errors.checkInDate ? 'border-red-500' : 'border-sand-beige focus:border-muted-gold'
                          }`}
                          required
                        />
                      </div>
                      <span className="text-[10px] text-dark-charcoal/60 mt-0.5 block">Check-in: 02:00 PM</span>
                      {errors.checkInDate && (
                        <p className="text-[11px] text-red-600 mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3 shrink-0" />
                          <span>{errors.checkInDate}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-forest-dark uppercase tracking-wider mb-1">
                        Check-out Date <span className="text-red-600">*</span>
                      </label>
                      <div className="relative">
                        <Calendar className="w-4 h-4 text-muted-gold absolute left-3 top-3.5 pointer-events-none" />
                        <input
                          type="date"
                          name="checkOutDate"
                          min={formData.checkInDate || today}
                          value={formData.checkOutDate}
                          onChange={handleChange}
                          className={`w-full pl-9 pr-3 py-2.5 sm:py-2 text-base sm:text-sm min-h-[44px] rounded-lg border bg-white ${
                            errors.checkOutDate ? 'border-red-500' : 'border-sand-beige focus:border-muted-gold'
                          }`}
                          required
                        />
                      </div>
                      <span className="text-[10px] text-dark-charcoal/60 mt-0.5 block">Check-out: 11:00 AM</span>
                      {errors.checkOutDate && (
                        <p className="text-[11px] text-red-600 mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3 shrink-0" />
                          <span>{errors.checkOutDate}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Room Category */}
                  <div>
                    <label className="block text-xs font-semibold text-forest-dark uppercase tracking-wider mb-1">
                      Room Category
                    </label>
                    <div className="relative">
                      <Home className="w-4 h-4 text-muted-gold absolute left-3 top-3.5 pointer-events-none" />
                      <select
                        name="roomCategory"
                        value={formData.roomCategory}
                        onChange={handleChange}
                        className="w-full pl-9 pr-3 py-2.5 sm:py-2 text-base sm:text-sm min-h-[44px] rounded-lg border border-sand-beige bg-white text-dark-charcoal focus:border-muted-gold font-medium cursor-pointer"
                      >
                        {ROOM_CATEGORIES.map((room) => (
                          <option key={room.id} value={room.name}>
                            {room.name} — {room.badge}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Meal Plan Selector */}
                  <div>
                    <label className="block text-xs font-semibold text-forest-dark uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                      <UtensilsCrossed className="w-3.5 h-3.5 text-muted-gold" />
                      <span>Meal Plan Option</span>
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {Object.entries(MEAL_PLANS).map(([code, plan]) => {
                        const isSelected = formData.mealPlan === code;
                        const priceForPlan = currentRoomObj?.pricing?.[code];
                        return (
                          <button
                            key={code}
                            type="button"
                            onClick={() => setFormData((prev) => ({ ...prev, mealPlan: code }))}
                            className={`p-2.5 rounded-lg border text-left transition-all min-h-[44px] cursor-pointer touch-manipulation ${
                              isSelected
                                ? 'bg-forest-green text-warm-ivory border-forest-green shadow-sm'
                                : 'bg-white text-dark-charcoal border-sand-beige hover:border-muted-gold/60'
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <span className="font-bold text-xs">{code}</span>
                              {priceForPlan && (
                                <span className={`text-[11px] font-semibold ${isSelected ? 'text-sand-beige' : 'text-forest-green'}`}>
                                  ₹{priceForPlan.toLocaleString('en-IN')}
                                </span>
                              )}
                            </div>
                            <p className={`text-[10px] truncate mt-0.5 ${isSelected ? 'text-sand-beige/90' : 'text-dark-charcoal/70'}`}>
                              {plan.short}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Dynamic Price Display */}
                  <div className="bg-sand-beige/50 border border-muted-gold/40 rounded-xl p-3 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-forest-green font-bold block">
                        Selected Tariff ({formData.mealPlan} Plan)
                      </span>
                      <span className="text-xs text-dark-charcoal/80">
                        {currentRoomObj?.name}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="font-serif text-lg sm:text-xl font-bold text-forest-dark block">
                        {formattedPrice}
                      </span>
                      <span className="text-[10px] text-dark-charcoal/60">
                        + Taxes · Direct Booking Rate
                      </span>
                    </div>
                  </div>

                  {/* Occupancy */}
                  <div className="grid grid-cols-1 xs:grid-cols-3 gap-2.5 sm:gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-forest-dark uppercase tracking-wider mb-1">
                        Adults
                      </label>
                      <select
                        name="adults"
                        value={formData.adults}
                        onChange={handleChange}
                        className="w-full px-3 py-2.5 sm:py-2 text-base sm:text-sm min-h-[44px] rounded-lg border border-sand-beige bg-white text-dark-charcoal focus:border-muted-gold cursor-pointer"
                      >
                        {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                          <option key={num} value={num}>{`${num} Adult${num > 1 ? 's' : ''}`}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-forest-dark uppercase tracking-wider mb-1">
                        Children
                      </label>
                      <select
                        name="children"
                        value={formData.children}
                        onChange={handleChange}
                        className="w-full px-3 py-2.5 sm:py-2 text-base sm:text-sm min-h-[44px] rounded-lg border border-sand-beige bg-white text-dark-charcoal focus:border-muted-gold cursor-pointer"
                      >
                        {[0, 1, 2, 3, 4].map((num) => (
                          <option key={num} value={num}>{`${num} Child${num === 1 ? '' : 'ren'}`}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-forest-dark uppercase tracking-wider mb-1">
                        Rooms
                      </label>
                      <select
                        name="rooms"
                        value={formData.rooms}
                        onChange={handleChange}
                        className="w-full px-3 py-2.5 sm:py-2 text-base sm:text-sm min-h-[44px] rounded-lg border border-sand-beige bg-white text-dark-charcoal focus:border-muted-gold cursor-pointer"
                      >
                        {[1, 2, 3, 4, 5].map((num) => (
                          <option key={num} value={num}>{`${num} Room${num > 1 ? 's' : ''}`}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Special Requests */}
                  <div>
                    <label className="block text-xs font-semibold text-forest-dark uppercase tracking-wider mb-1">
                      Additional Requirements
                    </label>
                    <textarea
                      name="specialRequests"
                      value={formData.specialRequests}
                      onChange={handleChange}
                      rows={2}
                      placeholder="e.g. Balcony cottage preference, yoga session query, arriving after 6 PM..."
                      className="w-full p-3 text-base sm:text-sm rounded-lg border border-sand-beige bg-white text-dark-charcoal focus:border-muted-gold resize-none"
                    />
                  </div>

                  {/* Submit CTA */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full bg-[#25D366] hover:bg-[#20ba59] text-white font-semibold text-xs sm:text-sm uppercase tracking-wider py-3.5 sm:py-4 px-4 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 active:scale-98 min-h-[48px] touch-manipulation cursor-pointer"
                    >
                      <MessageSquare className="w-4 h-4 fill-white" />
                      <span>Send Enquiry via WhatsApp</span>
                    </button>
                    <div className="flex flex-col sm:flex-row items-center justify-between text-[11px] text-dark-charcoal/70 mt-2.5 gap-1">
                      <span>WhatsApp Desk: <strong>+91 96363 52306</strong></span>
                      <span>Alternate Contact: <strong>+91 91192 12306</strong></span>
                    </div>
                  </div>
                </form>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
