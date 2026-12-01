// Authentic data for Nature Nest Retreat, Tapovan, Rishikesh, Uttarakhand
// All verified against authentic media and business specifications.

export const RESORT_INFO = {
  name: "Nature Nest Retreat",
  tagline: "A Return to Yourself.",
  eyebrow: "A BOUTIQUE MOUNTAIN RETREAT · TAPOVAN, RISHIKESH",
  heroHeading: {
    line1: "A Return",
    line2: "to Yourself."
  },
  heroSupportingText: "Find your perfect balance of comfort, nature and tranquillity at Nature Nest Retreat, Tapovan, Rishikesh.",
  location: {
    area: "Tapovan",
    city: "Rishikesh",
    state: "Uttarakhand",
    country: "India",
    full: "Tapovan, Rishikesh, Uttarakhand, India"
  },
  contact: {
    phonePrimary: "+91 9636352306",
    phoneSecondary: "+91 9119212306",
    whatsappNumber: "919636352306", // Default WhatsApp direct destination
    whatsappNumberSecondary: "919119212306",
    phonePrimaryRaw: "+919636352306",
    phoneSecondaryRaw: "+919119212306",
  },
  timings: {
    checkIn: "02:00 PM",
    checkOut: "11:00 AM",
    earlyCheckInLateCheckOut: "Subject to availability and may incur additional charges."
  },
  policies: {
    childPolicy: [
      { age: "0–6 Years", charge: "FREE", note: "Complimentary stay when sharing existing bed" },
      { age: "6–12 Years", charge: "Half Charges", note: "50% of adult rate with applicable meal plan" },
      { age: "Above 12 Years", charge: "Full Adult Charges", note: "Standard extra adult tariff applies" }
    ],
    ratePolicy: "Weekend, Festival, Holiday and Special Event dates may have different rates.",
    extraAdult: {
      EP: 700,
      CP: 900,
      MAP: 1300
    }
  },
  googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Tapovan+Rishikesh+Uttarakhand",
  googleMapsEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13813.125139049282!2d78.31804245!3d30.1345997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390916ff25816bb1%3A0x6b8bc2132d729a0c!2sTapovan%2C%20Rishikesh%2C%20Uttarakhand!5e0!3m2!1sen!2sin!4v1716000000000!5m2!1sen!2sin"
};

// Meal Plan Explanations
export const MEAL_PLANS = {
  EP: { code: "EP", name: "European Plan", description: "Room Only", short: "Room Only" },
  CP: { code: "CP", name: "Continental Plan", description: "Room + Breakfast", short: "Room + Breakfast" },
  MAP: { code: "MAP", name: "Modified American Plan", description: "Room + Breakfast + Dinner", short: "Room + Breakfast + Dinner" }
};

// Room Categories and Prices EXACTLY as requested
export const ROOM_CATEGORIES = [
  {
    id: "garden-serenity-room",
    name: "Garden Serenity Room",
    badge: "Garden View + Balcony",
    tagline: "Garden View + Balcony",
    view: "Garden View + Balcony",
    capacity: "2 Adults",
    guestsCount: 2,
    description: "A peaceful ground-level sanctuary opening to a private balcony overlooking manicured lawns. Features plush king bedding, split AC, smart TV, modern ensuite, and gentle garden breezes.",
    image: "/media/rooms/room-garden-serenity-101.jpg",
    imageAlt: "Garden Serenity Room at Nature Nest Retreat Tapovan",
    pricing: {
      EP: 2499,
      CP: 2999,
      MAP: 3999
    },
    extraAdultPricing: {
      EP: 700,
      CP: 900,
      MAP: 1300
    },
    features: [
      "Garden View & Private Balcony",
      "Air Conditioning & Climate Control",
      "Signature King Bedding & Linens",
      "Private Ensuite Bathroom with Hot Water",
      "Complimentary High-Speed Wi-Fi",
      "Flat-Screen Television",
      "Tea & Coffee Maker"
    ]
  },
  {
    id: "mountain-view-cottage",
    name: "Mountain View Boutique Cottage",
    badge: "Mountain View + Balcony",
    tagline: "Mountain View + Balcony",
    view: "Mountain View + Balcony",
    capacity: "2 Adults",
    guestsCount: 2,
    description: "Perched with elevated panoramic outlooks of forested Himalayan slopes. Features an expansive balcony with plush outdoor armchairs, wooden slatted ceiling, and refined retreat interiors.",
    image: "/media/rooms/room-mountain-cottage-balcony.jpg",
    imageAlt: "Mountain View Boutique Cottage balcony and room at Nature Nest Retreat",
    pricing: {
      EP: 3499,
      CP: 3999,
      MAP: 4999
    },
    extraAdultPricing: {
      EP: 700,
      CP: 900,
      MAP: 1300
    },
    features: [
      "Panoramic Himalayan Mountain Views",
      "Spacious Private Balcony with Lounge Chairs",
      "Split Air Conditioning",
      "Sliding Glass Balcony Doors",
      "Luxury Ensuite Bathroom with Rain Shower",
      "Complimentary High-Speed Wi-Fi",
      "Daily Housekeeping Service"
    ]
  },
  {
    id: "family-retreat-room",
    name: "Family Retreat Room",
    badge: "3 Guests Capacity",
    tagline: "3 Guests · 1 Double Bed + 1 Single Bed",
    view: "Mountain & Garden View + Balcony",
    capacity: "3 Guests",
    guestsCount: 3,
    description: "Thoughtfully configured for three guests or families, featuring one double bed and one single bed with calming yoga wall canvas, private balcony, wardrobe, and modern amenities.",
    image: "/media/rooms/room-family-retreat-3guest.jpg",
    imageAlt: "Family Retreat Room with 1 double bed and 1 single bed at Nature Nest Retreat",
    pricing: {
      EP: 4499,
      CP: 4999,
      MAP: 5999
    },
    extraAdultPricing: {
      EP: 700,
      CP: 900,
      MAP: 1300
    },
    features: [
      "Accommodates 3 Guests Comfortably",
      "1 Double Bed + 1 Single Bed Setup",
      "Private Balcony overlooking Himalayan hills",
      "Modern Bathroom with Glowing LED Mirror",
      "Split AC & Flat-Screen TV",
      "Complimentary High-Speed Wi-Fi",
      "Spacious Wardrobe & Luggage Area"
    ]
  },
  {
    id: "family-harmony-room",
    name: "Family Harmony Room",
    badge: "4 Guests Capacity",
    tagline: "4 Guests · 2 Double Beds",
    view: "Mountain & Garden View + Balcony",
    capacity: "4 Guests",
    guestsCount: 4,
    description: "Our most expansive family suite with two large double beds, swan towel styling, Buddha artwork, private balcony with valley vistas, and generous lounging comfort for up to four guests.",
    image: "/media/rooms/room-family-harmony-4guest.jpg",
    imageAlt: "Family Harmony Room with two double beds at Nature Nest Retreat Tapovan",
    pricing: {
      EP: 5499,
      CP: 5999,
      MAP: 7499
    },
    extraAdultPricing: {
      EP: 700,
      CP: 900,
      MAP: 1300
    },
    features: [
      "Accommodates 4 Guests with 2 Double Beds",
      "Private Balcony with Outdoor Seating",
      "Split AC & Individual Climate Control",
      "Modern Vanity with Rain Shower Ensuite",
      "Flat-Screen TV & High-Speed Wi-Fi",
      "Warm Ambient Lighting & Artwork",
      "Generous Living & Storage Space"
    ]
  }
];

// Verified 6 Facilities EXACTLY as requested
export const RESORT_FACILITIES = [
  {
    id: "pool",
    title: "Mountain View Swimming Pool",
    description: "An outdoor crystal-clear swimming pool overlooking forested Himalayan hills and Tapovan skies, featuring a relaxing shallow lounge section.",
    icon: "Waves"
  },
  {
    id: "yoga",
    title: "Two Yoga Shalas",
    description: "Two dedicated tranquil spaces designed for daily yoga practice, pranayama, meditation, and quiet inner reflection in the sacred energy of Rishikesh.",
    icon: "HeartHandshake"
  },
  {
    id: "views",
    title: "Mountain Views",
    description: "Unobstructed panoramic vistas of verdant Himalayan ridges, crisp morning valley mist, and refreshing alpine air from every vantage point.",
    icon: "Mountain"
  },
  {
    id: "dining",
    title: "Restaurant & Café",
    description: "Bright indoor dining hall with panoramic picture windows, serving wholesome vegetarian meals and comforting beverages prepared with care.",
    icon: "Utensils"
  },
  {
    id: "wifi",
    title: "High-Speed Wi-Fi",
    description: "Dependable, high-speed fiber internet coverage across all cottages, balconies, and common areas for seamless connectivity.",
    icon: "Wifi"
  },
  {
    id: "parking-power",
    title: "Parking & Power Backup",
    description: "Secure on-site guest parking for two-wheelers and four-wheelers, backed by 24/7 reliable power infrastructure for complete peace of mind.",
    icon: "Zap"
  }
];

// Complete Authentic Media Gallery (Photos and Videos)
export const GALLERY_ITEMS = [
  {
    id: "pool-sunset",
    type: "image",
    src: "/media/pool/pool-mountain-view.jpg",
    title: "Mountain View Swimming Pool",
    category: "Swimming Pool",
    categories: ["Swimming Pool", "Mountain Views"],
    description: "Stepped azure swimming pool overlooking the Himalayan mountain ranges at golden twilight hour in Tapovan, Rishikesh."
  },
  {
    id: "cottage-balcony",
    type: "image",
    src: "/media/rooms/room-mountain-cottage-balcony.jpg",
    title: "Mountain View Cottage Balcony",
    category: "Rooms",
    categories: ["Rooms", "Mountain Views", "Property"],
    description: "Private wooden-accented balcony with comfortable armchairs overlooking the green valley grounds and mountain slopes."
  },
  {
    id: "garden-cottages-view",
    type: "image",
    src: "/media/property/cottage-garden-mountain-view.jpg",
    title: "Retreat Grounds & Mountain Backdrop",
    category: "Property",
    categories: ["Property", "Mountain Views"],
    description: "View from the upper balcony across manicured lawn paths, black-tiled cottage chalets, and towering pine-covered Himalayan hills."
  },
  {
    id: "room-101-serenity",
    type: "image",
    src: "/media/rooms/room-garden-serenity-101.jpg",
    title: "Garden Serenity Room 101",
    category: "Rooms",
    categories: ["Rooms"],
    description: "Private guest room door with authentic Nature Nest Retreat brass nameplate, king bedding, and calming interior."
  },
  {
    id: "family-harmony-interior",
    type: "image",
    src: "/media/rooms/room-family-harmony-4guest.jpg",
    title: "Family Harmony Suite (4 Guests)",
    category: "Rooms",
    categories: ["Rooms"],
    description: "Spacious family room with two double beds, swan towel art, Buddha headboard artwork, and direct balcony access."
  },
  {
    id: "family-retreat-interior",
    type: "image",
    src: "/media/rooms/room-family-retreat-3guest.jpg",
    title: "Family Retreat Room (3 Guests)",
    category: "Rooms",
    categories: ["Rooms"],
    description: "Comfortable three-guest setup with one double bed and one single bed, modern vanity, and sliding balcony doors."
  },
  {
    id: "restaurant-cafe-wide",
    type: "image",
    src: "/media/dining/restaurant-cafe-view.jpg",
    title: "Restaurant & Café Dining Hall",
    category: "Restaurant & Café",
    categories: ["Restaurant & Café"],
    description: "Sunlit dining hall with marble-topped tables, comfortable seating, and floor-to-ceiling windows looking out towards the hills."
  },
  {
    id: "restaurant-cafe-details",
    type: "image",
    src: "/media/dining/restaurant-cafe-seating.jpg",
    title: "Café Table Setting & Banquette",
    category: "Restaurant & Café",
    categories: ["Restaurant & Café"],
    description: "Elegant restaurant seating arrangement with plush armchairs and peaceful morning views."
  },
  {
    id: "balcony-detail",
    type: "image",
    src: "/media/property/balcony-lounge-detail.jpg",
    title: "Balcony Lounge Detail",
    category: "Property",
    categories: ["Property", "Rooms"],
    description: "Relaxed private outdoor seating surrounded by potted palms and fresh Himalayan mountain air."
  },
  // Authentic Videos
  {
    id: "video-pool-fun",
    type: "video",
    src: "/media/videos/pool-experience.mp4",
    poster: "/media/pool/pool-mountain-view.jpg",
    title: "Poolside Joy & Mountain Forest",
    category: "Swimming Pool",
    categories: ["Swimming Pool", "Yoga & Wellness"],
    description: "Authentic footage of guests enjoying the mountain-view swimming pool framed by dense deodar and pine Himalayan slopes."
  },
  {
    id: "video-cottage-tour",
    type: "video",
    src: "/media/videos/cottage-walkthrough.mp4",
    poster: "/media/rooms/room-mountain-cottage-balcony.jpg",
    title: "Cottage & Bathroom Walkthrough",
    category: "Rooms",
    categories: ["Rooms", "Property"],
    description: "Walkthrough of the upper balcony, three-guest bedroom, and modern luxury bathroom with LED mirror and rain shower."
  },
  {
    id: "video-twilight-tour",
    type: "video",
    src: "/media/videos/twilight-retreat-tour.mp4",
    poster: "/media/property/cottage-garden-mountain-view.jpg",
    title: "Twilight Retreat Ambiance",
    category: "Property",
    categories: ["Property", "Mountain Views", "Yoga & Wellness"],
    description: "Evening tour through lantern-lit verandas, room 304, luxury bathroom, and twilight mountain balcony outlook."
  }
];

export const GALLERY_CATEGORIES = [
  "All",
  "Rooms",
  "Mountain Views",
  "Swimming Pool",
  "Yoga & Wellness",
  "Property",
  "Restaurant & Café"
];

// Highlight Experiences in Tapovan, Rishikesh
export const TAPOVAN_EXPERIENCES = [
  {
    title: "Daily Yoga & Mindful Meditation",
    description: "Immerse yourself in mindful morning asana and evening pranayama in our two dedicated yoga shalas.",
    tag: "Wellness"
  },
  {
    title: "Mountain View Pool Immersion",
    description: "Unwind after a day of spiritual exploration in our crystal-blue pool framed by Himalayan forest ridges.",
    tag: "Rejuvenation"
  },
  {
    title: "Sacred Ganges & Ganga Aarti",
    description: "Witness the divine evening Ganga Aarti at nearby Triveni Ghat or Parmarth Niketan, resonating with sacred bells.",
    tag: "Spiritual"
  },
  {
    title: "Nature Trails & Waterfall Treks",
    description: "Explore tranquil forested walking trails leading towards Neer Garh waterfall and panoramic ridge lookouts.",
    tag: "Adventure"
  }
];
