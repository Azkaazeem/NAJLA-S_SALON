import React, { useState } from 'react';
import { MapPin, Phone, Clock, Mail, ArrowUpRight } from 'lucide-react';
import { BRANCHES, BUSINESS_INFO, RoutePath } from '../data/salonData';

interface FooterProps {
  onNavigate: (route: RoutePath) => void;
  onOpenBookingModal: (serviceId?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenBookingModal }) => {
  const [showAllBranches, setShowAllBranches] = useState(false);

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, path: RoutePath) => {
    e.preventDefault();
    onNavigate(path);
  };

  // Show Head Office + 3 Target Branches (Tariq Road, Bait-ul-Mukarram, Hyderi/Nazimabad) by default, or all 8 when toggled
  const displayedBranches = showAllBranches ? BRANCHES : BRANCHES.slice(0, 4);

  return (
    <footer className="bg-[#16110E] text-[#EAE2D7] border-t border-[#2E251F]">
      {/* Spacious All 8 Karachi Branches Strip */}
      <div className="max-w-[1240px] mx-auto px-6 pt-20 pb-16 border-b border-[#2E251F]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-2">
            <p className="text-xs tracking-[0.24em] uppercase text-[#DFC39D]">
              8 Branches Across Karachi
            </p>
            <h2 className="font-serif-display text-3xl md:text-4xl font-normal text-[#FAF7F2]">
              Najla&apos;s Beauty Clinic Locations
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setShowAllBranches((prev) => !prev)}
              className="px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#DFC39D] border border-[#DFC39D]/45 rounded-full hover:bg-[#DFC39D]/15 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {showAllBranches ? 'Show Featured (4)' : 'View All 8 Branches'}
            </button>

            <button
              type="button"
              onClick={() => onOpenBookingModal()}
              className="px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] bg-[#DFC39D] text-[#16110E] rounded-full hover:bg-[#EAD2B3] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Book Appointment
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {displayedBranches.map((branch, idx) => (
            <div
              key={branch.id}
              className={`p-5 sm:p-6 rounded-2xl border transition-colors flex flex-col justify-between gap-5 ${
                idx === 0
                  ? 'bg-[#221A15] border-[#DFC39D]/55'
                  : 'bg-[#1C1612] border-[#2E251F]'
              }`}
            >
              <div className="space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-serif-display text-xl font-semibold text-[#FAF7F2] leading-snug">
                    {branch.name}
                  </h3>
                  <span className="text-[11px] font-semibold text-[#DFC39D] bg-[#140F0C] px-2.5 py-1 rounded-full border border-[#DFC39D]/30 shrink-0">
                    {branch.rating}
                  </span>
                </div>
                <p className="text-xs text-[#C4B7A6] leading-relaxed line-clamp-2">
                  {branch.address}
                </p>
              </div>

              <div className="flex items-center justify-between gap-2 text-xs text-[#D6C9B8] pt-4 border-t border-[#2E251F]">
                <span className="truncate">{branch.phone.split('|')[0].trim()}</span>
                <a
                  href={branch.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#DFC39D] hover:underline whitespace-nowrap shrink-0"
                >
                  Directions <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Spacious Main Footer Grid */}
      <div className="max-w-[1240px] mx-auto px-6 py-16 lg:py-20 grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16">
        <div className="md:col-span-5 space-y-5">
          <div className="inline-flex items-center gap-3.5">
            <span className="w-12 h-12 rounded-full bg-gradient-to-br from-[#261C15] to-[#120D0A] border border-[#DFC39D]/70 flex items-center justify-center shadow-md shrink-0">
              <span className="font-serif-display italic font-bold text-xl text-[#DFC39D]">
                NB
              </span>
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-serif-display text-2xl tracking-[0.16em] uppercase text-[#FAF5EE] font-semibold">
                Najla&apos;s
              </span>
              <span className="text-[10px] tracking-[0.24em] uppercase text-[#DFC39D] mt-1">
                Beauty Clinic &amp; Institute
              </span>
            </span>
          </div>

          <p className="text-sm sm:text-base text-[#C4B7A6] max-w-sm leading-relaxed">
            Founded by <strong className="text-[#FAF7F2]">{BUSINESS_INFO.founders}</strong>.
            Signature Bridal Makeup, Guinot &amp; Dr. Rimpler Facials, Chi &amp; Schwarzkopf Hair
            Care, and Professional Beauty Courses across 8 branches in Karachi.
          </p>
        </div>

        <div className="md:col-span-3 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#DFC39D]">
            Quick Links
          </p>
          <ul className="space-y-3.5 text-sm text-[#C4B7A6]">
            <li>
              <a
                href="/"
                onClick={(e) => handleNav(e, '/')}
                className="hover:text-[#FAF7F2] transition-colors"
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="/services"
                onClick={(e) => handleNav(e, '/services')}
                className="hover:text-[#FAF7F2] transition-colors"
              >
                Services &amp; Courses
              </a>
            </li>
            <li>
              <a
                href="/lookbook"
                onClick={(e) => handleNav(e, '/lookbook')}
                className="hover:text-[#FAF7F2] transition-colors"
              >
                Lookbook
              </a>
            </li>
            <li>
              <a
                href="/blog"
                onClick={(e) => handleNav(e, '/blog')}
                className="hover:text-[#FAF7F2] transition-colors"
              >
                Beauty Tips
              </a>
            </li>
            <li>
              <a
                href="/about"
                onClick={(e) => handleNav(e, '/about')}
                className="hover:text-[#FAF7F2] transition-colors"
              >
                All 8 Branches &amp; About
              </a>
            </li>
            <li>
              <a
                href="/contact"
                onClick={(e) => handleNav(e, '/contact')}
                className="hover:text-[#FAF7F2] transition-colors"
              >
                Contact &amp; Booking
              </a>
            </li>
          </ul>
        </div>

        <div className="md:col-span-4 space-y-5">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#DFC39D]">
            Head Office (Gulistan-e-Johar – I)
          </p>
          <div className="space-y-3.5 text-sm text-[#C4B7A6]">
            <p className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-[#DFC39D] shrink-0 mt-1" />
              <span>{BUSINESS_INFO.address}</span>
            </p>
            <p className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-[#DFC39D] shrink-0" />
              <a
                href={`tel:${BUSINESS_INFO.phoneClean}`}
                className="hover:text-[#FAF7F2] transition-colors"
              >
                {BUSINESS_INFO.phone} · {BUSINESS_INFO.landline}
              </a>
            </p>
            <p className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-[#DFC39D] shrink-0" />
              <a
                href={`mailto:${BUSINESS_INFO.email}`}
                className="hover:text-[#FAF7F2] transition-colors"
              >
                {BUSINESS_INFO.email}
              </a>
            </p>
            <p className="flex items-center gap-3">
              <Clock className="w-4 h-4 text-[#DFC39D] shrink-0" />
              <span>Daily: 11:00 AM – 8:30 PM</span>
            </p>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-5 text-xs font-medium text-[#DFC39D]">
            <a
              href={BUSINESS_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              WhatsApp
            </a>
            <a
              href={BUSINESS_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              Instagram (@najlabeautyclinic)
            </a>
            <a
              href={BUSINESS_INFO.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              Facebook
            </a>
            <a
              href={BUSINESS_INFO.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              YouTube
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-[#2E251F] py-8 px-6 text-xs text-[#9A8D7F]">
        <div className="max-w-[1240px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>© {new Date().getFullYear()} Najla&apos;s Beauty Clinic &amp; Institute</p>
          <p>8 Branches Across Karachi · najlabeautyclinic.com</p>
        </div>
      </div>
    </footer>
  );
};
