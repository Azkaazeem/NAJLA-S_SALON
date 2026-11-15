export type RoutePath = '/' | '/services' | '/lookbook' | '/blog' | '/about' | '/contact';

export interface ServiceItem {
  id: string;
  name: string;
  category: 'bridal' | 'party' | 'hair' | 'skincare' | 'nails' | 'institute';
  categoryLabel: string;
  pricePkr: number;
  priceDisplay: string;
  duration: string;
  description: string;
  includes: string[];
  featured?: boolean;
  image: string;
}

export interface InstituteCourse {
  id: string;
  title: string;
  badge: string;
  duration: string;
  certification: string;
  description: string;
  modules: string[];
  image: string;
  serviceId: string;
}

export interface InternationalBrand {
  name: string;
  origin: string;
  specialty: string;
  description: string;
}

export interface LookbookItem {
  id: string;
  title: string;
  category: 'Bridal' | 'Party Looks' | 'Hair' | 'Skincare' | 'Salon Tour';
  subtitle: string;
  artistNote: string;
  duration: string;
  image: string;
  aspect: 'tall' | 'wide' | 'standard';
  serviceId: string;
}

export interface BlogArticle {
  id: string;
  slug: string;
  title: string;
  tag: string;
  readTime: string;
  publishedDate: string;
  author: string;
  excerpt: string;
  image: string;
  keyTakeaways: string[];
  sections: {
    heading: string;
    body: string;
  }[];
}

export interface Testimonial {
  id: string;
  category: string;
  clientName: string;
  occasion: string;
  rating: string;
  date: string;
  quote: string;
}

export interface BranchInfo {
  id: string;
  name: string;
  badge: string;
  rating: string;
  reviewsCount: string;
  address: string;
  plusCode?: string;
  phone: string;
  hours: string;
  isFlagship?: boolean;
  specialties: string[];
  mapUrl: string;
}

export const IMAGES = {
  heroSalon: '/src/assets/images/hero_salon_interior_1793939326553.jpg',
  bridalPortrait: '/src/assets/images/bridal_artistry_portrait_1793939328051.jpg',
  partyHairBalayage: '/src/assets/images/party_hair_balayage_1793939329744.jpg',
  hydraGlowFacial: '/src/assets/images/hydra_glow_facial_1793939331852.jpg',
  nailArtManicure: '/src/assets/images/nail_art_manicure_1793939332807.jpg',
} as const;

export const BUSINESS_INFO = {
  name: "Najla's Beauty Clinic & Institute",
  shortName: "Najla's Beauty Clinic",
  instituteName: "Najla's Beauty Institute",
  founders: 'Ms. Najla Hakeem & Mr. Hakeem Abdul',
  website: 'najlabeautyclinic.com',
  email: 'info@najlabeautyclinic.com',
  tagline: 'Where Elegance Meets Artistry',
  category: 'Ladies Beauty Clinic, Bridal Studio & Professional Training Institute',
  badgeText: '8 Branches Across Karachi · Founded by Ms. Najla Hakeem & Mr. Hakeem Abdul',
  locationBadge: 'Gulistan-e-Johar · Tariq Road · Gulshan · Nazimabad · Safoora · Malir Cantt',
  address:
    'A-206, Long Life Bungalows, Block-17, Gulistan-e-Johar, Near Hill Top Banquet, Karachi.',
  plusCode: 'Block-17 Gulistan-e-Johar, Karachi',
  phone: '+92 333 5909952',
  phoneClean: '923335909952',
  landline: '021-34622539 | 0335-0262993',
  workingHours: 'Mon – Sun: 11:00 AM – 8:30 PM',
  whatsappUrl: 'https://wa.me/923335909952',
  instagramUrl: 'https://instagram.com/najlabeautyclinic',
  facebookUrl: 'https://facebook.com/najlasbeautyclinic',
  youtubeUrl: 'https://youtube.com/@najlasbeautyclinic',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Najlas+Beauty+Clinic+Karachi',
};

export const INTERNATIONAL_BRANDS: InternationalBrand[] = [
  {
    name: 'Guinot Paris',
    origin: 'France · Clinical Skincare',
    specialty: 'Hydradermie, Oxygenating & Anti-Aging Facials',
    description:
      'Authentic French Guinot cellular energy facials and brightening treatments for luminous bridal and event skin.',
  },
  {
    name: 'Dr. Rimpler',
    origin: 'Germany · Dermocosmetics',
    specialty: 'Skin Brightening, Pigmentation & Hydra Care',
    description:
      'Award-winning German dermo-cosmetic ampoules and masks for deep hydration, tan removal, and pore refinement.',
  },
  {
    name: 'CHI Haircare',
    origin: 'USA · Silk Hair Therapy',
    specialty: 'Silk Keratin, Ammonia-Free Color & Thermal Care',
    description:
      'Original American CHI ionic smoothing, protein reconstruction, and frizz-free silk treatments.',
  },
  {
    name: 'Schwarzkopf Professional',
    origin: 'Germany · Hair Color & Care',
    specialty: 'IGORA Royal Color, BlondMe Balayage & Fibre Clinix',
    description:
      'Precision German hair color, dimensional highlights, and bond-building hair repair across all 8 branches.',
  },
  {
    name: "L'Oréal Professionnel",
    origin: 'Paris · Salon Hair Artistry',
    specialty: 'X-Tenso Moisturist, Majirel & Absolut Repair',
    description:
      'Trusted Parisian hair smoothing, glossy global color, and deep conditioning hair spa rituals.',
  },
];

export const INSTITUTE_COURSES: InstituteCourse[] = [
  {
    id: 'course-bridal-makeup',
    title: 'Professional Bridal & Signature Makeup Diploma',
    badge: 'Flagship Makeup Course',
    duration: 'Hands-On Practical Training',
    certification: "Official Najla's Beauty Institute Diploma",
    description:
      'Master Bridal, Engagement, Nikah, Signature, Mehndi, Model, and Party makeup techniques under senior artists.',
    modules: [
      'Skin undertone analysis & long-wear HD waterproof base',
      'Barat, Walima, Nikah, Mehndi & Model eye makeup blending',
      'Face sculpting, 3D lash application & bridal dupatta/jewelry setting',
    ],
    image: IMAGES.bridalPortrait,
    serviceId: 'institute-makeup-diploma',
  },
  {
    id: 'course-hair-chemical',
    title: 'Advanced Hair Styling, Cutting & Chemical Mastery',
    badge: 'Chi · Schwarzkopf · L’Oréal Training',
    duration: 'Practical Lab & Theory',
    certification: "Official Najla's Beauty Institute Diploma",
    description:
      'Complete professional training in haircuts, bridal updos, color theory, highlights, balayage, Keratin, and Extenso.',
    modules: [
      'Precision layer cuts, blow-dry & bridal hair styling',
      'Schwarzkopf & L’Oréal color wheel, root touch-up & balayage',
      'CHI Silk Keratin, rebonding & damaged hair protein therapy',
    ],
    image: IMAGES.partyHairBalayage,
    serviceId: 'institute-hair-diploma',
  },
  {
    id: 'course-clinical-skin',
    title: 'International Esthetics & Clinical Skincare Course',
    badge: 'Guinot & Dr. Rimpler Protocols',
    duration: 'Clinical Facial Training',
    certification: "Official Najla's Beauty Institute Diploma",
    description:
      'Learn professional skin diagnosis, Hydra-glow facials, ultrasonic pore care, and international Guinot & Dr. Rimpler protocols.',
    modules: [
      'Skin type diagnosis, hygiene & facial massage pressure points',
      'Guinot Paris & German Dr. Rimpler brightening facial rituals',
      'Pre-bridal skin prep, waxing, threading & spa manicure-pedicure',
    ],
    image: IMAGES.hydraGlowFacial,
    serviceId: 'institute-skin-diploma',
  },
  {
    id: 'course-mehndi-cosmetology',
    title: 'Bridal Mehndi Art & Complete Salon Management',
    badge: 'All-in-One Career Program',
    duration: 'Complete Beauty & Academy Track',
    certification: "Official Najla's Beauty Institute Certificate",
    description:
      'Intricate Bridal, Pakistani, Indian, and Arabic Mehndi artistry combined with complete salon management training.',
    modules: [
      'Bridal full-hand, Pakistani, Indian & modern Arabic Mehndi',
      'Client consultation, bridal booking management & salon hygiene',
      'Portfolio building for launching your own salon career',
    ],
    image: IMAGES.nailArtManicure,
    serviceId: 'institute-cosmetology-master',
  },
];

export const MARQUEE_ITEMS = [
  'BRIDAL, NIKAH & SIGNATURE MAKEUP',
  'GUINOT & DR. RIMPLER FACIALS',
  'CHI, SCHWARZKOPF & L’ORÉAL HAIR',
  'BRIDAL, PAKISTANI & ARABIC MEHNDI',
  "NAJLA'S BEAUTY INSTITUTE COURSES",
];

export const PHILOSOPHY_PILLARS = [
  {
    index: '01',
    title: 'Signature Bridal & Event Artistry',
    subtitle: 'Led by Ms. Najla Hakeem & Senior Artists',
    description:
      'Flawless Bridal, Engagement, Nikah, Signature, Mehndi, Model, and Party makeovers tailored to your natural undertone.',
    metric: 'All 7 Signature Makeup Packages',
  },
  {
    index: '02',
    title: 'International Skin & Hair Brands',
    subtitle: 'Guinot · Dr. Rimpler · Chi · Schwarzkopf · L’Oréal',
    description:
      'We exclusively use 100% authentic Guinot Paris, German Dr. Rimpler, American Chi, Schwarzkopf, and L’Oréal across all branches.',
    metric: '5 Global Partner Brands',
  },
  {
    index: '03',
    title: "8 Karachi Branches & Beauty Institute",
    subtitle: 'Salon Network + Certified Training Academy',
    description:
      'With 8 branches across Karachi and professional Hair, Skin, Makeup, and Mehndi courses at Najla’s Beauty Institute.',
    metric: '8 Branches + Beauty Institute',
  },
];

export const SIGNATURE_HIGHLIGHTS = [
  {
    id: 'sig-bridal',
    serviceId: 'bridal-barat-signature',
    number: '01',
    title: 'Bridal, Nikah & Signature Makeup',
    category: 'Barat, Walima, Nikah & Engagement',
    priceFrom: 'Custom Bridal Package',
    duration: 'Complete Bridal Suite',
    description:
      'Signature Bridal, Engagement, Nikah, and Model makeup with HD base, lashes, hair styling, jewelry, and dupatta setting.',
    image: IMAGES.bridalPortrait,
  },
  {
    id: 'sig-party',
    serviceId: 'party-hd-glam',
    number: '02',
    title: 'Party, Mehndi & Model Makeup',
    category: 'Occasion, Shoot & Event Glam',
    priceFrom: 'Signature Glam Session',
    duration: 'Makeup + Hair Styling',
    description:
      'Soft dewy glam, Mehndi night looks, Model shoots, and evening party makeup paired with curls, blow-dry, or updos.',
    image: IMAGES.partyHairBalayage,
  },
  {
    id: 'sig-hair',
    serviceId: 'hair-balayage-luxury',
    number: '03',
    title: 'Chi, Schwarzkopf & L’Oréal Hair',
    category: 'Hair Color, Keratin & Styling',
    priceFrom: '100% Authentic Brands',
    duration: 'Custom Hair Ritual',
    description:
      'Dimensional highlights, balayage, Chi Silk Keratin smoothing, and deep protein treatments using Chi, Schwarzkopf, and L’Oréal.',
    image: IMAGES.partyHairBalayage,
  },
  {
    id: 'sig-facial',
    serviceId: 'skin-hydra-platinum',
    number: '04',
    title: 'Guinot & Dr. Rimpler Facials',
    category: 'International Clinical Skincare',
    priceFrom: 'Imported French & German',
    duration: 'Clinical Glow Ritual',
    description:
      'Original French Guinot and German Dr. Rimpler brightening, hydrating, and anti-aging facials for instant bridal glow.',
    image: IMAGES.hydraGlowFacial,
  },
  {
    id: 'sig-nails',
    serviceId: 'nails-gel-couture',
    number: '05',
    title: 'Bridal, Pakistani & Arabic Mehndi',
    category: 'Mehndi Art & Nail Spa',
    priceFrom: 'Bridal & Festive Mehndi',
    duration: 'Traditional & Arabic',
    description:
      'Intricate Bridal, Pakistani, Indian, and Arabic Mehndi designs along with relaxing manicure, pedicure, and nail care.',
    image: IMAGES.nailArtManicure,
  },
  {
    id: 'sig-waxing',
    serviceId: 'institute-makeup-diploma',
    number: '06',
    title: "Najla's Beauty Institute",
    category: 'Professional Hair, Skin & Makeup Courses',
    priceFrom: 'Certified Diploma',
    duration: 'Admissions Open',
    description:
      'Hands-on professional Makeup, Hair Styling, Skincare, and Mehndi diploma courses under Najla’s Beauty Institute.',
    image: IMAGES.heroSalon,
  },
];

export const SERVICE_CATEGORIES = [
  { id: 'all', label: 'All Clinic & Institute' },
  { id: 'bridal', label: 'Bridal & Nikah Makeup' },
  { id: 'party', label: 'Party, Mehndi & Model' },
  { id: 'hair', label: 'Chi & Schwarzkopf Hair' },
  { id: 'skincare', label: 'Guinot & Dr. Rimpler Skin' },
  { id: 'nails', label: 'Mehndi & Nail Spa' },
  { id: 'institute', label: "Najla's Beauty Institute" },
] as const;

export const FULL_SERVICES_MENU: ServiceItem[] = [
  // 1. Bridal, Nikah, Engagement & Signature Makeup Packages
  {
    id: 'bridal-barat-signature',
    name: 'Signature Barat & Walima Bridal Makeup',
    category: 'bridal',
    categoryLabel: 'Bridal & Nikah Makeup',
    pricePkr: 60000,
    priceDisplay: 'Signature Bridal Package',
    duration: 'Complete Bridal Session',
    description:
      'Long-lasting HD bridal makeup by senior artists with silk lashes, bridal hairstyle, jewelry pinning, and double dupatta setting.',
    includes: [
      'Pre-bridal skin prep & hydrating primer',
      'HD waterproof bridal base & custom eye artistry',
      '3D lashes, bridal hairdo & complete dupatta setting',
    ],
    featured: true,
    image: IMAGES.bridalPortrait,
  },
  {
    id: 'bridal-walima-dewy',
    name: 'Engagement & Nikah Signature Makeup',
    category: 'bridal',
    categoryLabel: 'Bridal & Nikah Makeup',
    pricePkr: 38000,
    priceDisplay: 'Nikah & Engagement Package',
    duration: 'Full Styling Included',
    description:
      'Soft, luminous glass-skin makeup with custom rose or champagne eye blending, hair styling, jewelry pinning, and dupatta setting.',
    includes: [
      'Dewy HD skin finish for daylight & evening photos',
      'Custom eye makeup & premium lashes',
      'Traditional bun, curls, or floral hair styling',
    ],
    image: IMAGES.bridalPortrait,
  },
  {
    id: 'bridal-nikah-engagement',
    name: 'Mehndi Makeup & Traditional Bridal Look',
    category: 'bridal',
    categoryLabel: 'Bridal & Nikah Makeup',
    pricePkr: 32000,
    priceDisplay: 'Mehndi Bridal Package',
    duration: 'Makeup + Floral Hairdo',
    description:
      'Vibrant, fresh bridal makeover for Mehndi and Mayun ceremonies with braided or floral hair styling and tikka/jhoomar setting.',
    includes: [
      'Fresh, long-wear radiant makeup base',
      'Paranda, floral gajra, or volume waves',
      'Complete jewelry & dupatta pinning',
    ],
    image: IMAGES.bridalPortrait,
  },
  {
    id: 'bridal-royal-complete',
    name: 'Complete Multi-Day Bridal & Pre-Bridal Package',
    category: 'bridal',
    categoryLabel: 'Bridal & Nikah Makeup',
    pricePkr: 105000,
    priceDisplay: 'Complete Bridal Suite',
    duration: 'All Events + Pre-Bridal',
    description:
      'Complete Barat, Walima, and Nikah/Mehndi bridal makeovers plus pre-bridal Guinot/Dr. Rimpler glow facial, waxing, and mani-pedi.',
    includes: [
      'Barat & Walima Signature Bridal Makeup',
      'Pre-event Guinot or Dr. Rimpler Brightening Facial',
      'Full body wax, threading & spa mani-pedi',
    ],
    featured: true,
    image: IMAGES.bridalPortrait,
  },

  // 2. Signature, Model & Party Makeup
  {
    id: 'party-hd-glam',
    name: 'Signature Makeup & Evening Party Look',
    category: 'party',
    categoryLabel: 'Party, Mehndi & Model',
    pricePkr: 10500,
    priceDisplay: 'Signature Party Package',
    duration: 'Makeup + Hair Styling',
    description:
      'Flawless Signature & Party makeup with smokey or shimmer eyes, lashes, and your choice of blow-dry, curls, or updo.',
    includes: [
      'Long-wear HD foundation matched to your tone',
      '3D lashes & blended eye makeup',
      'Curls, straight blow-dry, or bun styling',
    ],
    featured: true,
    image: IMAGES.partyHairBalayage,
  },
  {
    id: 'party-soft-glam',
    name: 'Professional Model & Editorial Shoot Makeup',
    category: 'party',
    categoryLabel: 'Party, Mehndi & Model',
    pricePkr: 15000,
    priceDisplay: 'Model & Shoot Package',
    duration: 'HD Studio Finish',
    description:
      'High-definition camera-ready Model Makeup and sculpted hair styling for fashion shoots, bridal campaigns, and formal events.',
    includes: [
      'Studio-lit HD contouring & skin finish',
      'Custom editorial eye look & lashes',
      'Signature hair styling',
    ],
    image: IMAGES.bridalPortrait,
  },

  // 3. Schwarzkopf, Chi & L'Oréal Hair Care
  {
    id: 'hair-balayage-luxury',
    name: 'Schwarzkopf & L’Oréal Highlights / Balayage',
    category: 'hair',
    categoryLabel: 'Chi & Schwarzkopf Hair',
    pricePkr: 20000,
    priceDisplay: 'Schwarzkopf & L’Oréal',
    duration: 'Custom Color Session',
    description:
      'Damage-free dimensional highlights, global color, and caramel balayage using authentic Schwarzkopf and L’Oréal Professional.',
    includes: [
      'Custom shade consultation & strand test',
      'Schwarzkopf / L’Oréal color & gloss toner',
      'Protective wash & bouncy blow-dry',
    ],
    featured: true,
    image: IMAGES.partyHairBalayage,
  },
  {
    id: 'hair-keratin-botox',
    name: 'CHI Silk Keratin & L’Oréal X-Tenso Smoothing',
    category: 'hair',
    categoryLabel: 'Chi & Schwarzkopf Hair',
    pricePkr: 22000,
    priceDisplay: 'Authentic CHI & L’Oréal',
    duration: 'Silk Smoothing Therapy',
    description:
      'Smooth, frizz-free, mirror-shiny hair using original American CHI and L’Oréal X-Tenso smoothing and protein repair treatments.',
    includes: [
      'Deep cleansing prep wash',
      'CHI / L’Oréal smoothing & protein infusion',
      'Thermal seal & aftercare guidance',
    ],
    image: IMAGES.partyHairBalayage,
  },
  {
    id: 'hair-cut-blowdry',
    name: 'Signature Layer Haircut & Protein Hair Spa',
    category: 'hair',
    categoryLabel: 'Chi & Schwarzkopf Hair',
    pricePkr: 4500,
    priceDisplay: 'Cut, Wash & Blow-Dry',
    duration: 'Complete Hair Styling',
    description:
      'Face-framing layers, step cut, or trim with a relaxing L’Oréal / Schwarzkopf deep conditioning mask and volume blow-dry.',
    includes: [
      'Stylist consultation & precision haircut',
      'Conditioning mask & volume blow-dry',
    ],
    image: IMAGES.partyHairBalayage,
  },

  // 4. Guinot & Dr. Rimpler Skincare
  {
    id: 'skin-hydra-platinum',
    name: 'Guinot Paris Hydradermie & Bridal Glow Facial',
    category: 'skincare',
    categoryLabel: 'Guinot & Dr. Rimpler Skin',
    pricePkr: 9500,
    priceDisplay: 'Authentic Guinot Paris',
    duration: 'French Clinical Facial',
    description:
      'Original French Guinot deep-hydrating and brightening facial for instant bridal radiance, clear pores, and smooth skin.',
    includes: [
      'Deep pore cleansing & gentle exfoliation',
      'Authentic Guinot Paris serum & massage',
      'Soothing mask & neck care',
    ],
    featured: true,
    image: IMAGES.hydraGlowFacial,
  },
  {
    id: 'skin-janssen-brightening',
    name: 'Dr. Rimpler German Brightening & Hydra Facial',
    category: 'skincare',
    categoryLabel: 'Guinot & Dr. Rimpler Skin',
    pricePkr: 8000,
    priceDisplay: 'German Dr. Rimpler',
    duration: 'Derma Brightening Ritual',
    description:
      'Imported German Dr. Rimpler skin brightening and Hydra-glow facial to fade tan, refresh dull skin, and restore natural glow.',
    includes: [
      'Dr. Rimpler brightening ampoule & massage',
      'Ultrasonic pore cleaning & cooling mask',
    ],
    image: IMAGES.hydraGlowFacial,
  },

  // 5. Bridal, Indian, Pakistani & Arabic Mehndi + Nail Spa
  {
    id: 'nails-gel-couture',
    name: 'Bridal, Pakistani, Indian & Arabic Mehndi',
    category: 'nails',
    categoryLabel: 'Mehndi & Nail Spa',
    pricePkr: 6500,
    priceDisplay: 'Bridal & Festive Mehndi',
    duration: 'Custom Mehndi Artistry',
    description:
      'Intricate Bridal full-hand and foot Mehndi, as well as fine Pakistani, Indian, and modern Arabic Mehndi designs with rich stain.',
    includes: [
      'Custom Bridal, Pakistani, Indian, or Arabic design',
      '100% organic, dark-stain fresh Mehndi cones',
    ],
    featured: true,
    image: IMAGES.nailArtManicure,
  },
  {
    id: 'nails-spa-manipedi',
    name: 'Luxury Spa Manicure, Pedicure & Full Waxing',
    category: 'nails',
    categoryLabel: 'Mehndi & Nail Spa',
    pricePkr: 5500,
    priceDisplay: 'Complete Hand & Foot Spa',
    duration: 'Relaxing Grooming Session',
    description:
      'Soothing hand and foot brightening soak, cuticle care, scrub, massage, nail shaping, and hygienic Rikaza/honey waxing.',
    includes: [
      'Brightening hand & foot spa manicure-pedicure',
      'Hygienic waxing, threading & pre-event grooming',
    ],
    image: IMAGES.nailArtManicure,
  },

  // 6. Najla's Beauty Institute — Professional Courses
  {
    id: 'institute-makeup-diploma',
    name: 'Pro Bridal & Signature Makeup Artistry Course',
    category: 'institute',
    categoryLabel: "Najla's Beauty Institute",
    pricePkr: 35000,
    priceDisplay: 'Certified Institute Course',
    duration: 'Diploma + Practical',
    description:
      'Learn professional Bridal, Engagement, Nikah, Model, and Party makeup with hands-on practice and official certification.',
    includes: [
      'HD waterproof bridal base & undertone theory',
      'Barat, Walima, Nikah & smoky/cut-crease eye art',
      "Official Najla's Beauty Institute Certificate",
    ],
    featured: true,
    image: IMAGES.bridalPortrait,
  },
  {
    id: 'institute-hair-diploma',
    name: 'Professional Hair Styling, Color & Chemical Course',
    category: 'institute',
    categoryLabel: "Najla's Beauty Institute",
    pricePkr: 35000,
    priceDisplay: 'Certified Institute Course',
    duration: 'Diploma + Practical',
    description:
      'Master precision haircuts, bridal updos, Schwarzkopf & L’Oréal hair coloring, highlights, balayage, and CHI Keratin treatments.',
    includes: [
      'Layer cuts, blow-dry & bridal hairdos',
      'Color theory, highlights, balayage & Keratin work',
      "Official Najla's Beauty Institute Certificate",
    ],
    image: IMAGES.partyHairBalayage,
  },
  {
    id: 'institute-skin-diploma',
    name: 'International Esthetics & Clinical Skincare Course',
    category: 'institute',
    categoryLabel: "Najla's Beauty Institute",
    pricePkr: 32000,
    priceDisplay: 'Certified Institute Course',
    duration: 'Diploma + Practical',
    description:
      'Complete clinical skincare training covering skin analysis, Guinot & Dr. Rimpler facial techniques, machines, and spa grooming.',
    includes: [
      'Skin analysis, facial massage & machine protocols',
      'Guinot & Dr. Rimpler professional treatment steps',
      "Official Najla's Beauty Institute Certificate",
    ],
    image: IMAGES.hydraGlowFacial,
  },
  {
    id: 'institute-cosmetology-master',
    name: 'Complete Cosmetology & Bridal Mehndi Master Diploma',
    category: 'institute',
    categoryLabel: "Najla's Beauty Institute",
    pricePkr: 65000,
    priceDisplay: 'All-in-One Master Diploma',
    duration: 'Full Salon Career Program',
    description:
      'Comprehensive career diploma combining Makeup, Hair, Skincare, Bridal/Arabic Mehndi, and Salon Management under one roof.',
    includes: [
      'Complete Hair, Skin, Makeup & Bridal Mehndi modules',
      'Salon management & client handling training',
      "Master Diploma from Najla's Beauty Institute",
    ],
    featured: true,
    image: IMAGES.heroSalon,
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'rev-1',
    category: 'Bridal Makeup',
    clientName: 'Ayesha Siddiqui',
    occasion: 'Barat Bride · Gulistan-e-Johar Head Office',
    rating: '5.0 ★',
    date: 'Verified Client Review',
    quote:
      "Main ne apni Barat aur Walima ke liye Najla's Beauty Clinic choose kiya tha and I am so happy! Makeup bilkul natural, flawless aur long-lasting tha.",
  },
  {
    id: 'rev-2',
    category: 'Guinot & Dr. Rimpler Facial',
    clientName: 'Hira Kamran',
    occasion: 'Pre-Bridal Skincare · Tariq Road Branch',
    rating: '5.0 ★',
    date: 'Verified Client Review',
    quote:
      'Inka Guinot aur Dr. Rimpler facial kamaal hai! Meri skin shadi se pehle bilkul clear aur glowing ho gayi aur staff bohot cooperative hai.',
  },
  {
    id: 'rev-3',
    category: "Najla's Beauty Institute",
    clientName: 'Mahnoor Ali',
    occasion: 'Makeup & Hair Diploma Graduate',
    rating: '5.0 ★',
    date: 'Verified Student Review',
    quote:
      "Main ne Najla's Beauty Institute se Bridal Makeup aur Hair Chemical ka course kiya hai. Hands-on practice aur teachers ki guidance best hai!",
  },
  {
    id: 'rev-4',
    category: 'Schwarzkopf & Chi Hair',
    clientName: 'Sana Farooq',
    occasion: 'Hair Color & Keratin · Hyderi North Nazimabad',
    rating: '5.0 ★',
    date: 'Verified Client Review',
    quote:
      'Chi Keratin aur Schwarzkopf hair color karwaya tha—baal bilkul smooth, shiny aur damage-free hain.',
  },
  {
    id: 'rev-5',
    category: 'Bridal & Arabic Mehndi',
    clientName: 'Zainab Waqar',
    occasion: 'Mehndi Bride · Malir Cantt Branch',
    rating: '5.0 ★',
    date: 'Verified Client Review',
    quote:
      'Bridal mehndi ka design bohot barik aur khoobsurat lagaya, aur Mehndi makeup bhi end tak fresh raha!',
  },
];

export const LOOKBOOK_ITEMS: LookbookItem[] = [
  {
    id: 'lb-1',
    title: 'Signature Barat & Walima Bridal Look',
    category: 'Bridal',
    subtitle: 'HD Glass-Skin Base · Soft Shimmer Eyes · Double Dupatta Draping',
    artistNote:
      'Crafted with waterproof HD pigments and silk lashes for a natural, radiant bridal glow.',
    duration: 'Bridal Suite Session',
    image: IMAGES.bridalPortrait,
    aspect: 'tall',
    serviceId: 'bridal-barat-signature',
  },
  {
    id: 'lb-2',
    title: 'Party, Engagement & Model Makeup',
    category: 'Party Looks',
    subtitle: 'Soft Smokey Wing · Satin Lip · Voluminous Curls',
    artistNote:
      'Balanced contour with feathery brows and glossy waves for weddings and shoots.',
    duration: 'Signature Glam Session',
    image: IMAGES.partyHairBalayage,
    aspect: 'standard',
    serviceId: 'party-hd-glam',
  },
  {
    id: 'lb-3',
    title: "Najla's Beauty Clinic & Institute",
    category: 'Salon Tour',
    subtitle: '8 Branches Across Karachi · Beauty Clinic & Training Academy',
    artistNote:
      'Spacious bridal dressing rooms, international skin clinics, and training studios across Karachi.',
    duration: '8 Karachi Branches',
    image: IMAGES.heroSalon,
    aspect: 'wide',
    serviceId: 'institute-makeup-diploma',
  },
  {
    id: 'lb-4',
    title: 'Schwarzkopf, Chi & L’Oréal Hair Artistry',
    category: 'Hair',
    subtitle: 'Caramel Balayage · Chi Silk Keratin · Gloss Blowout',
    artistNote:
      'Authentic international hair brands for silky, frizz-free hair and dimensional color.',
    duration: 'International Hair Studio',
    image: IMAGES.partyHairBalayage,
    aspect: 'tall',
    serviceId: 'hair-balayage-luxury',
  },
  {
    id: 'lb-5',
    title: 'Guinot & Dr. Rimpler Bridal Facial',
    category: 'Skincare',
    subtitle: 'French Guinot Hydradermie · German Dr. Rimpler Brightening',
    artistNote:
      'Recommended before your Nikah or Barat for clear, hydrated, and glowing bridal skin.',
    duration: 'Clinical Skin Care',
    image: IMAGES.hydraGlowFacial,
    aspect: 'standard',
    serviceId: 'skin-hydra-platinum',
  },
  {
    id: 'lb-6',
    title: 'Bridal, Pakistani & Arabic Mehndi Art',
    category: 'Party Looks',
    subtitle: 'Pakistani, Indian & Arabic Mehndi · Spa Mani-Pedi',
    artistNote:
      'Fine bridal mehndi patterns and relaxing hand and foot care for your special events.',
    duration: 'Mehndi & Nail Studio',
    image: IMAGES.nailArtManicure,
    aspect: 'standard',
    serviceId: 'nails-gel-couture',
  },
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'blog-1',
    slug: 'guinot-and-dr-rimpler-bridal-skin-prep-guide',
    title: 'Pre-Wedding Skin Care with Guinot & Dr. Rimpler',
    tag: 'Bridal Skincare',
    readTime: 'Expert Guide',
    publishedDate: "Najla's Beauty Clinic Guide",
    author: "Senior Aesthetician — Najla's Beauty Clinic",
    excerpt:
      'How French Guinot Paris and German Dr. Rimpler facials prepare your skin for a smooth, glowing bridal makeup base.',
    image: IMAGES.hydraGlowFacial,
    keyTakeaways: [
      'Start Guinot or Dr. Rimpler brightening facials 6 to 8 weeks before your wedding.',
      'Deep pore cleansing ensures your HD bridal foundation sits smoothly without caking.',
      'Book your final soothing glow facial 3 days before your Nikah or Barat.',
    ],
    sections: [
      {
        heading: 'Step 1: Deep Pore Care & Hydration',
        body: 'Healthy, hydrated skin is the secret behind every flawless bride. Using original French Guinot and German Dr. Rimpler treatments, our aestheticians gently clear pores and restore moisture.',
      },
    ],
  },
  {
    id: 'blog-2',
    slug: 'choosing-your-bridal-nikah-and-engagement-makeup',
    title: 'Bridal, Nikah & Signature Makeup Guide',
    tag: 'Makeup Guide',
    readTime: 'Expert Guide',
    publishedDate: "Najla's Bridal Studio Guide",
    author: "Lead Bridal Artist — Najla's Beauty Clinic",
    excerpt:
      'Tips on choosing between soft dewy Nikah makeup, glamorous Engagement looks, and classic royal Barat bridal artistry.',
    image: IMAGES.bridalPortrait,
    keyTakeaways: [
      'Choose soft, breathable dewy tones for daytime Nikah and Engagement events.',
      'Opt for long-lasting HD waterproof bases and rich eye blending for Barat and Walima.',
      'Custom undertone matching keeps your makeup fresh and natural all night.',
    ],
    sections: [
      {
        heading: 'Tailored to Your Outfit & Undertone',
        body: 'Whether you are wearing pastel Walima couture or traditional crimson Barat attire, our senior artists customize your eye makeup, lip shade, and hair styling.',
      },
    ],
  },
  {
    id: 'blog-3',
    slug: 'chi-and-schwarzkopf-keratin-hair-care-tips',
    title: 'Chi & Schwarzkopf Hair Care + Institute Courses',
    tag: 'Hair Care',
    readTime: 'Expert Guide',
    publishedDate: "Najla's Beauty Institute Guide",
    author: "Najla's Beauty Institute",
    excerpt:
      'Keep your Chi Keratin and Schwarzkopf hair color silky for months—or build your career with our certified beauty courses.',
    image: IMAGES.partyHairBalayage,
    keyTakeaways: [
      'Always use sulfate-free shampoos and conditioners after Chi Keratin or L’Oréal color.',
      'Schedule regular trims and deep protein masks for smooth, frizz-free shine.',
      "Enroll in Najla's Beauty Institute for certified Hair, Skin, Makeup, and Mehndi training.",
    ],
    sections: [
      {
        heading: 'International Hair Brands & Professional Training',
        body: 'Across all 8 Karachi branches, we use authentic Chi, Schwarzkopf, and L’Oréal products—and train the next generation of beauty professionals at Najla’s Beauty Institute.',
      },
    ],
  },
];

export const BRANCHES: BranchInfo[] = [
  {
    id: 'branch-johar-1',
    name: 'Gulistan-e-Johar – I (Head Office)',
    badge: 'Head Office · Main Branch & Institute',
    rating: '4.9 ★',
    reviewsCount: 'Head Office & Training Institute',
    address:
      'A-206, Long Life Bungalows, Block-17, Gulistan-e-Johar, Near Hill Top Banquet, Karachi',
    plusCode: 'Block-17 Gulistan-e-Johar',
    phone: '021-34622539 | 0335-0262993 | +92-333-5909952',
    hours: 'Mon – Sun: 11:00 AM – 8:30 PM',
    isFlagship: true,
    specialties: [
      'Signature Bridal, Nikah & Engagement Makeup',
      'Guinot & Dr. Rimpler Clinical Facials',
      "Najla's Beauty Institute (Main Campus)",
      'Bridal, Pakistani & Arabic Mehndi',
    ],
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=Najlas+Beauty+Clinic+Block+17+Gulistan+e+Johar+Karachi',
  },
  {
    id: 'branch-tariq-road',
    name: 'Tariq Road (PECHS Branch)',
    badge: 'PECHS Block 2 & Dilkusha Block 3',
    rating: '4.8 ★',
    reviewsCount: 'Tariq Road PECHS Lounge',
    address:
      'Shop 3, Dilkusha & Gohar Residency, Plot 6, Tariq Rd, Block 3 PECHS (Also: A-137, Block 2 PECHS, Near Zahid Nihari / Sanaulla), Karachi',
    phone: '+92 337 2429641 | 021-34385276 | 0334-1430303',
    hours: 'Mon – Sun: 11:00 AM – 8:30 PM',
    isFlagship: true,
    specialties: [
      'Bridal, Party & Model Makeup',
      'Schwarzkopf, Chi & L’Oréal Hair Studio',
      'Guinot & Dr. Rimpler Skincare',
      'Bridal Mehndi & Nail Spa',
    ],
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=Najlas+Beauty+Clinic+Tariq+Road+PECHS+Karachi',
  },
  {
    id: 'branch-baitul-mukarram',
    name: 'Bait-ul-Mukarram (Gulshan-e-Iqbal)',
    badge: 'Gulshan Block 8 Branch',
    rating: '4.8 ★',
    reviewsCount: 'Near Bait-ul-Mukarram Masjid',
    address: 'B-39, Block 8, Gulshan-e-Iqbal, Near Bait-ul-Mukarram Masjid, Karachi',
    phone: '021-34800210 | 0331-2099940',
    hours: 'Mon – Sun: 11:00 AM – 8:30 PM',
    isFlagship: true,
    specialties: [
      'Bridal & Walima Makeovers',
      'Guinot & Dr. Rimpler Brightening Facials',
      'Chi Keratin & Hair Color',
      'Bridal & Arabic Mehndi',
    ],
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=Najlas+Beauty+Clinic+Block+8+Gulshan+e+Iqbal+Karachi',
  },
  {
    id: 'branch-hyderi-nazimabad',
    name: 'Hyderi & Nazimabad Branch',
    badge: 'North Nazimabad Block H & Nazimabad 3C',
    rating: '4.8 ★',
    reviewsCount: 'North Nazimabad & Sher Shah Suri Rd',
    address:
      'B-27, Block H, North Nazimabad, Near EBH Hyderi Market (Also: Plot 4, Block 3C, Main Sher Shah Suri Rd, Block 3 Nazimabad), Karachi',
    phone: '021-36676871 | 0335-7227457 | 0332-2585146',
    hours: 'Mon – Sun: 11:00 AM – 8:30 PM',
    isFlagship: true,
    specialties: [
      'Signature Bridal & Party Makeup',
      'Chi, Schwarzkopf & L’Oréal Hair Treatments',
      'Guinot Facials & Spa Grooming',
      'Traditional & Arabic Mehndi',
    ],
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=Najlas+Beauty+Clinic+Hyderi+North+Nazimabad+Karachi',
  },
  {
    id: 'branch-johar-2',
    name: 'Gulistan-e-Johar – II (Block 3)',
    badge: "King's Palm · Near Bin Hashim",
    rating: '4.7 ★',
    reviewsCount: 'Johar Block 3 Lounge',
    address: "Shop No. 6, King's Palm, Block 3, Gulistan-e-Johar, Near Bin Hashim, Karachi",
    phone: '021-34030444 | 0333-2240525',
    hours: 'Mon – Sun: 11:00 AM – 8:30 PM',
    specialties: [
      'Bridal, Engagement & Party Makeup',
      'Hair Color, Rebonding & Keratin',
      'Brightening Facials & Waxing',
    ],
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=Najlas+Beauty+Clinic+Block+3+Gulistan+e+Johar+Karachi',
  },
  {
    id: 'branch-kda-gulshan',
    name: 'KDA Gulshan-e-Iqbal (Block 3)',
    badge: 'Near KDA Market Gulshan',
    rating: '4.7 ★',
    reviewsCount: 'Gulshan Block 3 Lounge',
    address: 'A-569, Block 3, Gulshan-e-Iqbal, Near KDA Market, Karachi',
    phone: '021-34990064 | 0336-2542923',
    hours: 'Mon – Sun: 11:00 AM – 8:30 PM',
    specialties: [
      'Signature Bridal & Nikah Makeup',
      'Guinot & Dr. Rimpler Skincare',
      'Schwarzkopf & L’Oréal Hair Studio',
    ],
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=Najlas+Beauty+Clinic+Block+3+Gulshan+e+Iqbal+Karachi',
  },
  {
    id: 'branch-safoora',
    name: 'Safoora Chowrangi (University Rd)',
    badge: 'Sarah Grands · Block 7 Johar',
    rating: '4.7 ★',
    reviewsCount: 'University Road Lounge',
    address:
      'Sarah Grands, Block 7, Gulistan-e-Johar, University Road, Near Safoora Chowrangi, Karachi',
    phone: '021-340111990 | 0336-8128652',
    hours: 'Mon – Sun: 11:00 AM – 8:30 PM',
    specialties: [
      'Bridal, Mehndi & Party Makeovers',
      'Hair Styling, Keratin & Color',
      'Facials, Mehndi & Nail Care',
    ],
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=Najlas+Beauty+Clinic+Safoora+Chowrangi+Karachi',
  },
  {
    id: 'branch-malir-cantt',
    name: 'Malir Cantt (Check Post No. 6)',
    badge: 'AD Market · Malir Cantt',
    rating: '4.8 ★',
    reviewsCount: 'Malir Cantt Luxury Lounge',
    address: 'AD Market, Malir Cantt, Check Post No. 6, Karachi',
    phone: '021-34901400 | 0335-020771',
    hours: 'Mon – Sun: 11:00 AM – 8:30 PM',
    specialties: [
      'Royal Bridal & Walima Makeup',
      'International Facial & Skin Treatments',
      'Hair Color, Styling & Bridal Mehndi',
    ],
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=Najlas+Beauty+Clinic+Malir+Cantt+Karachi',
  },
];

export const TIME_SLOTS = [
  '11:00 AM – 12:30 PM',
  '12:30 PM – 02:00 PM',
  '02:00 PM – 03:30 PM',
  '03:30 PM – 05:00 PM',
  '05:00 PM – 06:30 PM',
  '06:30 PM – 08:30 PM',
];
