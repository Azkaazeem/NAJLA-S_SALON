import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Star,
  MapPin,
  Phone,
  GraduationCap,
  Check,
  ArrowUpRight,
} from 'lucide-react';
import {
  BLOG_ARTICLES,
  BRANCHES,
  BUSINESS_INFO,
  IMAGES,
  INSTITUTE_COURSES,
  INTERNATIONAL_BRANDS,
  PHILOSOPHY_PILLARS,
  RoutePath,
  TESTIMONIALS,
} from '../data/salonData';
import { getNextHeroSlideIndex } from '../utils/bookingLogic';
import { LuxuryImage } from '../components/LuxuryImage';

interface HomePageProps {
  isIntroActive?: boolean;
  onNavigate: (route: RoutePath, params?: { articleId?: string; category?: string }) => void;
  onOpenBookingModal: (serviceId?: string) => void;
}

const HERO_SHOWCASE_SLIDES = [
  {
    id: 'slide-bridal',
    num: '01',
    tabLabel: 'BRIDAL COUTURE',
    kicker: "NAJLA'S BEAUTY CLINIC & INSTITUTE · 8 KARACHI BRANCHES",
    line1Prefix: 'WHERE',
    line1Italic: 'Elegance',
    line2: 'BECOMES ART',
    description:
      'Signature Bridal, Nikah, Engagement, and Party makeovers crafted by senior artists across 8 branches in Karachi.',
    cardTitle: 'Bridal & Signature Makeup',
    cardSubtitle: 'Barat, Walima, Nikah & Engagement',
    heroImage: IMAGES.bridalPortrait,
    serviceId: 'bridal-barat-signature',
  },
  {
    id: 'slide-glam',
    num: '02',
    tabLabel: 'HAIR & GLAM',
    kicker: 'CHI · SCHWARZKOPF · L’ORÉAL PROFESSIONAL',
    line1Prefix: 'WHERE',
    line1Italic: 'Glamour',
    line2: 'MEETS GRACE',
    description:
      'Model & Party makeup, dimensional highlights, and Chi Silk Keratin smoothing using 100% authentic international hair brands.',
    cardTitle: 'Chi & Schwarzkopf Hair',
    cardSubtitle: 'Party Glam, Color & Keratin',
    heroImage: IMAGES.partyHairBalayage,
    serviceId: 'party-hd-glam',
  },
  {
    id: 'slide-hydra',
    num: '03',
    tabLabel: 'GUINOT & SKIN',
    kicker: 'FRENCH GUINOT & GERMAN DR. RIMPLER SKINCARE',
    line1Prefix: 'RADIANT',
    line1Italic: 'Porcelain',
    line2: 'SKIN RITUALS',
    description:
      'Imported Guinot Paris and German Dr. Rimpler brightening and Hydra-glow facials for luminous, clear bridal skin.',
    cardTitle: 'Guinot & Dr. Rimpler',
    cardSubtitle: 'Clinical Brightening & Glow Facials',
    heroImage: IMAGES.hydraGlowFacial,
    serviceId: 'skin-hydra-platinum',
  },
  {
    id: 'slide-sanctuary',
    num: '04',
    tabLabel: 'MEHNDI & INSTITUTE',
    kicker: "BRIDAL MEHNDI & NAJLA'S BEAUTY INSTITUTE",
    line1Prefix: 'LUXURY',
    line1Italic: 'Artistry',
    line2: 'ACROSS KARACHI',
    description:
      'Intricate Bridal, Pakistani & Arabic Mehndi plus certified Hair, Skin, and Makeup courses at Najla’s Beauty Institute.',
    cardTitle: 'Mehndi & Beauty Institute',
    cardSubtitle: 'Bridal Mehndi & Pro Courses',
    heroImage: IMAGES.heroSalon,
    serviceId: 'nails-gel-couture',
  },
] as const;

const RIBBON_TICKER_ITEMS = [
  { text: 'BRIDAL & NIKAH MAKEUP', italic: false },
  { text: 'Guinot & Dr. Rimpler Facials', italic: true },
  { text: 'CHI & SCHWARZKOPF HAIR', italic: false },
  { text: 'Bridal & Arabic Mehndi', italic: true },
  { text: "NAJLA'S BEAUTY INSTITUTE", italic: false },
  { text: '8 Branches Across Karachi', italic: true },
];

// Timing constants matching the 2-stage choreography:
// Stage 1: Main hero image scales down from BIG (1.42) to FITTED (1.0) over 1.65s ("bari sy choti")
// Stage 2: Once fixed in place ("jb pori fix ho jati h"), the "UP NEXT" preview card pops in and counts down 4.4s before promoting!
const HERO_ZOOM_SETTLE_MS = 1650;
const UP_NEXT_DISPLAY_MS = 4400;

export const HomePage: React.FC<HomePageProps> = ({
  isIntroActive = false,
  onNavigate,
  onOpenBookingModal,
}) => {
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [isHeroSettled, setIsHeroSettled] = useState(false);
  const [slideCycleKey, setSlideCycleKey] = useState(0);
  const [activeReviewIndex, setActiveReviewIndex] = useState(0);

  // Two-stage choreography effect:
  // 1. Wait until IntroLoader finishes (isIntroActive === false).
  // 2. When a slide starts, isHeroSettled is false while the main image animates from scale(1.42) -> scale(1.0) ("bari sy choti").
  // 3. After HERO_ZOOM_SETTLE_MS (1.65s), the main image is fixed in place, so isHeroSettled becomes true and the "UP NEXT" card pops in!
  // 4. After UP_NEXT_DISPLAY_MS (4.4s) of showing the "UP NEXT" card, automatically promote the "UP NEXT" image to become the new main image!
  useEffect(() => {
    if (isIntroActive) {
      setIsHeroSettled(false);
      return;
    }

    setIsHeroSettled(false);

    const settleTimer = window.setTimeout(() => {
      setIsHeroSettled(true);
    }, HERO_ZOOM_SETTLE_MS);

    const advanceTimer = window.setTimeout(() => {
      setActiveSlideIndex((prev) => getNextHeroSlideIndex(prev, HERO_SHOWCASE_SLIDES.length));
      setSlideCycleKey((prev) => prev + 1);
    }, HERO_ZOOM_SETTLE_MS + UP_NEXT_DISPLAY_MS);

    return () => {
      window.clearTimeout(settleTimer);
      window.clearTimeout(advanceTimer);
    };
  }, [activeSlideIndex, isIntroActive, slideCycleKey]);

  const handleSelectSlide = (targetIndex: number) => {
    setActiveSlideIndex(targetIndex);
    setSlideCycleKey((prev) => prev + 1);
  };

  const activeSlide = HERO_SHOWCASE_SLIDES[activeSlideIndex];
  const upNextSlideIndex = getNextHeroSlideIndex(activeSlideIndex, HERO_SHOWCASE_SLIDES.length);
  const upNextSlide = HERO_SHOWCASE_SLIDES[upNextSlideIndex];

  const [activePhilosophyIndex, setActivePhilosophyIndex] = useState(0);
  const [isPhilosophyPaused, setIsPhilosophyPaused] = useState(false);

  // Auto-cycle the 2nd Section (Beauty Philosophy) interactive showcase every 4.2s unless hovered
  useEffect(() => {
    if (isPhilosophyPaused) return;
    const timer = window.setInterval(() => {
      setActivePhilosophyIndex((prev) => (prev + 1) % PHILOSOPHY_PILLARS.length);
    }, 4200);
    return () => window.clearInterval(timer);
  }, [isPhilosophyPaused]);

  const PHILOSOPHY_VISUALS = [
    {
      mainImage: IMAGES.bridalPortrait,
      cameoImage: IMAGES.hydraGlowFacial,
      badge: '01 · BRIDAL, NIKAH & SIGNATURE MAKEUP',
      quote: 'Flawless Bridal, Engagement, Nikah, and Model makeovers tailored to you.',
      tag: 'By Ms. Najla Hakeem',
      serviceId: 'bridal-barat-signature',
    },
    {
      mainImage: IMAGES.partyHairBalayage,
      cameoImage: IMAGES.bridalPortrait,
      badge: '02 · GUINOT, DR. RIMPLER, CHI & SCHWARZKOPF',
      quote: 'Authentic French Guinot, German Dr. Rimpler, Chi & Schwarzkopf products.',
      tag: 'International Brands',
      serviceId: 'hair-balayage-luxury',
    },
    {
      mainImage: IMAGES.heroSalon,
      cameoImage: IMAGES.nailArtManicure,
      badge: '03 · 8 KARACHI BRANCHES & BEAUTY INSTITUTE',
      quote: '8 convenient branches across Karachi plus certified training courses.',
      tag: "Najla's Beauty Institute",
      serviceId: 'skin-hydra-platinum',
    },
  ] as const;

  const activePhilosophyPillar = PHILOSOPHY_PILLARS[activePhilosophyIndex];
  const activePhilosophyVisual = PHILOSOPHY_VISUALS[activePhilosophyIndex];

  const [isReviewPaused, setIsReviewPaused] = useState(false);
  const [activeServiceHover, setActiveServiceHover] = useState<number | null>(null);
  const [selectedHomeBranchId, setSelectedHomeBranchId] = useState<string>('branch-johar-1');
  const activeHomeBranch =
    BRANCHES.find((b) => b.id === selectedHomeBranchId) || BRANCHES[0];

  // Auto-cycle the Verified 5-Star Testimonials section every 4.8s unless hovered
  useEffect(() => {
    if (isReviewPaused) return;
    const timer = window.setInterval(() => {
      setActiveReviewIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 4800);
    return () => window.clearInterval(timer);
  }, [isReviewPaused]);

  const REVIEW_PORTRAITS = [
    {
      image: IMAGES.bridalPortrait,
      tag: 'Barat Bridal Transformation',
      highlight: '12-Hour Crease-Proof HD Base',
      serviceId: 'bridal-barat-signature',
    },
    {
      image: IMAGES.heroSalon,
      tag: 'Private Bridal Suite',
      highlight: 'Zero-Rush Senior Artist Care',
      serviceId: 'bridal-walima-glow',
    },
    {
      image: IMAGES.partyHairBalayage,
      tag: 'Signature Party Makeup',
      highlight: 'Velvet Smokey Eye Blending',
      serviceId: 'party-hd-glam',
    },
    {
      image: IMAGES.hydraGlowFacial,
      tag: 'Breathable Glass-Skin Prep',
      highlight: 'Luminous Dewy Finish',
      serviceId: 'skin-hydra-platinum',
    },
    {
      image: IMAGES.nailArtManicure,
      tag: 'Bespoke Hair & Dupatta Draping',
      highlight: 'Humidity-Proof Event Hold',
      serviceId: 'hair-balayage-luxury',
    },
  ] as const;

  const handlePrevReview = () => {
    setActiveReviewIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNextReview = () => {
    setActiveReviewIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  const activeReview = TESTIMONIALS[activeReviewIndex];
  const activeReviewPortrait = REVIEW_PORTRAITS[activeReviewIndex % REVIEW_PORTRAITS.length];

  return (
    <div className="space-y-0">
      {/* 1. CINEMATIC 2-STAGE HERO SECTION ("Bari sy Choti" Zoom-Down -> Settle -> "UP NEXT" Card Reveal) */}
      <section className="relative min-h-[690px] lg:min-h-[780px] flex flex-col justify-between overflow-hidden bg-[#140F0C]">
        {/* STAGE 1: Full-Bleed Hero Portrait Animating from Large (scale 1.42) to Fitted (scale 1.0) */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          {HERO_SHOWCASE_SLIDES.map((slide, idx) => {
            const isCurrent = idx === activeSlideIndex;
            const shouldZoomOut = isCurrent && !isIntroActive;
            return (
              <motion.div
                key={slide.id}
                initial={false}
                animate={{
                  scale: shouldZoomOut ? 1.0 : 1.42,
                  opacity: isCurrent ? 1 : 0,
                }}
                transition={{
                  scale: {
                    duration: shouldZoomOut ? 1.65 : 0.4,
                    ease: [0.22, 1, 0.36, 1],
                  },
                  opacity: {
                    duration: 0.55,
                    ease: 'easeOut',
                  },
                }}
                className={`absolute inset-0 w-full h-full will-change-transform origin-center ${
                  isCurrent ? 'z-10' : 'z-0 pointer-events-none'
                }`}
              >
                <img
                  src={slide.heroImage}
                  alt={slide.cardTitle}
                  className="w-full h-full object-cover object-center"
                />
              </motion.div>
            );
          })}

          {/* Directional Left-Only Warm Espresso Scrim so the portrait on the right stays vivid & bright */}
          <div
            className="absolute inset-0 z-20 pointer-events-none"
            style={{
              background:
                'linear-gradient(90deg, rgba(16, 11, 8, 0.93) 0%, rgba(20, 14, 10, 0.68) 44%, rgba(20, 14, 10, 0.18) 76%, rgba(20, 14, 10, 0.35) 100%)',
            }}
          />
          <div className="absolute inset-x-0 bottom-0 z-20 h-32 bg-gradient-to-t from-[#120D0A]/90 to-transparent pointer-events-none" />
        </div>

        {/* Vertical Right-Edge Tagline Rail (Matching Editorial Luxury Reference) */}
        <div
          aria-hidden="true"
          className="hidden xl:flex flex-col items-center gap-4 absolute right-5 top-1/2 -translate-y-1/2 z-20 pointer-events-none"
        >
          <span className="w-[1px] h-14 bg-[#DFC39D]/45" />
          <span
            className="text-[9px] tracking-[0.38em] uppercase text-[#FAF3E8]/80 font-mono-num"
            style={{ writingMode: 'vertical-rl' }}
          >
            ELEGANCE · ARTISTRY · CONFIDENCE
          </span>
          <span className="w-[1px] h-14 bg-[#DFC39D]/45" />
        </div>

        {/* Main Hero Split Grid: Left Editorial Typography + Right Stage-2 "UP NEXT" Preview Card */}
        <div className="relative z-10 max-w-[1260px] mx-auto w-full px-6 pt-14 pb-10 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-end flex-1">
          {/* Left Column: High-Contrast Roman + Golden Italic Display Typography */}
          <motion.div
            key={`text-${activeSlide.id}-${slideCycleKey}-${isIntroActive ? 'wait' : 'run'}`}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: isIntroActive ? 0 : 1, y: isIntroActive ? 24 : 0 }}
            transition={{ duration: 0.75, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-6 self-center"
          >
            {/* Fine Gold Horizontal Rule + Kicker */}
            <div className="flex items-center gap-3.5 text-[11px] tracking-[0.28em] uppercase text-[#DFC39D] font-medium">
              <span className="w-10 h-[1px] bg-[#DFC39D] shrink-0" aria-hidden="true" />
              <span>{activeSlide.kicker}</span>
            </div>

            {/* Mixed-Script Display Headline (Thin Roman Uppercase + Golden Italic Serif) */}
            <h1 className="font-serif-display text-5xl sm:text-6xl lg:text-[76px] text-[#FAF5EE] leading-[1.02] tracking-wide uppercase font-normal drop-shadow-sm">
              <span className="block">
                {activeSlide.line1Prefix}{' '}
                <span className="italic font-medium normal-case text-[#DFC39D] tracking-normal">
                  {activeSlide.line1Italic}
                </span>
              </span>
              <span className="block mt-1">{activeSlide.line2}</span>
            </h1>

            <p className="text-sm sm:text-base text-[#EFE5D8] leading-relaxed max-w-xl font-normal">
              {activeSlide.description}
            </p>

            {/* Unboxed Rating & Proof Line */}
            <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#DFC39D]">
              <span>By Ms. Najla Hakeem &amp; Mr. Hakeem Abdul</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-num text-[#FAF3E8]">8 Branches Across Karachi</span>
              <span aria-hidden="true">·</span>
              <span>Guinot, Dr. Rimpler &amp; Chi</span>
            </div>

            {/* Rounded Pill Luxury CTA Pair */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => onOpenBookingModal(activeSlide.serviceId)}
                className="inline-flex items-center gap-3 px-7 py-4 text-xs font-semibold tracking-[0.18em] uppercase text-[#16110E] bg-gradient-to-r from-[#DFC39D] via-[#EFE0C6] to-[#C8A97E] rounded-full hover:brightness-105 transition-all whitespace-nowrap shrink-0 cursor-pointer shadow-lg"
              >
                <span>Book Your Appointment</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('/services')}
                className="inline-flex items-center gap-2.5 px-7 py-4 text-xs font-semibold tracking-[0.18em] uppercase text-[#FAF3E8] border border-[#DFC39D]/55 bg-[#140F0C]/35 rounded-full hover:bg-[#DFC39D]/20 transition-colors whitespace-nowrap shrink-0 cursor-pointer backdrop-blur-xs"
              >
                Explore Our Services
              </button>
            </div>
          </motion.div>

          {/* Right Column: STAGE 2 — Appears ONLY AFTER Main Hero Image Fixes Into Place ("jb pori fix ho jati h tu next aa jati h") */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-end justify-end min-h-[300px] sm:min-h-[340px]">
            <motion.div
              initial={false}
              animate={{
                opacity: isHeroSettled ? 1 : 0,
                y: isHeroSettled ? 0 : 42,
                scale: isHeroSettled ? 1 : 0.88,
              }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className={`relative w-full max-w-[270px] sm:max-w-[295px] ${
                isHeroSettled ? 'pointer-events-auto' : 'pointer-events-none'
              }`}
            >
              {/* Decorative Offset Gold Frame */}
              <div
                aria-hidden="true"
                className="absolute -inset-2 rounded-[26px] border border-[#DFC39D]/35 -rotate-2 pointer-events-none"
              />

              {/* Continuously Rotating Circular Najla's Atelier Seal on Top-Left Corner */}
              <motion.div
                aria-hidden="true"
                animate={{ rotate: 360 }}
                transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
                className="absolute -top-6 -left-6 z-20 w-24 h-24 rounded-full bg-[#16100C]/95 border border-[#DFC39D]/60 flex items-center justify-center p-2 shadow-2xl"
              >
                <svg viewBox="0 0 100 100" className="w-full h-full">
                  <defs>
                    <path
                      id="nbcCirclePath"
                      d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                    />
                  </defs>
                  <text fill="#DFC39D" fontSize="8.2" fontWeight="600" letterSpacing="1.8">
                    <textPath href="#nbcCirclePath" startOffset="0%">
                      NAJLA&apos;S BEAUTY CLINIC · KARACHI ·
                    </textPath>
                  </text>
                  <text
                    x="50"
                    y="55"
                    textAnchor="middle"
                    fill="#FAF3E8"
                    fontFamily="'Cormorant Garamond', Georgia, serif"
                    fontStyle="italic"
                    fontWeight="700"
                    fontSize="21"
                  >
                    NB
                  </text>
                </svg>
              </motion.div>

              {/* Interactive "UP NEXT" Preview Card — Clicking immediately promotes this image to Full-Screen Hero */}
              <div
                onClick={() => handleSelectSlide(upNextSlideIndex)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleSelectSlide(upNextSlideIndex);
                  }
                }}
                aria-label={`Up Next: ${upNextSlide.cardTitle}`}
                className="group relative rounded-[22px] overflow-hidden border border-[#DFC39D]/55 bg-[#1B1410] shadow-2xl cursor-pointer"
              >
                <div className="relative aspect-[4/4.5] overflow-hidden bg-[#241B16]">
                  {HERO_SHOWCASE_SLIDES.map((slide, idx) => {
                    const isUpNext = idx === upNextSlideIndex;
                    return (
                      <img
                        key={slide.id}
                        src={slide.heroImage}
                        alt={slide.cardTitle}
                        className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 group-hover:scale-108 ${
                          isUpNext ? 'opacity-100 scale-100 z-10' : 'opacity-0 scale-110 z-0'
                        }`}
                      />
                    );
                  })}
                  <div className="absolute inset-0 z-20 bg-gradient-to-t from-[#110C09] via-[#110C09]/25 to-transparent" />
                </div>

                <div className="absolute bottom-0 inset-x-0 z-30 p-4 pb-5 text-center space-y-0.5">
                  <p className="text-[10px] tracking-[0.28em] uppercase text-[#DFC39D] font-mono-num">
                    UP NEXT
                  </p>
                  <p className="font-serif-display text-xl sm:text-2xl italic font-semibold text-[#FAF5EE] leading-tight">
                    {upNextSlide.cardTitle}
                  </p>
                  <p className="text-[11px] text-[#D0C2B2]">{upNextSlide.cardSubtitle}</p>
                </div>

                {/* Animated Gold Progress Bar at Bottom Edge of "UP NEXT" Card */}
                <div className="absolute bottom-0 inset-x-0 z-30 h-[3px] bg-[#FAF3E8]/15 overflow-hidden">
                  {isHeroSettled && (
                    <motion.div
                      key={`upnext-bar-${upNextSlide.id}-${slideCycleKey}`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: UP_NEXT_DISPLAY_MS / 1000, ease: 'linear' }}
                      className="h-full w-full bg-gradient-to-r from-[#DFC39D] via-[#FFF1D6] to-[#C8A97E] origin-left"
                    />
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. LUXURY CHAMPAGNE-GOLD RIBBON MARQUEE (Alternating Roman Caps + Italic Script) */}
      <section
        aria-label="Salon Specialties Ticker"
        className="relative z-20 bg-gradient-to-r from-[#D5B485] via-[#EAD3AE] to-[#CFA974] text-[#18120E] py-3.5 border-y border-[#B89058] overflow-hidden shadow-md"
      >
        <div className="animate-marquee-infinite flex items-center">
          {[0, 1, 2, 3].map((repeatIdx) => (
            <div key={repeatIdx} className="flex items-center shrink-0">
              {RIBBON_TICKER_ITEMS.map((item, idx) => (
                <div key={`${repeatIdx}-${idx}`} className="flex items-center">
                  <span
                    className={`font-serif-display px-6 ${
                      item.italic
                        ? 'italic text-xl sm:text-2xl font-medium tracking-wide text-[#2B1E14]'
                        : 'text-base sm:text-lg font-semibold tracking-[0.22em] uppercase text-[#140F0C]'
                    }`}
                  >
                    {item.text}
                  </span>
                  <span aria-hidden="true" className="text-[#5C3D22] text-xs">
                    ✦
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* 3. SECOND SECTION: INTERACTIVE CINEMATIC BEAUTY PHILOSOPHY SHOWCASE */}
      <section
        onMouseEnter={() => setIsPhilosophyPaused(true)}
        onMouseLeave={() => setIsPhilosophyPaused(false)}
        className="relative py-24 lg:py-32 px-6 max-w-[1240px] mx-auto overflow-hidden"
      >
        {/* Subtle Ambient Warm Radial Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 w-[520px] h-[520px] rounded-full opacity-55"
          style={{
            background:
              'radial-gradient(circle, rgba(200, 169, 126, 0.22) 0%, rgba(200, 169, 126, 0) 70%)',
          }}
        />

        {/* Clean Editorial Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-16 lg:mb-20 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-4"
          >
            <div className="flex items-center gap-3.5 text-xs uppercase tracking-[0.28em] text-[#8C6239] font-semibold">
              <span className="w-12 h-[1.5px] bg-[#8C6239] inline-block" aria-hidden="true" />
              <span>Why Brides Love Us</span>
            </div>

            <h2
              className="font-serif-display text-4xl sm:text-5xl lg:text-[56px] font-normal text-[#1C1815] leading-[1.06]"
              style={{ textWrap: 'balance' }}
            >
              Every Woman Deserves to Feel{' '}
              <span className="italic font-semibold text-[#8C6239]">Extraordinary</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-base text-[#5A5047] leading-relaxed">
              Founded by <strong className="text-[#1C1815]">Ms. Najla Hakeem &amp; Mr. Hakeem Abdul</strong>,
              bringing international beauty care across 8 branches in Karachi.
            </p>
          </motion.div>
        </div>

        {/* Interactive Split Stage: Left Animated Portrait Atelier + Right 3 Clean Spacious Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center relative z-10">
          {/* LEFT STAGE: Synchronized Zoom-Settle Portrait + Floating Cameo Card + Rotating Seal */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative pb-8 sm:pb-10"
          >
            {/* Offset Decorative Arched Gold Wireframe */}
            <motion.div
              aria-hidden="true"
              animate={{ rotate: [0, -1.5, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -inset-3 rounded-t-[180px] rounded-b-[28px] border border-[#C8A97E]/55 pointer-events-none"
            />

            {/* Continuously Rotating Gold Atelier Seal on Top-Right */}
            <motion.div
              aria-hidden="true"
              animate={{ rotate: 360 }}
              transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
              className="absolute -top-5 -right-4 z-20 w-24 h-24 rounded-full bg-[#18120E] border border-[#DFC39D]/70 flex items-center justify-center p-2 shadow-xl"
            >
              <svg viewBox="0 0 100 100" className="w-full h-full">
                <defs>
                  <path
                    id="philosophySealPath"
                    d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                  />
                </defs>
                <text fill="#DFC39D" fontSize="8" fontWeight="600" letterSpacing="1.8">
                  <textPath href="#philosophySealPath" startOffset="0%">
                    NAJLA&apos;S BEAUTY CLINIC · KARACHI ·
                  </textPath>
                </text>
                <text
                  x="50"
                  y="55"
                  textAnchor="middle"
                  fill="#FAF3E8"
                  fontFamily="'Cormorant Garamond', Georgia, serif"
                  fontStyle="italic"
                  fontWeight="700"
                  fontSize="20"
                >
                  NB
                </text>
              </svg>
            </motion.div>

            {/* Main Arched Portrait Frame with "Bari sy Choti" Zoom-Settle & Gold Light Sweep */}
            <div className="relative aspect-[4/5] rounded-t-[170px] rounded-b-[24px] overflow-hidden bg-[#1D1510] border border-[#D5C3AA] shadow-2xl">
              {PHILOSOPHY_VISUALS.map((vis, idx) => {
                const isCurrent = idx === activePhilosophyIndex;
                return (
                  <motion.div
                    key={vis.badge}
                    initial={false}
                    animate={{
                      scale: isCurrent ? 1.0 : 1.32,
                      opacity: isCurrent ? 1 : 0,
                    }}
                    transition={{
                      scale: { duration: isCurrent ? 1.25 : 0.4, ease: [0.22, 1, 0.36, 1] },
                      opacity: { duration: 0.45, ease: 'easeOut' },
                    }}
                    className={`absolute inset-0 w-full h-full ${
                      isCurrent ? 'z-10' : 'z-0 pointer-events-none'
                    }`}
                  >
                    <img
                      src={vis.mainImage}
                      alt={PHILOSOPHY_PILLARS[idx].title}
                      className="w-full h-full object-cover object-center"
                    />
                  </motion.div>
                );
              })}

              {/* Diagonal Champagne Shimmer Sweep on Pillar Change */}
              <motion.div
                key={`phil-shimmer-${activePhilosophyPillar.index}`}
                aria-hidden="true"
                initial={{ left: '-45%', opacity: 0 }}
                animate={{ left: '130%', opacity: [0, 0.85, 0] }}
                transition={{ duration: 1.15, ease: 'easeInOut' }}
                className="pointer-events-none absolute inset-y-0 w-24 -skew-x-24 z-20"
                style={{
                  background:
                    'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,244,224,0.32) 50%, rgba(255,255,255,0) 100%)',
                }}
              />

              {/* Warm Dark Gradient Scrim at Bottom of Arch */}
              <div className="absolute inset-0 z-20 bg-gradient-to-t from-[#120D0A]/95 via-[#120D0A]/35 to-transparent pointer-events-none" />

              {/* Active Pillar Caption Inside Arch */}
              <div className="absolute bottom-16 sm:bottom-18 inset-x-6 z-30 space-y-1 text-[#FAF5EE]">
                <p className="font-serif-display text-xl sm:text-2xl italic leading-snug">
                  “{activePhilosophyVisual.quote}”
                </p>
              </div>
            </div>

            {/* Floating Secondary Cameo Thumbnail Card on Bottom-Left */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -bottom-3 left-4 sm:-left-4 z-30 flex items-center gap-3.5 p-2.5 pr-5 rounded-2xl bg-[#18120E]/95 border border-[#DFC39D]/60 text-[#FAF5EE] shadow-2xl backdrop-blur-md"
            >
              <div className="relative w-14 h-14 rounded-xl overflow-hidden border border-[#DFC39D]/40 shrink-0">
                {PHILOSOPHY_VISUALS.map((vis, idx) => (
                  <img
                    key={vis.badge}
                    src={vis.cameoImage}
                    alt={PHILOSOPHY_PILLARS[idx].subtitle}
                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
                      idx === activePhilosophyIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'
                    }`}
                  />
                ))}
              </div>
              <div className="space-y-0.5">
                <p className="font-serif-display text-lg italic font-semibold leading-none">
                  {activePhilosophyPillar.title}
                </p>
                <p className="text-xs text-[#DFC39D]">{activePhilosophyVisual.tag}</p>
              </div>
            </motion.div>
          </motion.div>

          {/* RIGHT STAGE: 3 Spacious, Simple Philosophy Cards */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {[
              {
                title: 'Bridal & Signature Makeup',
                shortDesc:
                  'Barat, Walima, Nikah, Engagement, Mehndi, Model & Party makeovers tailored to your natural tone.',
                highlight: 'By Senior Bridal Artists',
              },
              {
                title: 'Guinot, Dr. Rimpler & Chi',
                shortDesc:
                  'We use 100% original French Guinot, German Dr. Rimpler, Chi, Schwarzkopf, and L’Oréal products.',
                highlight: 'International Brands',
              },
              {
                title: '8 Branches & Beauty Institute',
                shortDesc:
                  'Visit us in Johar, Tariq Road, Gulshan, Nazimabad, Safoora & Malir Cantt—or join our certified beauty courses.',
                highlight: 'Across Karachi',
              },
            ].map((card, idx) => {
              const isActive = idx === activePhilosophyIndex;
              return (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, x: 36, y: 16 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.65,
                    delay: idx * 0.12,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  onMouseEnter={() => setActivePhilosophyIndex(idx)}
                  onClick={() => setActivePhilosophyIndex(idx)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActivePhilosophyIndex(idx);
                    }
                  }}
                  className={`group relative rounded-2xl p-8 sm:p-9 border transition-all duration-500 overflow-hidden cursor-pointer ${
                    isActive
                      ? 'bg-[#18120E] text-[#FAF5EE] border-[#C8A97E] shadow-2xl -translate-y-0.5'
                      : 'bg-[#F4EFE6] text-[#1C1815] border-[#E5DEC9] hover:border-[#C8A97E]/75 hover:bg-[#EFE7DA]'
                  }`}
                >
                  <div className="relative z-10 space-y-3">
                    <div className="flex items-center justify-between gap-3">
                      <h3
                        className={`font-serif-display text-2xl sm:text-3xl font-semibold transition-colors ${
                          isActive ? 'text-[#FAF5EE]' : 'text-[#1C1815]'
                        }`}
                      >
                        {card.title}
                      </h3>
                      <span
                        className={`text-xs font-medium px-3.5 py-1 rounded-full border ${
                          isActive
                            ? 'border-[#DFC39D]/40 text-[#DFC39D] bg-[#241B15]'
                            : 'border-[#D5C6B0] text-[#8C6239] bg-[#FAF7F2]'
                        }`}
                      >
                        {card.highlight}
                      </span>
                    </div>

                    <p
                      className={`text-base leading-relaxed max-w-xl transition-colors ${
                        isActive ? 'text-[#DFD3C3]' : 'text-[#5A5047]'
                      }`}
                    >
                      {card.shortDesc}
                    </p>
                  </div>

                  {/* Animated Gold Auto-Cycle Progress Line Along Bottom Edge of Active Pillar */}
                  {isActive && (
                    <div className="absolute bottom-0 inset-x-0 h-[3px] bg-[#FAF3E8]/10 overflow-hidden">
                      <motion.div
                        key={`pillar-bar-${activePhilosophyIndex}-${isPhilosophyPaused ? 'paused' : 'run'}`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: isPhilosophyPaused ? 0.65 : 1 }}
                        transition={{
                          duration: isPhilosophyPaused ? 0.3 : 4.2,
                          ease: 'linear',
                        }}
                        className="h-full w-full origin-left bg-gradient-to-r from-[#C8A97E] via-[#FFF0D4] to-[#E13748]"
                      />
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. THIRD SECTION: SPACIOUS, EASY-TO-READ SIGNATURE SERVICES CARDS */}
      <section className="relative py-24 lg:py-32 bg-[#F3EDE2] border-y border-[#E5DEC9] overflow-hidden">
        {/* Ambient Gold Radial Highlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 left-1/2 -translate-x-1/2 w-[780px] h-[380px] rounded-full opacity-50"
          style={{
            background:
              'radial-gradient(circle, rgba(200, 169, 126, 0.25) 0%, rgba(200, 169, 126, 0) 70%)',
          }}
        />

        <div className="max-w-[1240px] mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 lg:mb-20"
          >
            <div className="space-y-3">
              <div className="flex items-center gap-3.5 text-xs uppercase tracking-[0.28em] text-[#8C6239] font-semibold">
                <span className="w-12 h-[1.5px] bg-[#8C6239] inline-block" aria-hidden="true" />
                <span>Najla&apos;s Salon &amp; Institute Menu</span>
              </div>

              <h2
                className="font-serif-display text-4xl sm:text-5xl lg:text-[54px] font-normal text-[#1C1815] leading-[1.06]"
                style={{ textWrap: 'balance' }}
              >
                Signature Services &amp;{' '}
                <span className="italic font-semibold text-[#8C6239]">Bridal Packages</span>
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('/services')}
              className="self-start md:self-auto inline-flex items-center gap-2.5 px-7 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#1C1815] border border-[#1C1815] rounded-full hover:bg-[#18120E] hover:text-[#FAF5EE] hover:border-[#18120E] transition-all whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>See All Services</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </motion.div>

          {/* Balanced Responsive 1 -> 2 -> 3 Column Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {[
              {
                id: 'sig-bridal',
                serviceId: 'bridal-barat-signature',
                title: 'Bridal, Nikah & Engagement Makeup',
                category: 'Barat, Walima, Nikah & Mehndi',
                badgeLabel: 'Signature Bridal Suite',
                shortDesc:
                  'Signature Bridal, Engagement, Nikah & Mehndi makeovers with HD base, hair styling, and dupatta setting.',
                image: IMAGES.bridalPortrait,
              },
              {
                id: 'sig-party',
                serviceId: 'party-hd-glam',
                title: 'Signature, Party & Model Makeup',
                category: 'Evening Glam & Editorial Shoots',
                badgeLabel: 'Makeup + Hair Styling',
                shortDesc:
                  'Flawless Signature, Party, Mehndi, and Model makeup paired with curls, blow-dry, or updos.',
                image: IMAGES.partyHairBalayage,
              },
              {
                id: 'sig-hair',
                serviceId: 'hair-balayage-luxury',
                title: 'Chi, Schwarzkopf & L’Oréal Hair',
                category: 'Color, Balayage & Silk Keratin',
                badgeLabel: '100% Authentic Brands',
                shortDesc:
                  'Dimensional highlights, balayage, Extenso & silky Keratin using original Chi, Schwarzkopf, and L’Oréal.',
                image: IMAGES.partyHairBalayage,
              },
              {
                id: 'sig-facial',
                serviceId: 'skin-hydra-platinum',
                title: 'Guinot & Dr. Rimpler Facials',
                category: 'French & German Clinical Skin Care',
                badgeLabel: 'Imported Glow Facials',
                shortDesc:
                  'Original French Guinot Hydradermie and German Dr. Rimpler brightening facials for clear, glowing skin.',
                image: IMAGES.hydraGlowFacial,
              },
              {
                id: 'sig-nails',
                serviceId: 'nails-gel-couture',
                title: 'Bridal, Pakistani & Arabic Mehndi',
                category: 'Pakistani, Indian & Arabic Mehndi',
                badgeLabel: 'Mehndi & Nail Spa',
                shortDesc:
                  'Intricate Bridal, Pakistani, Indian & Arabic Mehndi designs along with relaxing spa manicure-pedicure.',
                image: IMAGES.nailArtManicure,
              },
              {
                id: 'sig-waxing',
                serviceId: 'institute-makeup-diploma',
                title: "Najla's Beauty Institute Courses",
                category: 'Certified Hair, Skin & Makeup Academy',
                badgeLabel: 'Official Diploma',
                shortDesc:
                  'Hands-on professional Bridal Makeup, Hair Chemical, and Clinical Skincare courses with certification.',
                image: IMAGES.heroSalon,
              },
            ].map((item, idx) => {
              const isCardHovered = activeServiceHover === idx;
              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 28, scale: 0.97 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.65,
                    delay: idx * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  onMouseEnter={() => setActiveServiceHover(idx)}
                  onMouseLeave={() => setActiveServiceHover(null)}
                  className="group relative rounded-2xl bg-[#FAF7F2] border border-[#E2D9C5] hover:border-[#C8A97E] overflow-hidden flex flex-col justify-between transition-all duration-500 hover:-translate-y-1.5 hover:shadow-xl"
                >
                  <div>
                    {/* Sleek 16:10 Image Frame */}
                    <div className="relative aspect-[16/10] overflow-hidden bg-[#1D1510]">
                      <LuxuryImage
                        src={item.image}
                        alt={item.title}
                        containerClassName="relative w-full h-full overflow-hidden"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                        hoverZoom={true}
                      />

                      {/* Diagonal Champagne-Gold Light Shimmer on Hover */}
                      <motion.div
                        aria-hidden="true"
                        initial={{ left: '-45%', opacity: 0 }}
                        animate={{
                          left: isCardHovered ? '130%' : '-45%',
                          opacity: isCardHovered ? [0, 0.85, 0] : 0,
                        }}
                        transition={{ duration: 0.95, ease: 'easeInOut' }}
                        className="pointer-events-none absolute inset-y-0 w-24 -skew-x-24 z-10"
                        style={{
                          background:
                            'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,244,224,0.38) 50%, rgba(255,255,255,0) 100%)',
                        }}
                      />

                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#140E0A]/50 via-transparent to-transparent" />
                    </div>

                    {/* Balanced, Non-Stretched Card Copy */}
                    <div className="p-5 sm:p-6 space-y-2 relative">
                      <p className="text-[11px] uppercase tracking-[0.18em] text-[#8C6239] font-semibold">
                        {item.category}
                      </p>

                      <h3 className="font-serif-display text-xl lg:text-2xl font-semibold text-[#1C1815] group-hover:text-[#8C6239] transition-colors leading-snug">
                        {item.title}
                      </h3>

                      <p className="text-sm text-[#5A5047] leading-relaxed line-clamp-2">
                        {item.shortDesc}
                      </p>
                    </div>
                  </div>

                  {/* Clean Single-Row Footer: Evergreen Tier Badge on Left, Book Now on Right */}
                  <div className="relative px-5 sm:px-6 py-4 flex items-center justify-between border-t border-[#ECE4D7] bg-[#FAF7F2] group-hover:bg-[#F6EFE4] transition-colors">
                    <span className="text-xs font-semibold text-[#8C6239]">
                      {item.badgeLabel}
                    </span>

                    <button
                      type="button"
                      onClick={() => onOpenBookingModal(item.serviceId)}
                      className="text-xs font-semibold uppercase tracking-[0.16em] text-[#1C1815] group-hover:text-[#8C6239] inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Book Now</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                    </button>

                    <div className="pointer-events-none absolute bottom-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#C8A97E] via-[#8C6239] to-[#E13748] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                  </div>
                </motion.article>
              );
            })}
          </div>

          {/* International Partner Brands Showcase Strip (Guinot, Dr. Rimpler, Chi, Schwarzkopf, L'Oréal) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
            className="mt-16 p-7 sm:p-9 rounded-3xl bg-[#18120E] border border-[#C8A97E]/45 text-[#FAF7F2] shadow-xl"
          >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-[#2E251F]">
              <div className="space-y-1">
                <p className="text-[11px] uppercase tracking-[0.26em] text-[#DFC39D] font-semibold">
                  100% Authentic International Products Used Across All 8 Branches
                </p>
                <h3 className="font-serif-display text-2xl sm:text-3xl font-normal text-[#FAF7F2]">
                  Our Global Skincare &amp; Hair Care{' '}
                  <span className="italic font-semibold text-[#DFC39D]">Partner Brands</span>
                </h3>
              </div>
              <button
                type="button"
                onClick={() => onOpenBookingModal('skin-hydra-platinum')}
                className="self-start lg:self-auto inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#DFC39D] text-[#16110E] text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#EAD2B3] transition-colors cursor-pointer shrink-0"
              >
                <span>Book Skin or Hair Ritual</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 pt-6">
              {INTERNATIONAL_BRANDS.map((brand) => (
                <div
                  key={brand.name}
                  className="p-4 rounded-2xl bg-[#221A14] border border-[#362B22] space-y-1.5"
                >
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#DFC39D] font-semibold">
                    {brand.origin}
                  </p>
                  <p className="font-serif-display text-xl font-semibold text-[#FAF7F2]">
                    {brand.name}
                  </p>
                  <p className="text-xs text-[#C4B7A6] leading-relaxed">{brand.specialty}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* 4B. DEDICATED NAJLA'S BEAUTY INSTITUTE (ACADEMY & PROFESSIONAL COURSES) SECTION */}
      <section className="relative py-24 lg:py-32 max-w-[1240px] mx-auto px-6 overflow-hidden">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 lg:mb-18"
        >
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-3.5 text-xs uppercase tracking-[0.28em] text-[#8C6239] font-semibold">
              <GraduationCap className="w-4 h-4 text-[#8C6239]" />
              <span>Najla&apos;s Beauty Institute · Certified Academy</span>
            </div>

            <h2
              className="font-serif-display text-4xl sm:text-5xl lg:text-[54px] font-normal text-[#1C1815] leading-[1.06]"
              style={{ textWrap: 'balance' }}
            >
              Professional Beauty &amp;{' '}
              <span className="italic font-semibold text-[#8C6239]">Diploma Courses</span>
            </h2>

            <p className="text-base text-[#5A5047] leading-relaxed">
              Launch your own beauty career under the supervision of{' '}
              <strong className="text-[#1C1815]">{BUSINESS_INFO.founders}</strong>. Hands-on
              training in Bridal Makeup, Hair Styling &amp; Chemical Work, Clinical Skincare, and
              Mehndi Art.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('/services', { category: 'institute' })}
            className="self-start md:self-auto inline-flex items-center gap-2.5 px-7 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#FAF5EE] bg-[#18120E] rounded-full hover:bg-[#8C6239] transition-all whitespace-nowrap shrink-0 cursor-pointer shadow-md"
          >
            <span>Explore All Courses</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {INSTITUTE_COURSES.map((course, idx) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.08 }}
              className="group rounded-3xl bg-[#FAF7F2] border border-[#E2D9C5] hover:border-[#C8A97E] overflow-hidden flex flex-col justify-between transition-all duration-500 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="p-7 sm:p-8 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#8C6239] bg-[#F1E8D8] px-3.5 py-1 rounded-full border border-[#DFC39D]">
                    {course.badge}
                  </span>
                  <span className="text-xs font-medium text-[#6E5A48]">{course.duration}</span>
                </div>

                <div className="space-y-2">
                  <h3 className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#1C1815] group-hover:text-[#8C6239] transition-colors">
                    {course.title}
                  </h3>
                  <p className="text-sm text-[#5A5047] leading-relaxed">{course.description}</p>
                </div>

                <ul className="space-y-2 pt-2 border-t border-[#ECE4D7]">
                  {course.modules.map((mod) => (
                    <li key={mod} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#3F3730]">
                      <Check className="w-4 h-4 text-[#8C6239] shrink-0 mt-0.5" />
                      <span>{mod}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="px-7 sm:px-8 py-4 bg-[#F3EDE2] border-t border-[#E2D9C5] flex items-center justify-between gap-4">
                <span className="text-xs font-semibold text-[#1C1815]">
                  {course.certification}
                </span>
                <button
                  type="button"
                  onClick={() => onOpenBookingModal(course.serviceId)}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#18120E] text-[#FAF7F2] text-xs font-semibold uppercase tracking-[0.15em] hover:bg-[#8C6239] transition-colors cursor-pointer shrink-0"
                >
                  <span>Course Inquiry</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 5. FOURTH SECTION: CLIENT REVIEWS WITH FULL-BOX DYNAMIC BACKGROUND IMAGE */}
      <section
        onMouseEnter={() => setIsReviewPaused(true)}
        onMouseLeave={() => setIsReviewPaused(false)}
        className="relative py-24 lg:py-32 bg-[#15100D] text-[#FAF7F2] overflow-hidden"
      >
        {/* Warm Luxury Radial Spotlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[640px] h-[640px] rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(223, 195, 157, 0.11) 0%, rgba(196, 32, 50, 0.06) 42%, rgba(21, 16, 13, 0) 70%)',
          }}
        />

        <div className="max-w-[1240px] mx-auto px-6 relative z-10">
          {/* Clean Header */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16"
          >
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-xs text-[#DFC39D] uppercase tracking-[0.26em] font-medium">
                <span className="w-10 h-[1.5px] bg-[#DFC39D] inline-block" aria-hidden="true" />
                <span>Happy Clients · 4.9 ★ Rating</span>
              </div>
              <h2
                className="font-serif-display text-4xl sm:text-5xl lg:text-[54px] font-normal text-[#FAF7F2] leading-[1.06]"
                style={{ textWrap: 'balance' }}
              >
                Loved by Our{' '}
                <span className="italic font-semibold text-[#DFC39D]">Brides &amp; Families</span>
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handlePrevReview}
                aria-label="Previous client review"
                className="p-3.5 rounded-full border border-[#DFC39D]/35 text-[#FAF7F2] hover:bg-[#DFC39D] hover:text-[#15100D] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNextReview}
                aria-label="Next client review"
                className="p-3.5 rounded-full border border-[#DFC39D]/35 text-[#FAF7F2] hover:bg-[#DFC39D] hover:text-[#15100D] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>

          {/* 2-Column Interactive Review Stage: Spacious Quote Box with Full-Box Dynamic Background Image (7 cols) + Clean Selector Cards (5 cols) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            {/* LEFT (7 cols): Featured Active Review Box with Full-Box Dynamic Background Image at 0.34 Opacity */}
            <div className="lg:col-span-7 relative">
              <div className="relative h-full min-h-[380px] p-9 sm:p-12 lg:p-14 rounded-3xl bg-[#1C1511] border border-[#DFC39D]/50 flex flex-col justify-between space-y-8 overflow-hidden shadow-2xl">
                {/* Full-Box Dynamic Background Image that Changes with Every Review (Opacity ~0.34 so Foreground Text Pops) */}
                <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
                  {REVIEW_PORTRAITS.map((portrait, idx) => {
                    const isCurrent = idx === activeReviewIndex % REVIEW_PORTRAITS.length;
                    return (
                      <motion.img
                        key={portrait.tag}
                        src={portrait.image}
                        alt=""
                        initial={false}
                        animate={{
                          scale: isCurrent ? 1.0 : 1.28,
                          opacity: isCurrent ? 0.34 : 0,
                        }}
                        transition={{
                          scale: { duration: isCurrent ? 1.35 : 0.4, ease: [0.22, 1, 0.36, 1] },
                          opacity: { duration: 0.5, ease: 'easeOut' },
                        }}
                        className="absolute inset-0 w-full h-full object-cover object-center"
                      />
                    );
                  })}

                  {/* Warm Dark Espresso Vignette Overlay for Maximum Foreground Text Contrast */}
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(135deg, rgba(20, 14, 10, 0.82) 0%, rgba(20, 14, 10, 0.62) 50%, rgba(20, 14, 10, 0.85) 100%)',
                    }}
                  />

                  {/* Subtle Diagonal Champagne Shimmer Sweep on Review Change */}
                  <motion.div
                    key={`rev-shimmer-${activeReview.id}`}
                    aria-hidden="true"
                    initial={{ left: '-45%', opacity: 0 }}
                    animate={{ left: '130%', opacity: [0, 0.55, 0] }}
                    transition={{ duration: 1.15, ease: 'easeInOut' }}
                    className="absolute inset-y-0 w-28 -skew-x-24"
                    style={{
                      background:
                        'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,244,224,0.22) 50%, rgba(255,255,255,0) 100%)',
                    }}
                  />
                </div>

                {/* Foreground Review Content */}
                <motion.div
                  key={`rev-text-${activeReview.id}`}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-6 relative z-10"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#DFC39D]">
                    <span className="uppercase tracking-[0.22em] font-semibold">
                      {activeReview.category}
                    </span>
                    <span className="font-semibold flex items-center gap-1.5 text-[#F5D9AD] bg-[#16100C]/80 px-3.5 py-1.5 rounded-full border border-[#DFC39D]/35">
                      <Star className="w-3.5 h-3.5 fill-current" /> {activeReview.rating}
                    </span>
                  </div>

                  <blockquote className="font-serif-display text-2xl sm:text-3xl lg:text-[34px] leading-[1.38] text-[#FAF7F2] italic drop-shadow-sm">
                    “{activeReview.quote}”
                  </blockquote>
                </motion.div>

                <div className="pt-6 border-t border-[#DFC39D]/25 flex flex-wrap items-center justify-between gap-4 relative z-10">
                  <div>
                    <p className="text-lg font-semibold text-[#FAF7F2]">
                      {activeReview.clientName}
                    </p>
                    <p className="text-xs text-[#DFC39D] mt-0.5">{activeReview.occasion}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenBookingModal(activeReviewPortrait.serviceId)}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#DFC39D]/15 border border-[#DFC39D]/50 text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF5EE] hover:bg-[#DFC39D] hover:text-[#16100C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Book Now</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Animated Gold Progress Bar Along Bottom Edge of Review Box */}
                <div className="absolute bottom-0 inset-x-0 h-[3.5px] bg-[#FAF3E8]/10 overflow-hidden z-10">
                  <motion.div
                    key={`rev-bar-${activeReviewIndex}-${isReviewPaused ? 'paused' : 'run'}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: isReviewPaused ? 0.65 : 1 }}
                    transition={{
                      duration: isReviewPaused ? 0.3 : 4.8,
                      ease: 'linear',
                    }}
                    className="h-full w-full origin-left bg-gradient-to-r from-[#DFC39D] via-[#FFF0D4] to-[#E13748]"
                  />
                </div>
              </div>
            </div>

            {/* RIGHT (5 cols): Clean, Spacious Client Review Selector Cards */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-3.5">
              {TESTIMONIALS.map((rev, idx) => {
                const isSelected = idx === activeReviewIndex;
                return (
                  <button
                    key={rev.id}
                    type="button"
                    onMouseEnter={() => setActiveReviewIndex(idx)}
                    onClick={() => setActiveReviewIndex(idx)}
                    className={`group w-full text-left px-6 py-4.5 rounded-2xl border transition-all duration-300 cursor-pointer flex items-center justify-between gap-4 ${
                      isSelected
                        ? 'bg-[#2C221C] border-[#DFC39D] shadow-lg translate-x-1'
                        : 'bg-[#1B1512] border-[#2E251F] hover:border-[#DFC39D]/50 hover:bg-[#231C17]'
                    }`}
                  >
                    <div className="space-y-0.5">
                      <p className="text-base font-serif-display font-semibold text-[#FAF7F2]">
                        {rev.clientName}
                      </p>
                      <p className="text-xs text-[#DFC39D]">{rev.category}</p>
                    </div>
                    <span className="text-xs font-semibold text-[#F2D5A7] bg-[#140F0C]/70 px-3 py-1 rounded-full border border-[#DFC39D]/25 shrink-0">
                      {rev.rating}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 6. FIFTH SECTION: SPACIOUS BEAUTY TIPS & BRIDAL INVITATION */}
      <section className="relative py-24 lg:py-32 max-w-[1240px] mx-auto px-6 overflow-hidden">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 lg:mb-20"
        >
          <div className="space-y-3">
            <div className="flex items-center gap-3.5 text-xs uppercase tracking-[0.28em] text-[#8C6239] font-semibold">
              <span className="w-12 h-[1.5px] bg-[#8C6239] inline-block" aria-hidden="true" />
              <span>Beauty &amp; Bridal Tips</span>
            </div>

            <h2
              className="font-serif-display text-4xl sm:text-5xl lg:text-[54px] font-normal text-[#1C1815] leading-[1.06]"
              style={{ textWrap: 'balance' }}
            >
              Simple Guides for{' '}
              <span className="italic font-semibold text-[#8C6239]">Glowing Skin &amp; Hair</span>
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('/blog')}
            className="self-start md:self-auto inline-flex items-center gap-2.5 px-7 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#1C1815] border border-[#1C1815] rounded-full hover:bg-[#18120E] hover:text-[#FAF5EE] hover:border-[#18120E] transition-all whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>More Beauty Tips</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {[
            {
              article: BLOG_ARTICLES[0],
              shortTitle: 'Pre-Wedding Skin Care',
              shortDesc: 'Easy facial steps before your big day for a natural bridal glow.',
            },
            {
              article: BLOG_ARTICLES[1],
              shortTitle: 'Bridal Makeup Guide',
              shortDesc: 'How to pick between soft dewy HD makeup and classic bridal coverage.',
            },
            {
              article: BLOG_ARTICLES[2],
              shortTitle: 'Keratin Hair Care',
              shortDesc: 'Simple wash and styling habits to keep hair smooth and frizz-free.',
            },
          ].map(({ article, shortTitle, shortDesc }, idx) => (
            <motion.article
              key={article.id}
              initial={{ opacity: 0, y: 28, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.65,
                delay: idx * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              onClick={() => onNavigate('/blog', { articleId: article.id })}
              className="group relative rounded-2xl bg-[#F4EFE6] border border-[#E5DEC9] hover:border-[#C8A97E] overflow-hidden flex flex-col justify-between transition-all duration-500 hover:-translate-y-1.5 hover:shadow-xl cursor-pointer"
            >
              <div>
                <div className="relative aspect-[16/10] overflow-hidden bg-[#1D1510]">
                  <LuxuryImage
                    src={article.image}
                    alt={shortTitle}
                    containerClassName="relative w-full h-full overflow-hidden"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                    hoverZoom={true}
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#140E0A]/50 via-transparent to-transparent" />
                </div>

                <div className="p-5 sm:p-6 space-y-2">
                  <p className="text-[11px] text-[#8C6239] font-semibold uppercase tracking-[0.18em]">
                    {article.tag}
                  </p>

                  <h3 className="font-serif-display text-xl lg:text-2xl font-semibold text-[#1C1815] group-hover:text-[#8C6239] transition-colors leading-snug">
                    {shortTitle}
                  </h3>

                  <p className="text-sm text-[#5A5047] leading-relaxed line-clamp-2">
                    {shortDesc}
                  </p>
                </div>
              </div>

              <div className="relative px-5 sm:px-6 py-4 border-t border-[#E5DEC9] flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#1C1815] group-hover:text-[#8C6239] transition-colors">
                  <span>Read Guide</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </span>

                <div className="pointer-events-none absolute bottom-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#C8A97E] via-[#8C6239] to-[#E13748] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              </div>
            </motion.article>
          ))}
        </div>

        {/* Interactive All 8 Karachi Branches Directory on Home Page */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="mt-24 pt-20 border-t border-[#E5DEC9] space-y-10"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2">
              <p className="text-xs uppercase tracking-[0.26em] text-[#8C6239] font-semibold">
                All 8 Branches in Karachi · Official Network
              </p>
              <h3 className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-normal text-[#1C1815]">
                Find Your Nearest{' '}
                <span className="italic font-semibold text-[#8C6239]">Najla&apos;s Branch</span>
              </h3>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/about')}
              className="self-start md:self-auto inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[#1C1815] text-xs font-semibold uppercase tracking-[0.16em] text-[#1C1815] hover:bg-[#18120E] hover:text-[#FAF7F2] transition-colors cursor-pointer"
            >
              <span>Full Branch Details</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div
            role="tablist"
            aria-label="Select Karachi Branch"
            className="flex flex-wrap items-center gap-2 p-2.5 bg-[#EFE9DF] rounded-2xl"
          >
            {BRANCHES.map((branch) => {
              const active = branch.id === selectedHomeBranchId;
              return (
                <button
                  key={branch.id}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setSelectedHomeBranchId(branch.id)}
                  className={`px-4 py-2.5 text-xs font-semibold rounded-xl transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#18120E] text-[#FAF7F2] shadow-md'
                      : 'text-[#5A5047] hover:text-[#1C1815]'
                  }`}
                >
                  {branch.name}
                </button>
              );
            })}
          </div>

          <div className="p-8 sm:p-11 rounded-3xl bg-[#16100C] border border-[#C8A97E]/45 text-[#FAF7F2] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-2xl">
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-block text-xs text-[#DFC39D] uppercase tracking-[0.22em] font-semibold">
                {activeHomeBranch.rating} · {activeHomeBranch.badge}
              </span>
              <h4 className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#FAF7F2]">
                {activeHomeBranch.name}
              </h4>
              <div className="space-y-2.5 text-sm text-[#D6C9B8]">
                <p className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#DFC39D] shrink-0 mt-1" />
                  <span>{activeHomeBranch.address}</span>
                </p>
                <p className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#DFC39D] shrink-0" />
                  <span>{activeHomeBranch.phone}</span>
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-3.5 justify-end">
              <button
                type="button"
                onClick={() => onOpenBookingModal()}
                className="w-full py-3.5 px-6 rounded-full text-xs font-semibold uppercase tracking-[0.18em] text-[#16110E] bg-[#DFC39D] hover:bg-[#EAD2B3] transition-colors cursor-pointer"
              >
                Book at {activeHomeBranch.name.split('(')[0].trim()}
              </button>
              <a
                href={activeHomeBranch.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-6 rounded-full text-xs font-semibold uppercase tracking-[0.18em] text-[#FAF5EE] border border-[#DFC39D]/45 hover:bg-[#DFC39D]/15 transition-colors text-center inline-flex items-center justify-center gap-1.5"
              >
                <span>Open in Google Maps</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Clean, Spacious Bridal Consultation Banner at Bottom of Home Page */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="mt-16 lg:mt-20 relative rounded-3xl overflow-hidden bg-[#16100C] border border-[#C8A97E]/50 p-10 sm:p-14 lg:p-16 text-[#FAF5EE] shadow-2xl"
        >
          {/* Background Portrait with Warm Espresso Scrim */}
          <div className="absolute inset-0 opacity-30 pointer-events-none">
            <img
              src={IMAGES.heroSalon}
              alt=""
              className="w-full h-full object-cover object-center"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(90deg, rgba(18, 13, 9, 0.96) 0%, rgba(18, 13, 9, 0.85) 55%, rgba(18, 13, 9, 0.55) 100%)',
              }}
            />
          </div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-3">
              <p className="text-xs uppercase tracking-[0.26em] text-[#DFC39D] font-semibold">
                Najla&apos;s Beauty Clinic &amp; Institute · 8 Branches in Karachi
              </p>
              <h3 className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-normal leading-tight">
                Book Your Bridal Look or{' '}
                <span className="italic font-semibold text-[#DFC39D]">Beauty Course</span>
              </h3>
              <p className="text-base text-[#DED2C3] max-w-xl leading-relaxed">
                Reserve your Bridal, Nikah &amp; Party makeup, Guinot facial, Chi hair treatment,
                or Najla&apos;s Beauty Institute course admission today.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-4 justify-end">
              <button
                type="button"
                onClick={() => onOpenBookingModal()}
                className="w-full py-4 px-7 rounded-full text-xs font-semibold uppercase tracking-[0.2em] text-[#16110E] bg-gradient-to-r from-[#DFC39D] via-[#F2E2C8] to-[#C8A97E] hover:brightness-105 transition-all flex items-center justify-center gap-2.5 cursor-pointer shadow-lg"
              >
                <span>Book Appointment</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href={BUSINESS_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4 px-7 rounded-full text-xs font-semibold uppercase tracking-[0.2em] text-[#FAF5EE] border border-[#DFC39D]/50 bg-[#1B1410]/70 hover:bg-[#DFC39D]/20 transition-colors text-center"
              >
                WhatsApp Us · {BUSINESS_INFO.phone}
              </a>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
};
