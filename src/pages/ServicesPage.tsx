import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { MessageCircle, ArrowRight, Check, GraduationCap } from 'lucide-react';
import {
  BUSINESS_INFO,
  FULL_SERVICES_MENU,
  IMAGES,
  INSTITUTE_COURSES,
  INTERNATIONAL_BRANDS,
  SERVICE_CATEGORIES,
} from '../data/salonData';
import { filterServicesByCategory } from '../utils/bookingLogic';
import { LuxuryImage } from '../components/LuxuryImage';

interface ServicesPageProps {
  initialCategory?: string;
  onOpenBookingModal: (serviceId?: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({
  initialCategory = 'all',
  onOpenBookingModal,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  useEffect(() => {
    if (initialCategory) {
      setSelectedCategory(initialCategory);
    }
  }, [initialCategory]);

  const filteredServices = filterServicesByCategory(FULL_SERVICES_MENU, selectedCategory);

  return (
    <div className="space-y-20 lg:space-y-24 pb-24">
      {/* Animated Luxury Header Banner */}
      <section className="relative bg-[#15100D] text-[#FAF7F2] py-20 lg:py-26 px-6 overflow-hidden border-b border-[#2E251F]">
        <div className="absolute inset-0 opacity-28 pointer-events-none">
          <img
            src={IMAGES.bridalPortrait}
            alt=""
            className="w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(18, 13, 9, 0.95) 0%, rgba(18, 13, 9, 0.78) 55%, rgba(18, 13, 9, 0.88) 100%)',
            }}
          />
        </div>

        <div className="max-w-[1240px] mx-auto relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-4 max-w-2xl"
          >
            <div className="flex items-center gap-3 text-xs uppercase tracking-[0.26em] text-[#DFC39D] font-semibold">
              <span className="w-10 h-[1.5px] bg-[#DFC39D] inline-block" aria-hidden="true" />
              <span>Najla&apos;s Beauty Clinic &amp; Institute · 8 Branches</span>
            </div>

            <h1 className="font-serif-display text-4xl sm:text-5xl lg:text-6xl font-normal text-[#FAF7F2] leading-[1.05]">
              Salon Services &amp;{' '}
              <span className="italic font-semibold text-[#DFC39D]">Institute Courses</span>
            </h1>

            <p className="text-base text-[#D8CBB8] leading-relaxed max-w-xl">
              Explore our Bridal, Engagement, Nikah, Signature, Mehndi &amp; Model Makeup, Guinot
              &amp; Dr. Rimpler Facials, Chi &amp; Schwarzkopf Hair Care, Bridal Mehndi, and
              Certified Beauty Institute Courses.
            </p>
          </motion.div>

          {/* Rotating Gold NB Seal */}
          <motion.div
            aria-hidden="true"
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            className="hidden sm:flex w-24 h-24 rounded-full bg-[#18120E] border border-[#DFC39D]/65 items-center justify-center p-2 shadow-2xl shrink-0"
          >
            <svg viewBox="0 0 100 100" className="w-full h-full">
              <defs>
                <path
                  id="servicesSealPath"
                  d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                />
              </defs>
              <text fill="#DFC39D" fontSize="8" fontWeight="600" letterSpacing="1.8">
                <textPath href="#servicesSealPath" startOffset="0%">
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
        </div>
      </section>

      <div className="max-w-[1240px] mx-auto px-6 space-y-16">
        {/* Clean Category Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-[#E5DEC9]">
          <div
            role="tablist"
            aria-label="Service Categories"
            className="flex flex-wrap items-center gap-2 p-2 bg-[#EFE9DF] rounded-2xl"
          >
            {SERVICE_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2.5 text-xs font-semibold rounded-xl transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#18120E] text-[#FAF7F2] shadow-md'
                      : 'text-[#5A5047] hover:text-[#1C1815]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Spacious Responsive 1 -> 2 -> 3 Column Service & Course Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredServices.map((service, idx) => {
            const isHovered = hoveredId === service.id;

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 28, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6, delay: (idx % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
                onMouseEnter={() => setHoveredId(service.id)}
                onMouseLeave={() => setHoveredId(null)}
                className="group relative rounded-2xl bg-[#FAF7F2] border border-[#E3DAC8] hover:border-[#C8A97E] overflow-hidden flex flex-col justify-between transition-all duration-500 hover:-translate-y-1.5 hover:shadow-xl"
              >
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#1D1510]">
                    <LuxuryImage
                      src={service.image}
                      alt={service.name}
                      containerClassName="w-full h-full"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                      hoverZoom={true}
                    />

                    {/* Shimmer Sweep on Hover */}
                    <motion.div
                      aria-hidden="true"
                      initial={{ left: '-45%', opacity: 0 }}
                      animate={{
                        left: isHovered ? '130%' : '-45%',
                        opacity: isHovered ? [0, 0.8, 0] : 0,
                      }}
                      transition={{ duration: 0.95, ease: 'easeInOut' }}
                      className="pointer-events-none absolute inset-y-0 w-24 -skew-x-24 z-10"
                      style={{
                        background:
                          'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,244,224,0.36) 50%, rgba(255,255,255,0) 100%)',
                      }}
                    />

                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#140E0A]/55 via-transparent to-transparent" />
                  </div>

                  <div className="p-5 sm:p-6 space-y-3">
                    <div className="flex items-center justify-between gap-2 text-[11px] text-[#8C6239] font-semibold uppercase tracking-[0.18em]">
                      <span>{service.categoryLabel}</span>
                      <span>{service.duration}</span>
                    </div>

                    <h2 className="font-serif-display text-xl lg:text-2xl font-semibold text-[#1C1815] group-hover:text-[#8C6239] transition-colors leading-snug">
                      {service.name}
                    </h2>

                    <p className="text-sm text-[#5A5047] leading-relaxed">
                      {service.description}
                    </p>

                    <ul className="space-y-1.5 pt-2 border-t border-[#ECE4D7]">
                      {service.includes.map((inc) => (
                        <li
                          key={inc}
                          className="flex items-start gap-2 text-xs text-[#4A4037]"
                        >
                          <Check className="w-3.5 h-3.5 text-[#8C6239] shrink-0 mt-0.5" />
                          <span>{inc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="relative px-5 sm:px-6 py-4 border-t border-[#ECE4D7] flex items-center justify-between gap-3 bg-[#FAF7F2]">
                  <span className="text-xs font-semibold text-[#8C6239]">
                    {service.priceDisplay}
                  </span>

                  <button
                    type="button"
                    onClick={() => onOpenBookingModal(service.id)}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF7F2] bg-[#18120E] rounded-full hover:bg-[#8C6239] transition-colors cursor-pointer"
                  >
                    <span>{service.category === 'institute' ? 'Enroll / Inquire' : 'Book Now'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  {/* Bottom Expanding Gold Line */}
                  <div className="pointer-events-none absolute bottom-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#C8A97E] via-[#8C6239] to-[#E13748] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Dedicated Najla's Beauty Institute — Academy & Diploma Courses Spotlight */}
        <section className="pt-8 space-y-10">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2.5 text-xs uppercase tracking-[0.26em] text-[#8C6239] font-semibold">
              <GraduationCap className="w-4 h-4 text-[#8C6239]" />
              <span>Najla&apos;s Beauty Institute · Admissions Open</span>
            </div>
            <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-normal text-[#1C1815]">
              Certified Professional{' '}
              <span className="italic font-semibold text-[#8C6239]">Training Courses</span>
            </h2>
            <p className="text-sm sm:text-base text-[#5A5047] leading-relaxed">
              Under the guidance of <strong className="text-[#1C1815]">{BUSINESS_INFO.founders}</strong>,
              Najla&apos;s Beauty Institute trains aspiring beauticians and makeup artists with
              100% practical salon experience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {INSTITUTE_COURSES.map((course) => (
              <div
                key={course.id}
                className="p-7 sm:p-8 rounded-3xl bg-[#18120E] border border-[#C8A97E]/45 text-[#FAF7F2] flex flex-col justify-between space-y-6 shadow-xl"
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] uppercase tracking-[0.2em] text-[#DFC39D] font-semibold">
                      {course.badge}
                    </span>
                    <span className="text-xs text-[#C4B7A6]">{course.duration}</span>
                  </div>
                  <h3 className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#FAF7F2]">
                    {course.title}
                  </h3>
                  <p className="text-sm text-[#D6C9B8] leading-relaxed">{course.description}</p>
                  <ul className="space-y-2 pt-2 border-t border-[#2E251F]">
                    {course.modules.map((m) => (
                      <li key={m} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#EAE0D5]">
                        <Check className="w-4 h-4 text-[#DFC39D] shrink-0 mt-0.5" />
                        <span>{m}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-[#2E251F] flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs text-[#DFC39D] font-semibold">
                    {course.certification}
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenBookingModal(course.serviceId)}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#DFC39D] text-[#16110E] text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#EAD2B3] transition-colors cursor-pointer"
                  >
                    <span>Apply for Course</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* International Skincare & Hair Brands Strip */}
        <section className="p-8 sm:p-10 rounded-3xl bg-[#F3EDE2] border border-[#E2D9C5] space-y-6">
          <div className="space-y-1">
            <p className="text-xs uppercase tracking-[0.24em] text-[#8C6239] font-semibold">
              International Skincare &amp; Hair Care Brands Used
            </p>
            <h3 className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#1C1815]">
              Guinot · Dr. Rimpler · CHI · Schwarzkopf · L’Oréal
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {INTERNATIONAL_BRANDS.map((brand) => (
              <div
                key={brand.name}
                className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#E5DEC9] space-y-1"
              >
                <p className="text-[10px] uppercase tracking-[0.18em] text-[#8C6239] font-semibold">
                  {brand.origin}
                </p>
                <p className="font-serif-display text-lg font-bold text-[#1C1815]">
                  {brand.name}
                </p>
                <p className="text-xs text-[#5A5047] leading-relaxed">{brand.specialty}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Clean Bottom WhatsApp & Booking Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="p-10 sm:p-14 rounded-3xl bg-[#16100C] border border-[#C8A97E]/45 text-[#FAF7F2] flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 shadow-2xl"
        >
          <div className="space-y-2 max-w-xl">
            <p className="text-xs uppercase tracking-[0.24em] text-[#DFC39D] font-semibold">
              Bridal Packages &amp; Institute Admissions · 8 Branches
            </p>
            <h2 className="font-serif-display text-3xl sm:text-4xl font-normal">
              Book Your Salon Visit or{' '}
              <span className="italic font-semibold text-[#DFC39D]">Course Admission</span>
            </h2>
            <p className="text-sm sm:text-base text-[#D2C5B5]">
              Message our central helpline on WhatsApp ({BUSINESS_INFO.phone}) for bridal bookings,
              salon appointments, or Najla&apos;s Beauty Institute course details.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={() => onOpenBookingModal()}
              className="inline-flex items-center gap-2 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#181411] bg-[#DFC39D] rounded-full hover:bg-[#EAD2B3] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Book Appointment</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href={BUSINESS_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF5EE] bg-[#241B15] border border-[#DFC39D]/60 rounded-full hover:bg-[#DFC39D] hover:text-[#16100C] transition-colors whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-4 h-4 text-[#DFC39D]" />
              WhatsApp Us
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
