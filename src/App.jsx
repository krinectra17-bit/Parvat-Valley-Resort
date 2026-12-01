import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PropertyHighlightsBar from './components/PropertyHighlightsBar';
import ResortOverview from './components/ResortOverview';
import Accommodations from './components/Accommodations';
import PoolExperience from './components/PoolExperience';
import YogaExperience from './components/YogaExperience';
import DiningExperience from './components/DiningExperience';
import Facilities from './components/Facilities';
import VideoShowcase from './components/VideoShowcase';
import Gallery from './components/Gallery';
import PoliciesInfo from './components/PoliciesInfo';
import BookingSection from './components/BookingSection';
import LocationContact from './components/LocationContact';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';
import FloatingActions from './components/FloatingActions';

export default function App() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [selectedRoomCategory, setSelectedRoomCategory] = useState('Mountain View Boutique Cottage');
  const [selectedMealPlan, setSelectedMealPlan] = useState('CP');

  const handleOpenBooking = (roomCategory = 'Mountain View Boutique Cottage', mealPlan = 'CP') => {
    setSelectedRoomCategory(roomCategory);
    if (mealPlan) setSelectedMealPlan(mealPlan);
    setIsBookingModalOpen(true);
  };

  const handleCloseBooking = () => {
    setIsBookingModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-warm-ivory text-dark-charcoal font-sans antialiased selection:bg-muted-gold selection:text-forest-dark overflow-x-hidden">
      {/* Navigation Bar */}
      <Navbar onOpenBooking={handleOpenBooking} />

      {/* Main Content Sections */}
      <main id="main-content">
        {/* 1. Cinematic Landscape/Video Hero Section */}
        <Hero onOpenBooking={handleOpenBooking} />

        {/* 2. Elegant Property Highlights & Location Bar */}
        <PropertyHighlightsBar />

        {/* 3. Retreat Overview / Introduction ("Find Your Space in Nature.") */}
        <ResortOverview onOpenBooking={handleOpenBooking} />

        {/* 4. Accommodations / Rooms (Garden Serenity, Cottage, Family Retreat, Family Harmony) */}
        <Accommodations onOpenBooking={handleOpenBooking} />

        {/* 5. Swimming Pool Experience ("Moments Above the Ordinary.") */}
        <PoolExperience onOpenBooking={handleOpenBooking} />

        {/* 6. Yoga & Wellness ("Reconnect With Yourself.") */}
        <YogaExperience onOpenBooking={handleOpenBooking} />

        {/* 7. Dining Experience ("A Taste of Togetherness.") */}
        <DiningExperience onOpenBooking={handleOpenBooking} />

        {/* 8. Resort Facilities & Amenities ("Experiences That Restore You.") */}
        <Facilities />

        {/* 9. Video Showcase (All 3 authentic resort walkthrough tours) */}
        <VideoShowcase />

        {/* 10. Filterable Lightbox Gallery (Authentic resort photography & videos) */}
        <Gallery />

        {/* 11. Guest Policies & Stay Information */}
        <PoliciesInfo />

        {/* 12. Direct WhatsApp Booking Section */}
        <BookingSection />

        {/* 13. Location & Contact ("Your Retreat Awaits.") */}
        <LocationContact onOpenBooking={handleOpenBooking} />
      </main>

      {/* Footer */}
      <Footer onOpenBooking={handleOpenBooking} />

      {/* Interactive Booking Enquiry Modal */}
      <BookingModal
        key={`${selectedRoomCategory}-${selectedMealPlan}-${isBookingModalOpen ? 'open' : 'closed'}`}
        isOpen={isBookingModalOpen}
        onClose={handleCloseBooking}
        initialRoom={selectedRoomCategory}
        initialMealPlan={selectedMealPlan}
      />

      {/* Floating WhatsApp and Mobile Action Bar */}
      <FloatingActions onOpenBooking={handleOpenBooking} />
    </div>
  );
}
