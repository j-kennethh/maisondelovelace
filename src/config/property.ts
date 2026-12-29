/**
 * ============================================================================
 *  MAISON DE LOVELACE — PROPERTY CONFIGURATION
 * ============================================================================
 *  Update all rates, blocked dates, gallery photos, house rules, and links
 *  right here. No UI component edits are required for day-to-day updates.
 */

export interface PricingTier {
  id: string;
  label: string;
  minGuests: number;
  maxGuests: number;
  /** Nightly rate in Philippine Pesos (PHP / ₱) */
  nightlyRate: number;
}

export type GalleryCategory = 'all' | 'exterior' | 'interiors' | 'bedrooms';

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
  category: Exclude<GalleryCategory, 'all'>;
  /** Optional subtle grid span hint on larger screens */
  featured?: boolean;
}

export interface AmenityItem {
  id: string;
  name: string;
  description: string;
  icon:
    | 'sofa'
    | 'wifi'
    | 'kitchen'
    | 'parking'
    | 'balcony'
    | 'lawn'
    | 'shower'
    | 'pool';
}

export interface HouseRule {
  title: string;
  detail: string;
}

/* --------------------------------------------------------------------------
 *  1. GUEST LIMITS & TIERED NIGHTLY RATES (PHP ₱)
 * --------------------------------------------------------------------------
 *  Edit `nightlyRate` below whenever you adjust seasonal or regular pricing.
 */
export const MIN_GUESTS = 1;
export const MAX_GUESTS = 15;

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'tier-1-4',
    label: '1–4 pax',
    minGuests: 1,
    maxGuests: 4,
    nightlyRate: 10000,
  },
  {
    id: 'tier-5-8',
    label: '5–8 pax',
    minGuests: 5,
    maxGuests: 8,
    nightlyRate: 15000,
  },
  {
    id: 'tier-9-12',
    label: '9–12 pax',
    minGuests: 9,
    maxGuests: 12,
    nightlyRate: 20000,
  },
  {
    id: 'tier-13-15',
    label: '13–15 pax',
    minGuests: 13,
    maxGuests: 15,
    nightlyRate: 25000,
  },
];

/* --------------------------------------------------------------------------
 *  2. BLOCKED / UNAVAILABLE DATES ("YYYY-MM-DD")
 * --------------------------------------------------------------------------
 *  Add dates that are already booked or reserved for maintenance.
 *  Guests cannot pick these dates or select a stay that spans across them.
 *
 *  NOTE: The dates below are placeholder examples—replace them with your
 *  actual calendar bookings.
 */
export const BLOCKED_DATES: string[] = [
  '2027-01-08',
  '2027-01-09',
  '2027-01-10',
  '2027-01-22',
  '2027-01-23',
];

/* --------------------------------------------------------------------------
 *  3. CONTACT, MESSENGER & SOCIAL LINKS
 * -------------------------------------------------------------------------- */
export const CONTACT = {
  /** Numeric Facebook Page ID used for `https://m.me/<id>?text=...` */
  messengerPageId: '61593743022336',
  /** Official Facebook Page URL */
  facebookPageUrl: 'https://www.facebook.com/profile.php?id=61593743022336',
  /** Direct contact note shown in footer & booking confirmation */
  bookingNote:
    'Availability, payments, and key collection are arranged directly with our host via Facebook Messenger.',
};

/* --------------------------------------------------------------------------
 *  4. CORE PROPERTY DETAILS & HERO CONTENT
 * -------------------------------------------------------------------------- */
export const PROPERTY = {
  name: 'Maison de Lovelace',
  shortTagline: 'Your private two-story family retreat in the Philippines',
  locationLabel: 'Private Family Villa · Philippines',
  heroEyebrow: 'Boutique Family Retreat',
  heroImage: '/images/hero.jpg',
  heroImageAlt:
    'Maison de Lovelace two-story cream villa with stone pillars, dark bronze railings, arched windows, palm trees, and lit swimming pool at sunset',
  logoImage: '/images/logo.jpg',
  aboutHeading: 'Timeless warmth meets tropical ease',
  aboutParagraphs: [
    'Framed by swaying palms, stacked stone pillars, and glowing arched windows, Maison de Lovelace is designed for unhurried family gatherings and intimate group getaways. Every stay grants your group private access to the entire two-story villa and its sunlit grounds.',
    'Step through the grand arched doorway into a soaring double-height foyer and illuminated curved staircase, spend afternoons lounging by the tiled pool or out on the expansive lawn, and wind down together on the patterned wrap-around balcony with gated on-site parking for total peace of mind.',
  ],
  aboutHighlights: [
    { value: '2 Stories', label: 'Whole-Villa Privacy' },
    { value: 'Up to 15', label: 'Guests Comfortable' },
    { value: 'Pool & Lawn', label: 'Outdoor Grounds' },
    { value: 'Gated', label: 'Private Parking' },
  ],
  aboutImages: {
    primary: {
      src: '/images/main_door.jpg',
      alt: 'Grand arched dark wood main door opening into the marble foyer, curved staircase, and dining area',
    },
    secondary: {
      src: '/images/stairs_2.jpg',
      alt: 'Second-floor view overlooking the lit crystal chandelier, curved wooden staircase, and double-height foyer',
    },
  },
};

/* --------------------------------------------------------------------------
 *  5. PHOTO GALLERY
 * --------------------------------------------------------------------------
 *  Drop new photos into `public/images/` and add an entry here.
 *  Categories: 'exterior' | 'interiors' | 'bedrooms'
 */
export const GALLERY_CATEGORIES: { id: GalleryCategory; label: string }[] = [
  { id: 'all', label: 'All Photos' },
  { id: 'exterior', label: 'Exterior & Balcony' },
  { id: 'interiors', label: 'Foyer & Living' },
  { id: 'bedrooms', label: 'Bedrooms & Baths' },
];

export const GALLERY_IMAGES: GalleryImage[] = [
  {
    id: 'villa-sunset',
    src: '/images/hero.jpg',
    alt: 'Full exterior view of Maison de Lovelace with swimming pool at sunset',
    title: 'Twilight Villa & Pool',
    caption:
      'Cream facade, stone-clad columns, dark bronze railings, and a lit tiled swimming pool framed by palms.',
    category: 'exterior',
    featured: true,
  },
  {
    id: 'grand-entry',
    src: '/images/main_door.jpg',
    alt: 'Arched main entrance opening to the curved staircase and dining space',
    title: 'Grand Arched Entrance',
    caption:
      'Step through the arched double door into a bright marble foyer leading to the dining room and upper floor.',
    category: 'interiors',
  },
  {
    id: 'illuminated-stairs',
    src: '/images/stairs_1.jpg',
    alt: 'Curved wood staircase with warm under-step LED lighting and tall arched windows',
    title: 'Curved Illuminated Staircase',
    caption:
      'Warm under-step lighting traces the sweeping timber staircase beneath tall arched windows.',
    category: 'interiors',
    featured: true,
  },
  {
    id: 'wrap-balcony',
    src: '/images/balcony.jpg',
    alt: 'Patterned-tile wrap-around balcony with dark metal railings overlooking greenery',
    title: 'Wrap-Around Balcony',
    caption:
      'Breezy upper-level balcony finished in patterned tiles with sweeping views of the surrounding greenery.',
    category: 'exterior',
  },
  {
    id: 'master-suite',
    src: '/images/master_bedroom.jpg',
    alt: 'Master bedroom with tufted bed, arched window, warm cove lighting, and balcony doors',
    title: 'Master Suite',
    caption:
      'Spacious primary bedroom with warm cove lighting, ceiling fan, arched window, and direct balcony access.',
    category: 'bedrooms',
    featured: true,
  },
  {
    id: 'foyer-overview',
    src: '/images/stairs_2.jpg',
    alt: 'Overhead gallery view of the foyer chandelier and curved staircase',
    title: 'Double-Height Gallery',
    caption:
      'A dramatic second-floor overlook highlighting the glowing crystal chandelier and grand entryway.',
    category: 'interiors',
  },
  {
    id: 'sliding-terrace',
    src: '/images/sliding_door.jpg',
    alt: 'Sunlit glass sliding doors opening to a patterned balcony bench and lush trees',
    title: 'Sunlit Terrace Doors',
    caption:
      'Full-height glass doors invite morning sunlight and open straight onto a quiet seating area overlooking the trees.',
    category: 'exterior',
  },
  {
    id: 'bedroom-two',
    src: '/images/bedroom_2.jpg',
    alt: 'Bright second bedroom with balcony double doors, arched window, and cove lighting',
    title: 'Balcony Bedroom',
    caption:
      'Airy guest bedroom framed by arched casements and double doors opening onto the tiled balcony.',
    category: 'bedrooms',
  },
  {
    id: 'crystal-chandelier',
    src: '/images/chandelier.jpg',
    alt: 'Multi-tiered crystal chandelier glowing in front of an arched upper window at night',
    title: 'Evening Chandelier Glow',
    caption:
      'A multi-tier crystal chandelier casts a soft golden reflection across the arched transom window.',
    category: 'interiors',
  },
  {
    id: 'bedroom-three',
    src: '/images/bedroom_3.jpg',
    alt: 'Cozy third bedroom with iron bed frame, dual arched windows, and cove lighting',
    title: 'Garden-View Bedroom',
    caption:
      'Quiet guest room featuring dual arched windows overlooking tropical foliage and warm ambient lighting.',
    category: 'bedrooms',
  },
  {
    id: 'high-ceiling',
    src: '/images/high_ceiling.jpg',
    alt: 'Soaring double-height foyer ceiling filled with natural daylight from arched windows',
    title: 'High-Ceiling Atrium',
    caption:
      'Soaring vertical lines and expansive transom windows flood the central hall with natural daylight.',
    category: 'interiors',
  },
  {
    id: 'arched-windows-dusk',
    src: '/images/windows.jpg',
    alt: 'Exterior arched windows glowing warmly beside vintage-style wall sconces at dusk',
    title: 'Arched Windows at Dusk',
    caption:
      'Signature arched framing and warm bronze-toned sconces illuminate the villa facade every evening.',
    category: 'exterior',
  },
  {
    id: 'ensuite-slate',
    src: '/images/bedroom_2_toilet.jpg',
    alt: 'Modern bathroom with slate feature wall, brass rain shower, and arched gold mirror',
    title: 'Slate & Brass Ensuite',
    caption:
      'Contemporary bath finished with textured slate tiles, brushed brass rain shower, and gold-framed mirror.',
    category: 'bedrooms',
  },
  {
    id: 'ensuite-navy',
    src: '/images/bedroom_3_toilet.jpg',
    alt: 'Modern bathroom with deep navy tiled shower wall, brass rain shower, and vanity mirror',
    title: 'Midnight Tile Ensuite',
    caption:
      'Sleek guest bathroom with glossy deep navy shower tiles, marble niche, and brushed brass fixtures.',
    category: 'bedrooms',
  },
];

/* --------------------------------------------------------------------------
 *  6. AMENITIES
 * -------------------------------------------------------------------------- */
export const AMENITIES: AmenityItem[] = [
  {
    id: 'lounge',
    name: 'Private Lounge',
    description:
      'Relax together in a spacious, sunlit indoor lounge framed by arched windows and high ceilings.',
    icon: 'sofa',
  },
  {
    id: 'wifi',
    name: 'High-Speed Wi-Fi',
    description:
      'Stay effortlessly connected for streaming, remote work, or sharing vacation memories online.',
    icon: 'wifi',
  },
  {
    id: 'kitchen',
    name: 'Full Kitchen',
    description:
      'Prepare family feasts and morning coffee with a dedicated kitchen and adjacent dining area.',
    icon: 'kitchen',
  },
  {
    id: 'parking',
    name: 'Gated Parking',
    description:
      'Secure, enclosed on-site parking driveway inside the villa grounds for easy arrival and peace of mind.',
    icon: 'parking',
  },
  {
    id: 'balcony',
    name: 'Wrap-Around Balcony',
    description:
      'Upper-floor tiled terrace with dark bronze railings ideal for sunrise coffee and golden-hour breezes.',
    icon: 'balcony',
  },
  {
    id: 'lawn',
    name: 'Expansive Lawn',
    description:
      'Generous green lawn space surrounded by palms for kids to play and families to gather outdoors.',
    icon: 'lawn',
  },
  {
    id: 'shower',
    name: 'Hot Shower',
    description:
      'Modern tiled ensuites equipped with brushed brass rain showers and reliable hot water.',
    icon: 'shower',
  },
  {
    id: 'pool',
    name: 'Private Swimming Pool',
    description:
      'Lit tiled swimming pool with a shallow lounge section reserved exclusively for your group.',
    icon: 'pool',
  },
];

/* --------------------------------------------------------------------------
 *  7. LOCATION & GOOGLE MAPS
 * --------------------------------------------------------------------------
 *  Replace `googleMapsEmbedUrl` with your exact Google Maps Share -> Embed URL
 *  and `googleMapsLink` with your pin's direct Google Maps link.
 */
export const LOCATION = {
  heading: 'Find Your Sanctuary',
  addressSummary: 'Replace with your exact barangay, city, and province, Philippines',
  directionsNote:
    'Exact pin location, landmark instructions, and gate access details will be shared via Messenger once your booking is confirmed.',
  /** Placeholder Google Maps embed URL — swap with your property's iframe `src` */
  googleMapsEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7913456.609581755!2d117.16384245!3d12.7503486!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x324053215f87de63%3A0x784790ef7a29da57!2sPhilippines!5e0!3m2!1sen!2sph!4v1700000000000!5m2!1sen!2sph',
  /** Direct link for the "Open in Google Maps" button */
  googleMapsLink: 'https://www.google.com/maps/search/?api=1&query=Philippines',
};

/* --------------------------------------------------------------------------
 *  8. CHECK-IN / CHECK-OUT & HOUSE RULES
 * -------------------------------------------------------------------------- */
export const SCHEDULE = {
  checkInTime: '2:00 PM',
  checkOutTime: '12:00 PM',
};

export const HOUSE_RULES: HouseRule[] = [
  {
    title: 'Registered Guests Only',
    detail:
      'Maximum of 15 overnight guests. Please confirm your final headcount via Messenger before arrival.',
  },
  {
    title: 'Quiet Hours',
    detail:
      'Kindly keep outdoor music and loud noise down starting 10:00 PM to keep the neighborhood peaceful.',
  },
  {
    title: 'Smoke-Free Interiors',
    detail:
      'Smoking and vaping are strictly prohibited inside the villa. Please use designated outdoor areas only.',
  },
  {
    title: 'Pool & Balcony Safety',
    detail:
      'No lifeguard on duty. Children must be supervised at all times near the swimming pool and upper balconies.',
  },
  {
    title: 'Care for the Villa',
    detail:
      'Please treat Maison de Lovelace like home, switch off lights and AC when stepping out, and report any accidental damage promptly.',
  },
];
