import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, Volume2, VolumeX, Video, Sparkles, CheckCircle2 } from 'lucide-react';

const videos = [
  {
    id: 'twilight',
    title: 'Twilight Retreat Ambiance',
    subtitle: 'Lantern Verandas & Evening Himalayan Skies',
    src: '/media/videos/twilight-retreat-tour.mp4',
    poster: '/media/property/cottage-garden-mountain-view.jpg',
    description: 'Experience the serene blue-hour atmosphere at Nature Nest Retreat, from warm lantern-lit corridors into cottage Room 304 and the twilight mountain balcony.'
  },
  {
    id: 'cottage',
    title: 'Cottage & Ensuite Walkthrough',
    subtitle: 'Room 304, Balcony & Luxury Bath Amenities',
    src: '/media/videos/cottage-walkthrough.mp4',
    poster: '/media/rooms/room-mountain-cottage-balcony.jpg',
    description: 'Detailed daylight tour showcasing the private balcony, spacious bedroom with yoga artwork, and ensuite modern bathroom with glowing circular LED mirror.'
  },
  {
    id: 'pool',
    title: 'Mountain Pool Experience',
    subtitle: 'Forested Himalayan Ridges & Refreshing Waters',
    src: '/media/videos/pool-experience.mp4',
    poster: '/media/pool/pool-mountain-view.jpg',
    description: 'Authentic moments of guests enjoying the crystal-clear outdoor swimming pool surrounded by towering deodar forests and crisp Tapovan air.'
  }
];

export default function VideoShowcase() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef(null);
  const sectionRef = useRef(null);

  const activeVideo = videos[activeIdx];

  // Auto-pause video smoothly if user scrolls out of the video section to avoid off-screen decoder lag
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting && videoRef.current && !videoRef.current.paused) {
          videoRef.current.pause();
          setIsPlaying(false);
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleSelectVideo = (idx) => {
    setActiveIdx(idx);
    setIsPlaying(true);
    setTimeout(() => {
      if (videoRef.current) {
        videoRef.current.load();
        videoRef.current.play().catch(() => setIsPlaying(false));
      }
    }, 30);
  };

  const togglePlay = () => {
    if (videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
      } else {
        videoRef.current.pause();
        setIsPlaying(false);
      }
    }
  };

  const toggleMute = (e) => {
    e.stopPropagation();
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setIsMuted(videoRef.current.muted);
    }
  };

  return (
    <section
      id="experiences"
      ref={sectionRef}
      className="py-16 sm:py-24 bg-forest-dark text-warm-ivory relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 mb-2 sm:mb-3">
            <span className="h-px w-6 sm:w-8 bg-muted-gold" />
            <span className="text-[10px] sm:text-xs uppercase tracking-[0.25em] text-sand-beige font-semibold">
              Authentic Retreat Footage
            </span>
            <span className="h-px w-6 sm:w-8 bg-muted-gold" />
          </div>

          <h2 className="font-serif text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-bold text-warm-ivory tracking-tight mb-3 sm:mb-4">
            See Nature Nest <span className="italic font-normal text-muted-gold">in Motion.</span>
          </h2>

          <p className="text-sm sm:text-base md:text-lg text-sand-beige/90 font-light leading-relaxed">
            Take a virtual tour of our cottages, private balconies, luxury ensuite bathrooms, and mountain-view swimming pool.
          </p>
        </div>

        {/* Video Player Stage & Playlist Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Native 9:16 Portrait Theater Frame (6 cols) */}
          <div className="lg:col-span-6 flex flex-col items-center">
            <div className="w-full bg-[#0d221b] border border-muted-gold/30 rounded-2xl p-4 sm:p-6 shadow-2xl flex flex-col items-center">
              
              {/* Top Info Bar */}
              <div className="w-full flex items-center justify-between mb-3.5">
                <div className="bg-forest-dark px-3 py-1.5 rounded-full border border-muted-gold/40 text-warm-ivory text-xs flex items-center gap-1.5">
                  <Video className="w-3.5 h-3.5 text-muted-gold" />
                  <span className="font-medium truncate max-w-[180px] sm:max-w-none">{activeVideo.title}</span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={toggleMute}
                    className="p-2 rounded-full bg-forest-dark hover:bg-forest-green text-warm-ivory border border-muted-gold/40 transition-colors cursor-pointer min-w-[38px] min-h-[38px] flex items-center justify-center"
                    aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                    title={isMuted ? 'Unmute' : 'Mute'}
                  >
                    {isMuted ? <VolumeX className="w-4 h-4 text-muted-gold" /> : <Volume2 className="w-4 h-4 text-muted-gold" />}
                  </button>

                  <button
                    onClick={togglePlay}
                    className="p-2 rounded-full bg-forest-dark hover:bg-forest-green text-warm-ivory border border-muted-gold/40 transition-colors cursor-pointer min-w-[38px] min-h-[38px] flex items-center justify-center"
                    aria-label={isPlaying ? 'Pause video' : 'Play video'}
                    title={isPlaying ? 'Pause' : 'Play'}
                  >
                    {isPlaying ? <Pause className="w-4 h-4 text-muted-gold" /> : <Play className="w-4 h-4 text-muted-gold fill-muted-gold" />}
                  </button>
                </div>
              </div>

              {/* Sharp Native-Ratio 9:16 Video Box (Prevents horizontal stretching & blur!) */}
              <div
                onClick={togglePlay}
                className="relative w-full max-w-[300px] sm:max-w-[330px] aspect-[9/16] rounded-xl overflow-hidden bg-black border border-muted-gold/40 shadow-xl cursor-pointer group"
              >
                <video
                  key={activeVideo.src}
                  ref={videoRef}
                  src={activeVideo.src}
                  poster={activeVideo.poster}
                  preload="metadata"
                  muted={isMuted}
                  loop
                  playsInline
                  controls={isPlaying}
                  className="w-full h-full object-contain bg-black"
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                />

                {/* Crisp Center Play Button Overlay when paused */}
                {!isPlaying && (
                  <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors flex flex-col items-center justify-center gap-3">
                    <div className="w-16 h-16 rounded-full bg-forest-dark/90 text-warm-ivory border-2 border-muted-gold flex items-center justify-center shadow-2xl group-hover:scale-105 transition-transform">
                      <Play className="w-7 h-7 text-muted-gold fill-muted-gold ml-1" />
                    </div>
                    <span className="bg-forest-dark/90 text-warm-ivory text-[11px] uppercase tracking-widest px-3.5 py-1.5 rounded-full border border-muted-gold/40 font-semibold">
                      Tap to Play HD Tour
                    </span>
                  </div>
                )}
              </div>

              {/* Clean Caption below video so it never obscures footage */}
              <div className="w-full mt-4 pt-3 border-t border-white/10 text-left">
                <span className="text-[10px] uppercase tracking-wider text-muted-gold font-semibold block">
                  {activeVideo.subtitle}
                </span>
                <p className="text-xs sm:text-sm text-sand-beige/85 mt-1 font-light leading-relaxed">
                  {activeVideo.description}
                </p>
              </div>
            </div>
          </div>

          {/* Video Playlist Selector (6 cols) */}
          <div className="lg:col-span-6 space-y-4 text-left">
            <div className="flex items-center gap-2 pb-2 border-b border-muted-gold/30">
              <Sparkles className="w-4 h-4 text-muted-gold" />
              <h3 className="font-serif text-lg sm:text-xl font-bold text-warm-ivory">
                Select Video Tour
              </h3>
            </div>

            {videos.map((vid, idx) => {
              const isActive = activeIdx === idx;
              return (
                <button
                  key={vid.id}
                  onClick={() => handleSelectVideo(idx)}
                  className={`w-full p-4 rounded-xl border text-left transition-all duration-200 flex items-start gap-4 cursor-pointer ${
                    isActive
                      ? 'bg-forest-green/80 border-muted-gold shadow-lg ring-1 ring-muted-gold/50'
                      : 'bg-forest-green/25 border-white/10 hover:border-muted-gold/40 hover:bg-forest-green/45'
                  }`}
                >
                  <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-lg overflow-hidden shrink-0 bg-black border border-muted-gold/30">
                    <img
                      src={vid.poster}
                      alt={vid.title}
                      className="w-full h-full object-cover"
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="absolute inset-0 bg-black/35 flex items-center justify-center">
                      <Play className="w-5 h-5 text-warm-ivory fill-warm-ivory" />
                    </div>
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className={`font-serif text-base sm:text-lg font-bold truncate ${isActive ? 'text-muted-gold' : 'text-warm-ivory'}`}>
                        {vid.title}
                      </h4>
                      {isActive && <CheckCircle2 className="w-4 h-4 text-muted-gold shrink-0 ml-1" />}
                    </div>
                    <p className="text-xs text-sand-beige/85 mt-0.5 line-clamp-2 font-light">
                      {vid.subtitle}
                    </p>
                    <p className="text-[11px] text-sand-beige/65 mt-1 line-clamp-2 font-light hidden sm:block">
                      {vid.description}
                    </p>
                    <span className="text-[10px] text-muted-gold uppercase tracking-wider font-semibold mt-1.5 inline-block">
                      {isActive ? (isPlaying ? 'Now Playing' : 'Selected — Ready to Play') : 'Watch Footage'}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
