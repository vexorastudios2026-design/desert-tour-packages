import type {
  CurrencyCode,
  DesertExperienceCategory,
  ItineraryDay,
  RegionType,
} from "./types";

export interface SeedDestination {
  slug: string;
  name: string;
  country: string;
  region: RegionType;
  tagline: string;
  description: string;
  hero_image: string;
  best_season: string;
  highlights: string[];
  featured: boolean;
  sort_order: number;
}

export interface SeedPackage {
  slug: string;
  destination_slug: string;
  title: string;
  short_description: string;
  full_description: string;
  duration_days: number;
  duration_nights: number;
  duration_label: string;
  base_currency: CurrencyCode;
  adult_price_base: number;
  child_price_base: number;
  single_room_supplement_base: number;
  hotel_name: string;
  hotel_category: string;
  hotel_description: string;
  transport_mode: string;
  transport_description: string;
  inclusions: string[];
  exclusions: string[];
  important_info: string[];
  itinerary: ItineraryDay[];
  available_dates: string[];
  gallery: string[];
  max_guests_per_room: number;
  category_tags: string[];
  is_featured: boolean;
  is_popular: boolean;
  is_available: boolean;
  seats_available: number;
}

export interface CustomerReview {
  id: string;
  name: string;
  location: string;
  packageTitle: string;
  travelDateLabel: string;
  quote: string;
  isPlaceholder: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  location: string;
  credit: string;
}

/**
 * 7 EXCLUSIVE DESERT EXPERIENCE CATEGORIES
 * Maps directly to all requested desert tour focus areas.
 */
export const DESERT_EXPERIENCES: DesertExperienceCategory[] = [
  {
    slug: "desert-safari-packages",
    title: "Desert Safari Packages",
    shortTitle: "Desert Safaris",
    tagline: "Guided 4×4 dune drives, ridge viewpoints & traditional camp hospitality.",
    description:
      "Classic and extended desert drives across tall golden and red sand ridges led by licensed desert drivers, paired with calm sunset halts and refreshments.",
    durationHint: "5 – 6 Hours",
    image: "/images/red-dunes-horizon.jpg",
    imageAlt: "Rolling terracotta sand dunes under warm desert light for desert safari tours",
    filterTag: "Desert Safari Packages",
  },
  {
    slug: "desert-camping-experiences",
    title: "Desert Camping Experiences",
    shortTitle: "Desert Camping",
    tagline: "Canvas camp stays, warm lantern evenings & open-sky desert mornings.",
    description:
      "Overnight stays inside comfortable desert tent camps surrounded by dunes, with evening meals, quiet stargazing hours, and sunrise tea before return.",
    durationHint: "1 – 2 Nights",
    image: "/images/desert-camp.jpg",
    imageAlt: "Wooden boardwalk leading to striped canvas desert camp tents against sandstone cliffs",
    filterTag: "Desert Camping Experiences",
  },
  {
    slug: "evening-desert-tours",
    title: "Evening Desert Tours",
    shortTitle: "Evening Tours",
    tagline: "Golden-hour dune ridges, amber sunsets & lantern-lit camp dining.",
    description:
      "Unwind in the cooler late-afternoon desert hours with unhurried photo stops, sunset viewing from high crests, and traditional evening meals.",
    durationHint: "5 Hours",
    image: "/images/evening-sunset.jpg",
    imageAlt: "Glowing amber sun setting behind a tranquil dark desert ridge",
    filterTag: "Evening Desert Tours",
  },
  {
    slug: "morning-desert-tours",
    title: "Morning Desert Tours",
    shortTitle: "Morning Tours",
    tagline: "Crisp dawn air, wind-rippled untouched sand & serene camel trails.",
    description:
      "Beat the midday heat on quiet early departures featuring soft sunrise photography, light dune drives, gentle camel walks, and morning tea.",
    durationHint: "3.5 – 4 Hours",
    image: "/images/morning-dunes.jpg",
    imageAlt: "Soft morning sunrise casting warm light over footprints on rippled desert sand",
    filterTag: "Morning Desert Tours",
  },
  {
    slug: "private-desert-experiences",
    title: "Private Desert Experiences",
    shortTitle: "Private Tours",
    tagline: "Dedicated 4×4 vehicles, secluded dune seating & flexible departure pacing.",
    description:
      "Tailored for couples, photographers, and small private groups seeking quiet desert locations, custom schedules, and dedicated private dining setups.",
    durationHint: "6 Hours+",
    image: "/images/dubai-desert.jpg",
    imageAlt: "Tranquil private desert terrace pool overlooking Arabian dunes at dusk",
    filterTag: "Private Desert Experiences",
  },
  {
    slug: "premium-desert-adventures",
    title: "Premium Desert Adventures",
    shortTitle: "Premium Adventures",
    tagline: "Deep-dune off-road routes, sandboarding & multi-day desert expeditions.",
    description:
      "Higher-adrenaline routes exploring remote dune belts, towering sandstone desert ridges, and guided off-road buggy or sandboarding sessions.",
    durationHint: "6 Hours – 3 Days",
    image: "/images/dune-adventure.jpg",
    imageAlt: "Off-road desert buggies climbing sunlit golden sand dunes during an expedition",
    filterTag: "Premium Desert Adventures",
  },
  {
    slug: "family-desert-packages",
    title: "Family Desert Packages",
    shortTitle: "Family Packages",
    tagline: "Gentle dune pacing, shade lounges & engaging cultural evenings for all ages.",
    description:
      "Calm, family-friendly routes featuring mild dune drives suitable for children and elders, shaded seating, short camel walks, and folk performances.",
    durationHint: "4 – 5 Hours",
    image: "/images/camel-family.jpg",
    imageAlt: "Family travellers enjoying a calm guided camel ride across sunlit golden dunes",
    filterTag: "Family Desert Packages",
  },
];

/**
 * 4 EXCLUSIVE DESERT REGIONS (No unrelated beach, city, or mountain destinations)
 */
export const SEED_DESTINATIONS: SeedDestination[] = [
  {
    slug: "arabian-red-dunes",
    name: "Arabian Red Dunes",
    country: "UAE",
    region: "UAE",
    tagline: "Sweeping iron-rich red sand ridges designed for sunset & dawn safaris.",
    description:
      "An expansive belt of towering copper-red dunes within reach of Dubai, suited to classic afternoon safaris, sunrise drives, dune adventures, and overnight desert camps.",
    hero_image: "/images/hero-desert.jpg",
    best_season: "October – April",
    highlights: [
      "Tall red-gold sunset dune crests",
      "Licensed 4×4 desert drives & sandboarding",
      "Morning sunrise photo stops",
      "Lantern-lit desert camp evenings",
    ],
    featured: true,
    sort_order: 1,
  },
  {
    slug: "al-marmoom-reserve",
    name: "Al Marmoom Reserve",
    country: "UAE",
    region: "UAE",
    tagline: "Quiet protected desert habitat ideal for private dinners & unhurried evenings.",
    description:
      "A calm desert conservation landscape known for quieter horizons, traditional camp hospitality, starlit night skies, and serene private dining setups away from busy trails.",
    hero_image: "/images/dubai-desert.jpg",
    best_season: "October – April",
    highlights: [
      "Protected quiet dune horizons",
      "Private candlelit desert setups",
      "Unhurried evening cultural lounges",
      "Wildlife-aware slow desert drives",
    ],
    featured: true,
    sort_order: 2,
  },
  {
    slug: "liwa-empty-quarter",
    name: "Liwa Empty Quarter",
    country: "UAE",
    region: "UAE",
    tagline: "Remote dramatic dune horizons for multi-day premium desert expeditions.",
    description:
      "Bordering the vast Rub' al Khali, Liwa rewards travellers with towering solitude, remote sandstone escarpments, crisp night skies, and immersive multi-day desert journeys.",
    hero_image: "/images/desert-peaks.jpg",
    best_season: "November – March",
    highlights: [
      "Remote towering dune corridors",
      "Multi-day guided expedition pacing",
      "Low-light-pollution stargazing nights",
      "Oasis stops and heritage storytelling",
    ],
    featured: true,
    sort_order: 3,
  },
  {
    slug: "thar-jaisalmer",
    name: "Thar Desert, Jaisalmer",
    country: "India",
    region: "INDIA",
    tagline: "Golden Sam Sand Dunes, tented Rajasthan camps & gentle camel trails.",
    description:
      "India's iconic western desert invites families, couples, and travellers to experience golden rippled dunes, Rajasthani folk music evenings, camel trails, and winter camp stays.",
    hero_image: "/images/thar-sunset.jpg",
    best_season: "October – March",
    highlights: [
      "Sam Sand Dunes golden sunset views",
      "Royal canvas tent desert camping",
      "Guided sunrise camel walks",
      "Family-friendly cultural evenings",
    ],
    featured: true,
    sort_order: 4,
  },
];

const UPCOMING_DATES = [
  "2027-01-15",
  "2027-01-22",
  "2027-01-29",
  "2027-02-05",
  "2027-02-12",
  "2027-02-19",
  "2027-03-05",
  "2027-03-19",
];

/**
 * 9 EXCLUSIVE DESERT TOUR PACKAGES (SAMPLE DATA — PLACEHOLDER PRICING)
 * Prices and itineraries are strictly illustrative placeholders.
 * Replace with real approved supplier pricing, availability, and operational terms before launch.
 */
export const SEED_PACKAGES: SeedPackage[] = [
  {
    slug: "classic-red-dunes-desert-safari",
    destination_slug: "arabian-red-dunes",
    title: "Classic Red Dunes Desert Safari",
    short_description:
      "Afternoon 4×4 red-dune drive, golden sunset ridge stop, short camel walk, sandboarding, and evening camp dinner.",
    full_description:
      "An unhurried introduction to the Arabian Red Dunes. Depart in the afternoon in an air-conditioned 4×4 vehicle with a licensed desert driver, enjoy controlled dune driving and sandboarding along sunlit ridges, pause for sunset photography, and settle into a traditional desert camp for refreshments and dinner.",
    duration_days: 1,
    duration_nights: 0,
    duration_label: "6 Hours (Afternoon – Evening)",
    base_currency: "AED",
    adult_price_base: 280,
    child_price_base: 180,
    single_room_supplement_base: 450,
    hotel_name: "Traditional Desert Camp (Day Evening Access)",
    hotel_category: "Camp Hospitality (Sample)",
    hotel_description:
      "Open-air majlis seating area with woven carpets, shaded lounges, washroom facilities, and buffet dinner setup. Placeholder facility name — replace with confirmed partner camp.",
    transport_mode: "Shared 4×4 Land Cruiser (Private Upgrade Optional)",
    transport_description:
      "Pickup and drop-off from central city locations in a maintained 4×4 SUV. Exact pickup window is confirmed after booking approval.",
    inclusions: [
      "Return 4×4 desert transfers (shared vehicle — sample)",
      "Guided red-dunes drive with safety briefing",
      "Sandboarding equipment during dune stop",
      "Short guided camel walk near camp",
      "Sunset photography stop on dune ridge",
      "Welcome tea/coffee, dates, soft drinks & evening buffet dinner",
    ],
    exclusions: [
      "Personal travel or medical insurance",
      "Optional quad bike or dune buggy rentals",
      "Personal photographs, souvenirs & gratuities",
      "Applicable VAT / taxes (confirm before live launch)",
    ],
    important_info: [
      "Not recommended for pregnant guests, infants under 3, or travellers with severe back or heart conditions during active dune driving (calm bypass transfer available on request).",
      "Wear breathable clothing, sunglasses, and comfortable closed shoes or sandals easy to shake sand from. Bring a light layer during winter evenings (Nov–Feb).",
      "Eat a light meal 2–3 hours prior to departure if prone to motion sickness.",
      "Sample placeholder pricing & itinerary — confirm actual pickup times and menu options with the operator before live launch.",
    ],
    itinerary: [
      { day: 1, label: "15:00", title: "Pickup & Drive to Desert Margin", summary: "Depart city pickup point and transfer east toward the red sand belt." },
      { day: 2, label: "16:00", title: "Tyre Pressure Check & Briefing", summary: "Quick comfort stop before entering the dunes; driver reviews safety guidance." },
      { day: 3, label: "16:20", title: "Red Dunes Drive & Sandboarding", summary: "Scenic 4×4 ridge driving followed by optional sandboarding on soft slopes." },
      { day: 4, label: "17:30", title: "Sunset Halt & Photography", summary: "Pause at a quiet high crest as golden light softens across the ridges." },
      { day: 5, label: "18:15", title: "Desert Camp, Camel Walk & Dinner", summary: "Welcome refreshments, optional short camel walk, evening dinner, and gentle return by ~21:00." },
    ],
    available_dates: UPCOMING_DATES,
    gallery: ["/images/pkg-red-dunes-safari.jpg", "/images/pkg-quad-red.jpg", "/images/red-dunes-horizon.jpg", "/images/evening-sunset.jpg"],
    max_guests_per_room: 6,
    category_tags: ["Desert Safari Packages", "Evening Desert Tours"],
    is_featured: true,
    is_popular: true,
    is_available: true,
    seats_available: 24,
  },
  {
    slug: "overnight-desert-starlight-camp",
    destination_slug: "arabian-red-dunes",
    title: "Overnight Desert Starlight Camp",
    short_description:
      "Evening dune safari paired with a lantern-lit canvas tent stay, quiet stargazing night, campfire tea, and sunrise breakfast.",
    full_description:
      "Extend your desert evening into the calm silence of night. After a golden-hour dune drive and camp dinner, stay overnight in a furnished canvas desert tent away from city glare. Wake early for crisp sunrise light across untouched sand ridges and a freshly prepared breakfast before returning morning-side.",
    duration_days: 2,
    duration_nights: 1,
    duration_label: "1 Night / 2 Days",
    base_currency: "AED",
    adult_price_base: 790,
    child_price_base: 480,
    single_room_supplement_base: 350,
    hotel_name: "Starlight Canvas Camp (Sample Camp Name)",
    hotel_category: "Boutique Desert Tented Camp (Placeholder)",
    hotel_description:
      "Furnished canvas tents with bedding, lanterns, carpets, and access to clean shared/private washroom blocks (replace with verified camp specifications before launch).",
    transport_mode: "4×4 Desert Transfer Vehicle",
    transport_description:
      "Afternoon pickup and mid-morning return transfer between city hotels and the overnight desert camp.",
    inclusions: [
      "Return 4×4 desert transfers",
      "Sunset dune drive & sandboarding session",
      "1 night canvas tent accommodation with bedding & warm blankets",
      "Evening dinner, tea/coffee, water & morning breakfast",
      "Quiet evening campfire lounge & stargazing window",
      "Short sunrise camel walk option",
    ],
    exclusions: [
      "Airfare, visas & travel insurance",
      "Optional private buggy/quad experiences",
      "Personal items & gratuities",
      "Applicable VAT / taxes (confirm before live launch)",
    ],
    important_info: [
      "Desert temperatures drop significantly after midnight between November and March — bring warm knitwear or a light jacket.",
      "Pack a compact overnight bag; avoid hard-shell oversized suitcases for 4×4 luggage space.",
      "Power outlets inside tents may be limited; bring a charged phone power bank.",
      "Sample placeholder package — confirm exact tent amenities, en-suite status, and fire-safety clearances before launch.",
    ],
    itinerary: [
      { day: 1, label: "Day 1 · 15:30", title: "Arrival, Dunes & Sunset", summary: "Transfer to the red sand belt, enjoy guided dune driving, sandboarding, and sunset viewpoints." },
      { day: 2, label: "Day 1 · 18:30", title: "Lantern Dinner & Stargazing", summary: "Check into your tent, gather for evening dinner, then unwind by low lantern light under open desert skies." },
      { day: 3, label: "Day 2 · 06:15", title: "Sunrise Ridge & Morning Walk", summary: "Watch early morning light across fresh wind-rippled sand with tea and optional camel walk." },
      { day: 4, label: "Day 2 · 08:30", title: "Breakfast & Return Transfer", summary: "Fresh breakfast at camp followed by relaxed return drive to the city by ~10:30." },
    ],
    available_dates: UPCOMING_DATES,
    gallery: ["/images/pkg-starlight-camp.jpg", "/images/pkg-dome-camp.jpg", "/images/desert-camp.jpg", "/images/morning-dunes.jpg"],
    max_guests_per_room: 3,
    category_tags: ["Desert Camping Experiences", "Evening Desert Tours"],
    is_featured: true,
    is_popular: true,
    is_available: true,
    seats_available: 16,
  },
  {
    slug: "golden-hour-evening-dune-tour",
    destination_slug: "al-marmoom-reserve",
    title: "Golden Hour Evening Dune Tour",
    short_description:
      "Calm late-afternoon drive through protected conservation dunes with sunset seating, Arabic coffee, and traditional supper.",
    full_description:
      "Designed for travellers who prefer tranquil landscapes over fast-paced dune bashing. Travel smoothly through the quieter tracks of Al Marmoom Conservation Reserve, enjoy warm sunset vistas from an elevated majlis stop, and share traditional refreshments in unhurried desert calm.",
    duration_days: 1,
    duration_nights: 0,
    duration_label: "5 Hours (Evening)",
    base_currency: "AED",
    adult_price_base: 340,
    child_price_base: 210,
    single_room_supplement_base: 420,
    hotel_name: "Al Marmoom Conservation Majlis (Sample)",
    hotel_category: "Eco-Conscious Evening Camp (Placeholder)",
    hotel_description:
      "Low-profile woven lounge setting lit with soft lanterns and focused on quiet horizon views and regional hospitality.",
    transport_mode: "Smooth-Paced 4×4 Conservation Vehicle",
    transport_description:
      "Gentle off-road route prioritizing scenery, comfort, and wildlife-safe desert tracks.",
    inclusions: [
      "Return transfers from designated city zones",
      "Slow-paced scenic drive across reserve tracks",
      "Sunset viewpoint stop with bottled water & refreshments",
      "Traditional coffee/tea, dates & evening meal",
      "Basic stargazing orientation when skies are clear",
    ],
    exclusions: [
      "Personal expenses & gratuities",
      "Optional private photography services",
      "Travel insurance & visas",
      "Applicable VAT / taxes (confirm before live launch)",
    ],
    important_info: [
      "Gentle pacing makes this route suitable for seniors, families, and guests preferring minimal bumping.",
      "Do not litter or disturb desert flora and wildlife inside conservation zones.",
      "Placeholder package data — confirm permit requirements for conservation access prior to operating.",
    ],
    itinerary: [
      { day: 1, label: "15:30", title: "Hotel Pickup & Reserve Entry", summary: "Transfer to the conservation boundary with light commentary on desert ecology." },
      { day: 2, label: "16:45", title: "Scenic Horizon Drive", summary: "Unhurried drive across smooth dunes with photo stops at sunlit crests." },
      { day: 3, label: "17:40", title: "Golden Hour Majlis Stop", summary: "Settle into shaded floor cushions for sunset tea, dates, and calm horizons." },
      { day: 4, label: "18:45", title: "Evening Supper & Return", summary: "Traditional dinner under lantern glow, departing back to the city by ~20:30." },
    ],
    available_dates: UPCOMING_DATES,
    gallery: ["/images/evening-sunset.jpg", "/images/sunset-ridge.jpg", "/images/red-dunes-horizon.jpg", "/images/dubai-desert.jpg"],
    max_guests_per_room: 5,
    category_tags: ["Evening Desert Tours", "Desert Safari Packages"],
    is_featured: true,
    is_popular: true,
    is_available: true,
    seats_available: 20,
  },
  {
    slug: "sunrise-dunes-morning-safari",
    destination_slug: "arabian-red-dunes",
    title: "Sunrise Dunes Morning Safari",
    short_description:
      "Early-morning departure catching untouched wind-rippled sand, soft dawn light, guided dune drive, sandboarding & tea.",
    full_description:
      "Experience the desert at its cleanest and quietest hour. Early dawn reveals fresh ripples across sweeping dunes, cool crisp temperatures, and long dramatic shadows. Ideal for travellers with busy evenings or photographers chasing soft golden sunrise light.",
    duration_days: 1,
    duration_nights: 0,
    duration_label: "4 Hours (Early Morning)",
    base_currency: "AED",
    adult_price_base: 240,
    child_price_base: 150,
    single_room_supplement_base: 380,
    hotel_name: "No Overnight Stay (Morning Refreshment Stop)",
    hotel_category: "Morning Desert Rest Stop (Sample)",
    hotel_description:
      "Open desert rest point offering chilled water, warm tea/coffee, and clean restroom facilities during the morning session.",
    transport_mode: "Air-Conditioned 4×4 Vehicle",
    transport_description:
      "Early hotel pickup with direct return before midday heat sets in.",
    inclusions: [
      "Early morning pickup & return transfer",
      "Guided sunrise viewpoint stop",
      "Moderate dune drive (gentle option available)",
      "Sandboarding session on cool morning sand",
      "Tea/coffee, dates & bottled drinking water",
    ],
    exclusions: [
      "Full breakfast meal (unless upgraded)",
      "Optional quad/buggy ride",
      "Gratuities & personal travel insurance",
      "Applicable VAT / taxes (confirm before live launch)",
    ],
    important_info: [
      "Pickup times shift seasonally between ~04:45 and 06:00 to align with sunrise.",
      "Light long-sleeved layers and sunglasses are helpful against cool morning breeze and bright horizon glare.",
      "Placeholder pricing & schedule — verify seasonal sunrise slots before publishing.",
    ],
    itinerary: [
      { day: 1, label: "05:15", title: "Early Departure", summary: "Quiet morning transfer out of the city toward the dune margin." },
      { day: 2, label: "06:10", title: "Sunrise Crest Viewing", summary: "Arrive before first light to enjoy untouched dune ripples and long shadows." },
      { day: 3, label: "07:00", title: "Dune Drive & Sandboarding", summary: "Playful slopes and scenic viewpoints in crisp morning air." },
      { day: 4, label: "08:15", title: "Morning Refreshments & Return", summary: "Warm tea, dates, and return transfer dropping off by ~09:15." },
    ],
    available_dates: UPCOMING_DATES,
    gallery: ["/images/morning-dunes.jpg", "/images/pkg-camel-pastel.jpg", "/images/camel-shadows.jpg", "/images/hero-desert.jpg"],
    max_guests_per_room: 6,
    category_tags: ["Morning Desert Tours", "Desert Safari Packages"],
    is_featured: true,
    is_popular: true,
    is_available: true,
    seats_available: 18,
  },
  {
    slug: "private-dune-reserve-dinner",
    destination_slug: "al-marmoom-reserve",
    title: "Private Dune Reserve Dinner & Drive",
    short_description:
      "Exclusive private 4×4 vehicle, flexible pacing, secluded lantern-lit dune lounge, and private multi-course desert dinner.",
    full_description:
      "Reserved solely for your party — ideal for couples, milestone evenings, or photographers seeking silence and total scheduling flexibility. Travel in a dedicated 4×4 directly to a secluded dune valley prepared with carpets, warm brass lanterns, and private seated dining.",
    duration_days: 1,
    duration_nights: 0,
    duration_label: "6 Hours (Private Evening)",
    base_currency: "AED",
    adult_price_base: 1450,
    child_price_base: 650,
    single_room_supplement_base: 500,
    hotel_name: "Private Secluded Dune Setup (Al Marmoom Sample)",
    hotel_category: "Private Bespoke Dining Setup (Placeholder)",
    hotel_description:
      "Temporary low-impact private lounge with rugs, low timber dining table, lanterns, and dedicated host service.",
    transport_mode: "Exclusive Private 4×4 SUV",
    transport_description:
      "Dedicated vehicle and driver strictly for your booking group, with customizable pickup timing.",
    inclusions: [
      "Exclusive private 4×4 vehicle & driver",
      "Flexible departure & dune intensity pacing",
      "Private sunset viewing stop away from group camps",
      "Lantern-lit private dining setup with dedicated host",
      "Multi-course freshly prepared evening dinner & non-alcoholic beverages",
    ],
    exclusions: [
      "Special floral / decor requests (quoted separately)",
      "Professional photographer (available on request)",
      "Alcoholic beverages & personal gratuities",
      "Applicable VAT / taxes (confirm before live launch)",
    ],
    important_info: [
      "Dietary preferences (vegetarian, vegan, allergies) should be shared in Special Requests at least 48 hours prior.",
      "High winds or adverse weather may shift dining to a sheltered private camp terrace for safety.",
      "Minimum booking & exact per-group pricing must be confirmed with the supplier before live checkout.",
    ],
    itinerary: [
      { day: 1, label: "15:30", title: "Private Hotel Collection", summary: "Meet your dedicated driver in an exclusive 4×4 at your preferred time." },
      { day: 2, label: "16:30", title: "Tailored Dune Drive & Photo Stops", summary: "Choose energetic dune crests or calm scenic ridgelines according to comfort." },
      { day: 3, label: "17:45", title: "Secluded Sunset Toast", summary: "Quiet non-alcoholic welcome drinks overlooking empty dunes." },
      { day: 4, label: "18:30", title: "Private Lantern-Lit Dinner", summary: "Unhurried seated evening meal under open twilight skies; return around 21:30." },
    ],
    available_dates: UPCOMING_DATES,
    gallery: ["/images/dubai-desert.jpg", "/images/pkg-dome-camp.jpg", "/images/sunset-ridge.jpg", "/images/evening-sunset.jpg"],
    max_guests_per_room: 4,
    category_tags: ["Private Desert Experiences", "Evening Desert Tours"],
    is_featured: true,
    is_popular: true,
    is_available: true,
    seats_available: 10,
  },
  {
    slug: "liwa-empty-quarter-expedition",
    destination_slug: "liwa-empty-quarter",
    title: "Liwa Empty Quarter Heritage Expedition",
    short_description:
      "Multi-day guided journey deep into towering Liwa dunes with off-road adventure trails, remote camps & sandstone vistas.",
    full_description:
      "An elevated multi-day expedition crafted for travellers seeking scale, solitude, and deep-desert terrain far beyond standard half-day loops. Traverse towering dune corridors, explore remote desert escarpments, enjoy optional guided off-road dune buggy tracks, and spend two tranquil evenings under crisp low-light skies.",
    duration_days: 3,
    duration_nights: 2,
    duration_label: "2 Nights / 3 Days",
    base_currency: "AED",
    adult_price_base: 1850,
    child_price_base: 1100,
    single_room_supplement_base: 650,
    hotel_name: "Desert Edge Lodge & Remote Camp (Sample)",
    hotel_category: "Multi-Day Expedition Stays (Placeholder)",
    hotel_description:
      "1 night boutique desert lodge + 1 night remote expedition tent camp (replace with verified accommodations prior to launch).",
    transport_mode: "Expedition 4×4 Convoy (Private Option Available)",
    transport_description:
      "Long-range 4×4 vehicles equipped with desert communication gear, recovery kit, and cooler supplies.",
    inclusions: [
      "3-day guided expedition logistics & convoy transport",
      "2 nights accommodation (1 lodge + 1 desert camp — sample)",
      "Daily breakfasts, picnic lunches & evening dinners",
      "Guided off-road ridge trails & sandboarding",
      "Remote sunset viewpoints & dark-sky stargazing evening",
    ],
    exclusions: [
      "Optional licensed buggy / quad hire surcharge",
      "Travel & adventure activity insurance",
      "Personal camping gear preferences & gratuities",
      "Applicable VAT / taxes (confirm before live launch)",
    ],
    important_info: [
      "Mobile network coverage is intermittent or unavailable inside deep dune sections — share itinerary details with family prior to departure.",
      "Follow expedition lead vehicle guidance at all times during off-road segments.",
      "Sample placeholder itinerary — confirm safety certifications, vehicle recovery insurance, and exact lodge bookings before launch.",
    ],
    itinerary: [
      { day: 1, label: "Day 1", title: "Journey South to Liwa & First Ridge", summary: "Morning departure to the Empty Quarter margin, check-in to desert lodge, and late-afternoon dune sunset drive." },
      { day: 2, label: "Day 2", title: "Deep Dunes, Adventure Trail & Camp", summary: "Full-day expedition crossing scenic sandstone ridges and tall dune crests, settling into remote camp for dinner & stargazing." },
      { day: 3, label: "Day 3", title: "Dawn Solitude & Return Transfer", summary: "Calm sunrise walk over towering dunes, expedition breakfast, and scenic return afternoon transfer." },
    ],
    available_dates: UPCOMING_DATES,
    gallery: ["/images/desert-peaks.jpg", "/images/pkg-buggy-action.jpg", "/images/dune-adventure.jpg", "/images/pkg-quad-red.jpg"],
    max_guests_per_room: 3,
    category_tags: ["Premium Desert Adventures", "Desert Camping Experiences", "Private Desert Experiences"],
    is_featured: true,
    is_popular: true,
    is_available: true,
    seats_available: 12,
  },
  {
    slug: "royal-thar-dunes-camp",
    destination_slug: "thar-jaisalmer",
    title: "Royal Thar Dunes Tented Camp & Safari",
    short_description:
      "Overnight stay in golden Sam Sand Dunes with sunset camel trail, jeep drive, folk evening, bonfire & sunrise tea.",
    full_description:
      "Immerse yourself in the warm hospitality of the Thar Desert near Jaisalmer. Arrive at golden hour for a guided camel trail and open-jeep ridge excursion, gather around a lantern courtyard for regional Rajasthani dinner and folk music, and rest in a comfortable Swiss canvas tent.",
    duration_days: 2,
    duration_nights: 1,
    duration_label: "1 Night / 2 Days",
    base_currency: "INR",
    adult_price_base: 12500,
    child_price_base: 6500,
    single_room_supplement_base: 4500,
    hotel_name: "Thar Heritage Swiss Tent Camp (Sample)",
    hotel_category: "Boutique Desert Tented Camp (Placeholder)",
    hotel_description:
      "Attached-bath Swiss canvas tents with warm winter quilts, shaded verandas, and central dining courtyard. Placeholder camp name.",
    transport_mode: "Private AC SUV Transfer + Open Desert Jeep",
    transport_description:
      "Station/hotel pickup from Jaisalmer in an air-conditioned SUV, paired with short desert jeep dune drives.",
    inclusions: [
      "Return private transfer from Jaisalmer city / railway station",
      "1 night canvas tent stay with welcome drink",
      "Sunset camel trail & scenic jeep safari",
      "Evening Rajasthani folk gathering & vegetarian buffet dinner",
      "Morning breakfast & sunrise tea over the dunes",
    ],
    exclusions: [
      "Train or flight tickets to Jaisalmer",
      "Personal expenses, lunches & gratuities",
      "Travel insurance",
      "Applicable GST / taxes (confirm before live launch)",
    ],
    important_info: [
      "Carry valid government photo ID (Aadhaar / Passport / Driving Licence) as required for hotel/camp check-in under local regulations.",
      "Winter nights (December–January) in the Thar Desert can feel chilly — pack warm layers.",
      "Sample placeholder pricing — verify actual camp licensing, desert permits, and GST rate before live operation.",
    ],
    itinerary: [
      { day: 1, label: "Day 1 · 15:00", title: "Arrival at Sam Sand Dunes", summary: "Transfer from Jaisalmer, welcome refreshments, and check-in to your canvas tent." },
      { day: 2, label: "Day 1 · 17:00", title: "Sunset Camel Trail & Jeep Drive", summary: "Gentle trek over golden Sam dunes during sunset glow." },
      { day: 3, label: "Day 1 · 19:30", title: "Folk Courtyard & Desert Dinner", summary: "Traditional evening music, warm lighting, and freshly prepared regional dinner." },
      { day: 4, label: "Day 2 · 07:00", title: "Morning Quiet, Breakfast & Departure", summary: "Peaceful sunrise tea, breakfast, and return transfer to Jaisalmer by ~10:30." },
    ],
    available_dates: UPCOMING_DATES,
    gallery: ["/images/pkg-royal-thar-camp.jpg", "/images/thar-sunset.jpg", "/images/desert-camp.jpg", "/images/pkg-jaisalmer-cart.jpg"],
    max_guests_per_room: 3,
    category_tags: ["Desert Camping Experiences", "Desert Safari Packages"],
    is_featured: true,
    is_popular: true,
    is_available: true,
    seats_available: 20,
  },
  {
    slug: "family-gentle-dunes-evening",
    destination_slug: "thar-jaisalmer",
    title: "Family Gentle Dunes & Cultural Evening",
    short_description:
      "Multi-generational desert evening featuring calm dune drives, shaded seating, short camel walks & family-friendly dining.",
    full_description:
      "Thoughtfully paced for families travelling with children or grandparents. Skip aggressive off-road drops in favour of scenic gentle dune viewing, calm camel interactions supervised by local handlers, comfortable shaded lounge seating, and an early cultural dinner wrapped before late night.",
    duration_days: 1,
    duration_nights: 0,
    duration_label: "5 Hours (Family Evening)",
    base_currency: "INR",
    adult_price_base: 3800,
    child_price_base: 2100,
    single_room_supplement_base: 2800,
    hotel_name: "Family Courtyard Desert Lounge (Sample)",
    hotel_category: "Evening Desert Camp (Placeholder)",
    hotel_description:
      "Clean, well-lit courtyard seating with dedicated washrooms, gentle low-step entry, and mild spice options available on request.",
    transport_mode: "Private Family SUV (No High-Impact Bashing)",
    transport_description:
      "Comfortable door-to-door Jaisalmer pickup and calm road-to-dune approach suited for kids and older guests.",
    inclusions: [
      "Return private family SUV transfer from Jaisalmer",
      "Calm sunset viewpoint access with shaded mat/chair seating",
      "Short supervised family camel walk",
      "Evening folk showcase & mild family buffet dinner",
      "Bottled drinking water & warm evening tea",
    ],
    exclusions: [
      "Overnight tent accommodation",
      "Optional extra camel/jeep rides",
      "Personal souvenirs & gratuities",
      "Applicable GST / taxes (confirm before live launch)",
    ],
    important_info: [
      "Children must be accompanied and supervised by an adult during camel walks and dusk lighting hours.",
      "Let us know mild-spice, Jain, or allergy requirements in Special Requests when booking.",
      "Placeholder package content — replace with verified operator details prior to live launch.",
    ],
    itinerary: [
      { day: 1, label: "16:00", title: "Calm Family Pickup", summary: "Door-to-door pickup in an AC SUV straight toward the quieter dunes margin." },
      { day: 2, label: "17:00", title: "Gentle Dunes & Camel Walk", summary: "Leisurely sand walk and supervised camel introduction in soft late-afternoon light." },
      { day: 3, label: "18:00", title: "Sunset Seating & Tea", summary: "Relaxed chairs and woven rugs with hot tea and snacks while the sun dips." },
      { day: 4, label: "19:00", title: "Cultural Dinner & Early Return", summary: "Family-friendly folk evening and dinner, wrapping up for return transfer by ~21:00." },
    ],
    available_dates: UPCOMING_DATES,
    gallery: ["/images/camel-family.jpg", "/images/pkg-jaisalmer-cart.jpg", "/images/thar-sunset.jpg", "/images/morning-dunes.jpg"],
    max_guests_per_room: 5,
    category_tags: ["Family Desert Packages", "Evening Desert Tours"],
    is_featured: true,
    is_popular: true,
    is_available: true,
    seats_available: 24,
  },
  {
    slug: "thar-sunrise-camel-morning",
    destination_slug: "thar-jaisalmer",
    title: "Thar Sunrise Camel Trail & Morning Tea",
    short_description:
      "Quiet dawn camel walk along golden untouched Sam dunes with crisp photography light and freshly brewed masala chai.",
    full_description:
      "See the Thar Desert wake up in complete silence. Depart early before day-tour crowds reach the dunes, enjoy a slow guided camel trail along smooth rippled ridges, watch the horizon shift from cool slate to honey gold, and warm up over freshly prepared morning tea.",
    duration_days: 1,
    duration_nights: 0,
    duration_label: "3.5 Hours (Dawn Morning)",
    base_currency: "INR",
    adult_price_base: 2600,
    child_price_base: 1400,
    single_room_supplement_base: 1800,
    hotel_name: "Open Sunrise Dune Trail (No Stay)",
    hotel_category: "Morning Guided Trail (Sample)",
    hotel_description:
      "Guided early trail ending with hot tea and light local breakfast bites before returning to town.",
    transport_mode: "Private AC Transfer to Dune Margin",
    transport_description:
      "Direct dawn pickup from central Jaisalmer hotels with smooth return by late morning.",
    inclusions: [
      "Early-morning return city transfer",
      "Guided sunrise camel walk along quiet ridges",
      "Unrushed photography time during dawn light",
      "Fresh morning tea & light snacks",
      "Bottled drinking water",
    ],
    exclusions: [
      "Full hotel breakfast & personal expenses",
      "Optional jeep safari add-on",
      "Travel insurance & gratuities",
      "Applicable GST / taxes (confirm before live launch)",
    ],
    important_info: [
      "Wear light layers between October and March — early mornings feel notably cooler before sunrise.",
      "Closed footwear or sandals with straps help keep balance on soft sand.",
      "Sample placeholder rate — confirm animal-welfare standards and local permits before operating live tours.",
    ],
    itinerary: [
      { day: 1, label: "05:30", title: "Dawn Pickup", summary: "Quiet drive from Jaisalmer to the serene sunrise trail head." },
      { day: 2, label: "06:15", title: "Guided Camel Ridge Walk", summary: "Slow sunrise walk along soft untouched golden crests." },
      { day: 3, label: "07:15", title: "Sunrise Tea Stop", summary: "Freshly brewed morning tea and light bites facing the warming horizon." },
      { day: 4, label: "08:15", title: "Return to Town", summary: "Drop-off at your hotel or station by ~09:00." },
    ],
    available_dates: UPCOMING_DATES,
    gallery: ["/images/thar-sunset.jpg", "/images/camel-trail.jpg", "/images/camel-shadows.jpg", "/images/pkg-camel-pastel.jpg"],
    max_guests_per_room: 5,
    category_tags: ["Morning Desert Tours", "Family Desert Packages"],
    is_featured: false,
    is_popular: true,
    is_available: true,
    seats_available: 16,
  },
];

/**
 * DESERT GALLERY (All images visually verified, locally hosted, sourced cleanly)
 */
export const DESERT_GALLERY: GalleryItem[] = [
  {
    id: "gal-1",
    src: "/images/hero-desert.jpg",
    alt: "Layered copper-red sand dunes illuminated by golden sunset light",
    title: "Copper Ridge at Dusk",
    location: "Desert Dune Belt",
    credit: "Holger Uwe Schmitt · CC BY-SA 4.0",
  },
  {
    id: "gal-2",
    src: "/images/dubai-desert.jpg",
    alt: "Tranquil Arabian desert terrace pool overlooking rolling dunes at twilight",
    title: "Twilight Terrace Horizon",
    location: "Arabian Desert",
    credit: "Project Asset (from approved sample)",
  },
  {
    id: "gal-3",
    src: "/images/pkg-starlight-camp.jpg",
    alt: "Glowing desert camp tents beneath a starry night sky framed by sandstone cliffs",
    title: "Starlight Desert Camp",
    location: "Overnight Camp",
    credit: "Unsplash License",
  },
  {
    id: "gal-4",
    src: "/images/pkg-red-dunes-safari.jpg",
    alt: "Black 4x4 SUV driving across sweeping golden-red desert sand dunes",
    title: "4×4 Red Dunes Drive",
    location: "Arabian Red Dunes",
    credit: "Unsplash License",
  },
  {
    id: "gal-5",
    src: "/images/morning-dunes.jpg",
    alt: "Footprints winding across untouched wind-rippled dunes during crisp morning sunrise",
    title: "First Footprints at Dawn",
    location: "Morning Dune Trail",
    credit: "Unsplash License",
  },
  {
    id: "gal-6",
    src: "/images/thar-sunset.jpg",
    alt: "Golden Sam Sand Dunes of the Thar Desert near Jaisalmer glowing at sunset",
    title: "Sam Dunes Glow",
    location: "Thar Desert, Jaisalmer",
    credit: "Timothy A. Gonsalves · CC BY-SA 4.0",
  },
  {
    id: "gal-7",
    src: "/images/pkg-buggy-action.jpg",
    alt: "Off-road desert dune buggy kicking up golden sand along a desert trail",
    title: "Dune Buggy Expedition",
    location: "Adventure Dune Corridor",
    credit: "Unsplash License",
  },
  {
    id: "gal-8",
    src: "/images/pkg-dome-camp.jpg",
    alt: "Illuminated geodesic luxury desert camp domes glowing warmly in the night",
    title: "Desert Dome Sanctuary",
    location: "Boutique Camp Stay",
    credit: "Unsplash License",
  },
];

/**
 * DEMO PLACEHOLDER REVIEWS (LAYOUT PREVIEW ONLY)
 * Explicitly requested for demo presentation — unmistakably labelled as placeholders
 * with NO fabricated star ratings, NO "verified buyer" badges, and NO real-sounding fake identities.
 * Replace EVERY item with genuine, verified guest reviews before going live
 * (Consumer Protection Act, 2019 / CCPA Dark Patterns Guidelines, 2023 / ASCI).
 */
export const SUPPLIED_REVIEWS: CustomerReview[] = [
  {
    id: "demo-rev-1",
    name: "[Sample Guest Name — Placeholder 1]",
    location: "[City / Country]",
    packageTitle: "Classic Red Dunes Desert Safari",
    travelDateLabel: "Sample Layout Card",
    quote:
      "Placeholder review copy: Replace this block with genuine guest feedback describing pickup punctuality, 4×4 dune driving comfort, sunset views, and evening camp hospitality.",
    isPlaceholder: true,
  },
  {
    id: "demo-rev-2",
    name: "[Sample Guest Name — Placeholder 2]",
    location: "[City / Country]",
    packageTitle: "Overnight Desert Starlight Camp",
    travelDateLabel: "Sample Layout Card",
    quote:
      "Placeholder review copy: Replace with an authentic traveller reflection covering overnight canvas tent comfort, camp dinner quality, stargazing silence, and sunrise breakfast.",
    isPlaceholder: true,
  },
  {
    id: "demo-rev-3",
    name: "[Sample Guest Name — Placeholder 3]",
    location: "[City / Country]",
    packageTitle: "Royal Thar Dunes Tented Camp & Safari",
    travelDateLabel: "Sample Layout Card",
    quote:
      "Placeholder review copy: Replace with real customer comments about the Sam Sand Dunes sunset trail, family-friendly pacing, cultural evening, and INR/AED pricing clarity.",
    isPlaceholder: true,
  },
];

/**
 * DESERT TOUR FREQUENTLY ASKED QUESTIONS
 */
export const DESERT_FAQS: FaqItem[] = [
  {
    id: "faq-season",
    question: "What is the best time of year to book a desert tour?",
    answer:
      "Both the Arabian Desert (UAE) and the Thar Desert (Jaisalmer, India) are most comfortable between October and April, when afternoon heat moderates and early mornings and camp evenings feel crisp. Exact weather windows vary by month.",
  },
  {
    id: "faq-currency",
    question: "How do INR and AED currency switching and estimates work?",
    answer:
      "Each package stores its original base currency (AED for Arabian Desert tours, INR for Thar Desert tours). Switching between ₹ INR and د.إ AED in the header updates all displayed estimates using the configurable sample exchange rate carried from the approved reference template. Final billing currency and taxes are always confirmed before live payment.",
  },
  {
    id: "faq-wear",
    question: "What should we wear and bring on a desert safari or camp stay?",
    answer:
      "Lightweight breathable clothes, sunglasses, sunscreen, and sandals or closed shoes easy to shake sand from work well during daytime. Between November and February, temperatures drop rapidly after sunset — bring a light jacket or warm knit layer for evening and overnight camps.",
  },
  {
    id: "faq-family",
    question: "Are desert tours suitable for children, families, and senior travellers?",
    answer:
      "Yes — select our Family Desert Packages or gentle-paced Evening/Morning tours, which avoid steep dune bashing. Guests with pregnancy, infant travel, or back/heart conditions should choose calm bypass transfers directly to the camp and let us know in Special Requests.",
  },
  {
    id: "faq-private",
    question: "Can we book a private 4×4 vehicle or custom departure schedule?",
    answer:
      "Yes. Our Private Desert Experiences include a dedicated 4×4 vehicle and flexible pickup pacing. You can also mention private vehicle requests or celebration notes inside the booking form's optional Special Requests field.",
  },
  {
    id: "faq-booking",
    question: "When is a booking officially confirmed?",
    answer:
      "A booking is never treated as confirmed simply by filling out a form. In live operation, confirmation happens only after server-verified payment receipt and supplier availability confirmation. In this preview environment, checkout runs in clearly labelled DEMO PAYMENT MODE with no real charges.",
  },
  {
    id: "faq-diet",
    question: "Can dietary requirements (vegetarian, vegan, Jain, allergies) be accommodated?",
    answer:
      "Please list any dietary preferences or food allergies in the Special Requirements box during booking or on the Contact form so the partner camp kitchen can confirm availability in advance.",
  },
  {
    id: "faq-cancel",
    question: "What is your cancellation and weather rescheduling policy?",
    answer:
      "Our draft Cancellation & Refund Policy outlines illustrative refund windows and settlement timelines. Final supplier-specific terms — including sandstorm or extreme weather rescheduling — will be confirmed and approved prior to live launch.",
  },
];
