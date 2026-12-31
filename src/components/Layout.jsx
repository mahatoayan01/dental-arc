import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  Phone,
  MessageCircle,
  Menu,
  X,
  AlertCircle,
  Calendar,
  MapPin,
  Clock,
  ShieldCheck,
  Lock,
} from 'lucide-react';
import { CLINIC, SITE_SWITCHES, DENTISTS } from '../data/clinicData';
import { LogoMark } from './LogoMark';

const TEXT_SIZES = [
  { id: 'normal', label: 'A', title: 'Normal text size' },
  { id: 'large', label: 'A+', title: 'Large text size' },
  { id: 'larger', label: 'A++', title: 'Larger text size' },
];

export function Layout({ children }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [textSize, setTextSize] = useState(() => localStorage.getItem('tda_text_size') || 'normal');
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname]);

  useEffect(() => {
    const root = document.documentElement;
    if (textSize === 'normal') {
      root.removeAttribute('data-text-size');
    } else {
      root.setAttribute('data-text-size', textSize);
    }
    localStorage.setItem('tda_text_size', textSize);
  }, [textSize]);

  // Inject schema.org Dentist structured data with VERIFIED facts ONLY
  // Explicitly omits rating, reviews, offers, unverified emails, and unverified photos.
  useEffect(() => {
    const schema = {
      '@context': 'https://schema.org',
      '@type': 'Dentist',
      name: CLINIC.name,
      alternateName: [CLINIC.marathiName, CLINIC.marathiSubtitle],
      telephone: '+91-80974-66515',
      address: {
        '@type': 'PostalAddress',
        streetAddress: `${CLINIC.addressLine1}, ${CLINIC.addressLine2}`,
        addressLocality: 'Andheri West, Mumbai',
        addressRegion: CLINIC.state,
        postalCode: '400053',
        addressCountry: 'IN',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: CLINIC.coordinates.lat,
        longitude: CLINIC.coordinates.lng,
      },
      hasMap: CLINIC.mapsUrl,
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
          opens: '10:30',
          closes: '20:30',
        },
      ],
      paymentAccepted: CLINIC.paymentsAccepted.join(', '),
      medicalSpecialty: ['Dentistry', 'Orthodontics', 'Pediatric'],
      employee: DENTISTS.filter((d) => d.qualificationsVerified).map((d) => ({
        '@type': 'Person',
        name: d.name,
        hasCredential: d.qualifications,
      })),
    };

    const id = 'tda-dentist-schema';
    let script = document.getElementById(id);
    if (!script) {
      script = document.createElement('script');
      script.type = 'application/ld+json';
      script.id = id;
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(schema);
  }, []);

  const navItems = [
    { to: '/', label: 'Home' },
    { to: '/about', label: 'About' },
    { to: '/treatments', label: 'Treatments' },
    ...(SITE_SWITCHES.showVideoConsult ? [{ to: '/video-consultation', label: 'Video Consult' }] : []),
    { to: '/patient-guide', label: 'Patient Guide' },
    { to: '/tips', label: 'Dental Tips' },
    { to: '/location', label: 'Location' },
    { to: '/contact', label: 'Contact' },
  ];

  const isBookingPage = location.pathname.startsWith('/book');
  const isOwnerArea = location.pathname.startsWith('/owner');

  return (
    <div className="min-h-screen flex flex-col bg-ivory-100 text-navy-900">
      {/* Top Demo Banner */}
      {SITE_SWITCHES.demoMode && (
        <div className="bg-navy-900 text-ivory-100 text-xs py-2 px-4 text-center tracking-wide border-b border-gold-500/30">
          <span className="font-semibold text-[#E8D59C]">Demo preview, not the official website.</span>{' '}
          <span className="hidden sm:inline text-ivory-300">
            Verify all marked placeholders and regulatory switches with {CLINIC.name} before publishing.
          </span>
        </div>
      )}

      {/* Subtle Utility Strip */}
      <div className="hidden lg:block border-b border-ivory-300/80 bg-ivory-50/80">
        <div className="max-w-7xl mx-auto px-6 py-2 flex items-center justify-between text-xs text-navy-600">
          <div className="flex items-center gap-6">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-gold-600" />
              D.N. Nagar, Andheri West, Mumbai
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-gold-600" />
              {CLINIC.hoursSummary}
            </span>
          </div>
          <div className="flex items-center gap-5">
            <Link
              to="/emergency"
              className="inline-flex items-center gap-1.5 text-mauve-700 font-medium hover:underline"
            >
              <AlertCircle className="w-3.5 h-3.5" />
              Dental Emergency
            </Link>
            <div className="flex items-center gap-1 pl-4 border-l border-ivory-300" aria-label="Text size">
              {TEXT_SIZES.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  title={s.title}
                  onClick={() => setTextSize(s.id)}
                  className={`px-1.5 py-0.5 rounded text-[11px] font-semibold transition-colors ${
                    textSize === s.id
                      ? 'bg-navy-900 text-ivory-50'
                      : 'text-navy-600 hover:bg-ivory-200'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Hairline Architectural Masthead Header */}
      <header className="sticky top-0 z-40 bg-ivory-100/95 backdrop-blur-md border-b border-ivory-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-4">
          <Link to="/" className="shrink-0" aria-label="The Dental Arc home">
            <LogoMark />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-6" aria-label="Primary navigation">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `text-[13px] tracking-wide font-medium transition-colors pb-0.5 border-b ${
                    isActive
                      ? 'text-navy-900 border-gold-500'
                      : 'text-navy-600 border-transparent hover:text-navy-900 hover:border-ivory-300'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2.5">
            <a
              href={CLINIC.phoneHref}
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold text-navy-900 px-3.5 py-2 rounded-full border border-ivory-300 bg-white hover:border-gold-500 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-gold-600" />
              {CLINIC.phoneDisplay}
            </a>
            <Link
              to="/book"
              className="hidden md:inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide bg-navy-900 text-ivory-50 px-4 py-2.5 rounded-full hover:bg-navy-800 transition-colors"
            >
              <Calendar className="w-3.5 h-3.5 text-[#E8D59C]" />
              Book Visit
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              className="xl:hidden p-2 rounded-lg border border-ivory-300 bg-white text-navy-900"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {menuOpen && (
          <div className="xl:hidden border-t border-ivory-300 bg-ivory-50 px-4 py-5 shadow-card">
            <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `px-3 py-2.5 rounded-lg text-sm font-medium ${
                      isActive ? 'bg-ivory-200 text-navy-900' : 'text-navy-600 hover:bg-ivory-100'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <Link
                to="/emergency"
                className="px-3 py-2.5 rounded-lg text-sm font-medium text-mauve-700 hover:bg-mauve-200/40 inline-flex items-center gap-2"
              >
                <AlertCircle className="w-4 h-4" />
                Dental Emergency
              </Link>
              <Link
                to="/owner/login"
                className="px-3 py-2.5 rounded-lg text-sm font-medium text-navy-600 hover:bg-ivory-100 inline-flex items-center gap-2"
              >
                <Lock className="w-4 h-4" />
                Owner Login (Demo)
              </Link>
            </nav>

            <div className="mt-4 pt-4 border-t border-ivory-300 flex items-center justify-between">
              <span className="text-xs text-navy-600 font-medium">Text size</span>
              <div className="flex items-center gap-1.5">
                {TEXT_SIZES.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setTextSize(s.id)}
                    className={`px-2.5 py-1 rounded text-xs font-semibold border ${
                      textSize === s.id
                        ? 'bg-navy-900 text-ivory-50 border-navy-900'
                        : 'bg-white text-navy-900 border-ivory-300'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Architectural Deep-Navy Footer */}
      <footer className="bg-navy-900 text-ivory-100 mt-20">
        <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 border-b border-ivory-300/15">
          <div className="space-y-4">
            <LogoMark light />
            <p className="text-sm text-ivory-300/85 leading-relaxed max-w-xs">
              {CLINIC.marathiSubtitle}
            </p>
            <p className="text-xs text-ivory-300/70 leading-relaxed max-w-xs">
              Information on this site is for general educational awareness and does not replace an
              in-person dental examination.
            </p>
          </div>

          <div>
            <h3 className="font-serif text-lg text-[#E8D59C] mb-4">Visit the Clinic</h3>
            <p className="text-sm text-ivory-200/90 leading-relaxed">{CLINIC.addressLine1}</p>
            <p className="text-sm text-ivory-200/90 leading-relaxed">{CLINIC.addressLine2}</p>
            <p className="text-sm text-ivory-200/90 leading-relaxed">{CLINIC.addressLine3}</p>
            <p className="mt-3 text-xs text-ivory-300/75">{CLINIC.hoursSummary}</p>
            <p className="text-xs text-ivory-300/65 mt-1">{CLINIC.sundayNote}</p>
          </div>

          <div>
            <h3 className="font-serif text-lg text-[#E8D59C] mb-4">Explore</h3>
            <ul className="space-y-2 text-sm text-ivory-200/85">
              <li>
                <Link to="/about" className="hover:text-[#E8D59C] transition-colors">
                  About & Dentists
                </Link>
              </li>
              <li>
                <Link to="/treatments" className="hover:text-[#E8D59C] transition-colors">
                  Treatments
                </Link>
              </li>
              {SITE_SWITCHES.showVideoConsult && (
                <li>
                  <Link to="/video-consultation" className="hover:text-[#E8D59C] transition-colors">
                    Video Consultation
                  </Link>
                </li>
              )}
              <li>
                <Link to="/emergency" className="hover:text-[#E8D59C] transition-colors">
                  Dental Emergency
                </Link>
              </li>
              <li>
                <Link to="/patient-guide" className="hover:text-[#E8D59C] transition-colors">
                  Patient Guide & FAQ
                </Link>
              </li>
              <li>
                <Link to="/tips" className="hover:text-[#E8D59C] transition-colors">
                  Dental Health Tips
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-lg text-[#E8D59C] mb-4">Contact & Governance</h3>
            <div className="space-y-2.5 text-sm">
              <a
                href={CLINIC.phoneHref}
                className="inline-flex items-center gap-2 text-ivory-100 hover:text-[#E8D59C]"
              >
                <Phone className="w-4 h-4 text-[#E8D59C]" />
                {CLINIC.phoneDisplay}
              </a>
              <p className="text-xs text-ivory-300/75">
                Payments (Maps listing): {CLINIC.paymentsAccepted.join(', ')}
              </p>
              <div className="pt-3 flex flex-col gap-2 text-xs text-ivory-300/80">
                <Link to="/privacy" className="hover:text-[#E8D59C] inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Privacy Policy & Disclaimer
                </Link>
                <Link to="/owner/login" className="hover:text-[#E8D59C] inline-flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5" />
                  Owner Login (Demo)
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-ivory-300/65">
          <span>© {new Date().getFullYear()} {CLINIC.name}. All rights reserved.</span>
          <span>
            Structured for DCI Code of Ethics (2014) compliance · Demo preview (`noindex`).
          </span>
        </div>
      </footer>

      {/* Floating Call & WhatsApp Buttons (desktop & tablet; WhatsApp only on mobile when drawer closed) */}
      {!isOwnerArea && !menuOpen && (
        <div className="fixed bottom-20 md:bottom-6 right-5 z-20 flex flex-col gap-2.5">
          <a
            href={`https://wa.me/${CLINIC.whatsappNumber}?text=${encodeURIComponent(
              'Hello The Dental Arc, I would like to enquire about an appointment.'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Enquire on WhatsApp (clinic to confirm WhatsApp availability)"
            title="WhatsApp enquiry (confirm availability with clinic)"
            className="w-12 h-12 rounded-full bg-navy-900 text-ivory-50 border border-gold-500/40 shadow-float flex items-center justify-center hover:bg-navy-800 transition-colors"
          >
            <MessageCircle className="w-5 h-5 text-[#E8D59C]" />
          </a>
          <a
            href={CLINIC.phoneHref}
            aria-label={`Call ${CLINIC.phoneDisplay}`}
            title={`Call ${CLINIC.phoneDisplay}`}
            className="hidden md:flex w-12 h-12 rounded-full bg-gold-600 text-white shadow-float items-center justify-center hover:bg-gold-700 transition-colors"
          >
            <Phone className="w-5 h-5" />
          </a>
        </div>
      )}

      {/* Sticky Mobile Book Bar */}
      {!isBookingPage && !isOwnerArea && (
        <div className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-ivory-50/95 backdrop-blur-md border-t border-ivory-300 px-4 py-2.5 flex items-center gap-3">
          <a
            href={CLINIC.phoneHref}
            className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 rounded-full border border-ivory-300 bg-white text-xs font-semibold text-navy-900"
          >
            <Phone className="w-3.5 h-3.5 text-gold-600" />
            Call
          </a>
          <Link
            to="/book"
            className="flex-[1.6] inline-flex items-center justify-center gap-1.5 py-2.5 rounded-full bg-navy-900 text-ivory-50 text-xs font-semibold"
          >
            <Calendar className="w-3.5 h-3.5 text-[#E8D59C]" />
            Book Appointment
          </Link>
        </div>
      )}
    </div>
  );
}
