import React, { useState } from 'react';
import { GALLERY_ITEMS, GALLERY_CATEGORIES } from '../data/resortData';
import Lightbox from './Lightbox';
import { Eye, Play } from 'lucide-react';

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedMedia, setSelectedMedia] = useState(null);

  const filteredItems = activeCategory === 'All'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) =>
        item.category === activeCategory || (item.categories && item.categories.includes(activeCategory))
      );

  const handleOpenLightbox = (item) => {
    setSelectedMedia(item);
  };

  const handleCloseLightbox = () => {
    setSelectedMedia(null);
  };

  const handleNavigate = (direction) => {
    const currentIndex = filteredItems.findIndex((item) => item.id === selectedMedia.id);
    if (direction === 'prev') {
      const prevIndex = (currentIndex - 1 + filteredItems.length) % filteredItems.length;
      setSelectedMedia(filteredItems[prevIndex]);
    } else {
      const nextIndex = (currentIndex + 1) % filteredItems.length;
      setSelectedMedia(filteredItems[nextIndex]);
    }
  };

  return (
    <section id="gallery" className="py-16 sm:py-24 bg-[#F5EFE6] text-dark-charcoal relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-2 mb-2 sm:mb-3">
            <span className="h-px w-6 sm:w-8 bg-muted-gold" />
            <span className="text-[10px] sm:text-xs uppercase tracking-[0.25em] text-forest-green font-semibold">
              Retreat Gallery
            </span>
            <span className="h-px w-6 sm:w-8 bg-muted-gold" />
          </div>

          <h2 className="font-serif text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-bold text-forest-dark tracking-tight mb-3 sm:mb-4">
            Moments at <span className="italic font-normal text-muted-gold">Nature Nest</span>
          </h2>

          <p className="text-sm sm:text-base md:text-lg text-dark-charcoal/80 font-light leading-relaxed">
            Authentic photographs and video moments of our mountain sanctuary in Tapovan, Rishikesh—from cottage balconies and swimming pools to dining and tranquil grounds.
          </p>
        </div>

        {/* Category Filter Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 mb-8 sm:mb-12">
          {GALLERY_CATEGORIES.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-3.5 sm:px-5 py-1.5 sm:py-2 rounded-full text-[11px] sm:text-xs uppercase tracking-wider font-semibold transition-all duration-200 active:scale-95 touch-manipulation cursor-pointer ${
                activeCategory === category
                  ? 'bg-forest-green text-warm-ivory shadow-md'
                  : 'bg-warm-ivory text-dark-charcoal/80 hover:bg-sand-beige border border-sand-beige/80'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-7">
          {filteredItems.map((item) => {
            const isVideo = item.type === 'video';
            const isWide = item.id === 'pool-sunset' || item.id === 'garden-cottages-view';

            return (
              <div
                key={item.id}
                onClick={() => handleOpenLightbox(item)}
                className={`group relative overflow-hidden rounded-2xl bg-sand-beige cursor-pointer border border-sand-beige/80 shadow-md hover:shadow-luxury-hover transition-all duration-300 touch-manipulation ${
                  isWide ? 'sm:col-span-2 lg:col-span-2' : ''
                }`}
              >
                {/* Media Container */}
                <div className={`relative w-full ${isWide ? 'aspect-[16/10] sm:aspect-[21/11]' : 'aspect-[4/3]'}`}>
                  <img
                    src={isVideo ? item.poster : item.src}
                    alt={item.title}
                    className="w-full h-full object-cover object-center group-hover:scale-103 transition-transform duration-500 ease-out"
                    loading="lazy"
                    decoding="async"
                  />

                  {/* Video Play Overlay Badge */}
                  {isVideo && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/25 group-hover:bg-black/40 transition-colors">
                      <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-forest-dark/90 text-warm-ivory border border-muted-gold/60 flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                        <Play className="w-5 h-5 sm:w-6 sm:h-6 text-muted-gold fill-muted-gold ml-0.5" />
                      </div>
                    </div>
                  )}

                  {/* Gradient Caption Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-dark/95 via-forest-dark/40 to-transparent opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 sm:p-6 text-left">
                    <span className="text-[10px] sm:text-[11px] uppercase tracking-widest text-muted-gold font-semibold mb-0.5 sm:mb-1">
                      {item.category}
                    </span>
                    <h3 className="font-serif text-base sm:text-xl font-bold text-warm-ivory line-clamp-1">
                      {item.title}
                    </h3>
                    <p className="text-[11px] sm:text-xs text-warm-ivory/80 mt-0.5 sm:mt-1 line-clamp-2 font-light">
                      {item.description}
                    </p>

                    <div className="mt-2.5 sm:mt-3 flex items-center gap-1.5 text-xs text-sand-beige font-medium">
                      {isVideo ? <Play className="w-3.5 h-3.5 text-muted-gold" /> : <Eye className="w-3.5 h-3.5 text-muted-gold" />}
                      <span>{isVideo ? 'Tap to play video' : 'Tap to enlarge'}</span>
                    </div>
                  </div>

                  {/* Corner Authentic Badge */}
                  <div className="absolute top-2.5 right-2.5 sm:top-3 sm:right-3 bg-forest-dark/90 px-2.5 py-1 rounded text-[9px] sm:text-[10px] text-warm-ivory border border-muted-gold/30">
                    {isVideo ? 'Authentic Video' : 'Authentic Photo'}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Gallery Footer Note */}
        <div className="mt-8 sm:mt-12 text-center text-[11px] sm:text-xs text-dark-charcoal/70">
          Showing {filteredItems.length} authentic retreat media &middot; Tap any item to inspect in high resolution or play video
        </div>

      </div>

      {/* Lightbox Modal */}
      <Lightbox
        isOpen={!!selectedMedia}
        onClose={handleCloseLightbox}
        currentImage={selectedMedia}
        images={filteredItems}
        onNavigate={handleNavigate}
      />
    </section>
  );
}
