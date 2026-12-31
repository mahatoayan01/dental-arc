import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Phone,
  Clock,
  MapPin,
  ChevronDown,
  ShieldCheck,
  Video,
  AlertCircle,
  Instagram,
  Camera,
} from 'lucide-react';
import {
  CLINIC,
  SITE_SWITCHES,
  TREATMENTS,
  WHAT_BRINGS_YOU_IN,
  VISIT_STEPS,
  FAQS,
  ARTICLES,
  HYGIENE_STANDARDS,
  EDUCATIONAL_INSTAGRAM_POSTS,
} from '../data/clinicData';
import { ImageCard } from '../components/ImageCard';
import { SoftReveal, TagPill } from '../components/MotionPrimitives';

export default function Home() {
  const [selectedConcern, setSelectedConcern] = useState(WHAT_BRINGS_YOU_IN[0].id);
  const [openFaq, setOpenFaq] = useState(0);

  const featuredTreatments = TREATMENTS.slice(0, 6);
  const activeConcern =
    WHAT_BRINGS_YOU_IN.find((c) => c.id === selectedConcern) || WHAT_BRINGS_YOU_IN[0];

  return (
    <div>
      {/* ================================================================= */}
      {/* ASYMMETRIC ARCHITECTURAL ARCH HERO                                */}
      {/* ================================================================= */}
      <section className="relative bg-ivory-100 border-b border-ivory-300 overflow-hidden">
        {/* Subtle decorative mauve-ivory backdrop wash */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 right-0 w-[520px] h-[520px] rounded-full bg-mauve-200/40 blur-3xl"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 pb-20 lg:pt-16 lg:pb-24 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center relative">
          {/* Left Editorial Copy */}
          <div className="lg:col-span-7 space-y-7">
            <div className="inline-flex items-center gap-2.5 text-[11px] uppercase tracking-[0.2em] text-gold-700 font-semibold">
              <span className="w-8 h-px bg-gold-500" />
              <span>{CLINIC.neighbourhood}, {CLINIC.city}</span>
            </div>

            <h1 className="font-serif text-[2.7rem] sm:text-6xl lg:text-[4.25rem] leading-[1.06] font-medium text-navy-900">
              Calm, <em className="italic font-normal text-mauve-700">considered</em> dental care for every stage of life.
            </h1>

            <p className="text-base sm:text-lg text-navy-600 leading-relaxed max-w-xl">
              {CLINIC.tagline} at 1st Floor, Platinum Casa Millenia. Unhurried consultations, clear
              explanations, and practical care pathways tailored after an in-person examination.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Link
                to="/book"
                className="inline-flex items-center gap-2 rounded-full bg-navy-900 text-ivory-50 px-7 py-3.5 text-sm font-semibold tracking-wide hover:bg-navy-800 transition-colors shadow-soft"
              >
                Book Appointment
                <ArrowRight className="w-4 h-4 text-[#E8D59C]" />
              </Link>
              <a
                href={CLINIC.phoneHref}
                className="inline-flex items-center gap-2 rounded-full border border-navy-900/20 bg-white text-navy-900 px-6 py-3.5 text-sm font-semibold hover:border-gold-500 transition-colors"
              >
                <Phone className="w-4 h-4 text-gold-600" />
                Call {CLINIC.phoneDisplay}
              </a>
              {SITE_SWITCHES.showVideoConsult && (
                <Link
                  to="/video-consultation"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-navy-700 underline underline-offset-4 decoration-gold-500/60 hover:text-navy-900 ml-1"
                >
                  <Video className="w-4 h-4 text-gold-600" />
                  Video consultation
                </Link>
              )}
            </div>

            {SITE_SWITCHES.showVideoConsult && SITE_SWITCHES.videoConsultNeedsConfirmation && (
              <p className="text-xs text-navy-600">
                <TagPill variant="gold">Video Consult: Clinic to confirm before going live</TagPill>
              </p>
            )}
          </div>

          {/* Right Sculpted Arch Frame */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[390px]">
              {/* Delicate offset gold arch border */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -inset-3 translate-x-2 translate-y-2 border border-gold-500/45 rounded-arch pointer-events-none"
              />
              <ImageCard
                imageKey="heroArch"
                aspectClass="aspect-[3/4]"
                className="arch-frame shadow-card border border-ivory-300 relative"
                eager
              />
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* STRADDLING QUICK-INFO STRIP (Timings · Location · Emergency)      */}
      {/* ================================================================= */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 -mt-9 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 bg-white border border-ivory-300 rounded-2xl shadow-card divide-y md:divide-y-0 md:divide-x divide-ivory-300">
          <div className="p-5 sm:p-6 flex items-start gap-3.5">
            <Clock className="w-5 h-5 text-gold-600 shrink-0 mt-0.5" />
            <div>
              <p className="text-[11px] uppercase tracking-[0.16em] text-navy-600 font-semibold">
                Clinic Timings
              </p>
              <p className="mt-1 text-sm font-semibold text-navy-900">Mon – Sat: 10:30 AM – 8:30 PM</p>
              <p className="text-xs text-navy-600 mt-0.5">Sunday closed (by appointment — call to confirm)</p>
            </div>
          </div>

          <Link
            to="/location"
            className="p-5 sm:p-6 flex items-start gap-3.5 hover:bg-ivory-50 transition-colors"
          >
            <MapPin className="w-5 h-5 text-gold-600 shrink-0 mt-0.5" />
            <div>
              <p className="text-[11px] uppercase tracking-[0.16em] text-navy-600 font-semibold">
                Location
              </p>
              <p className="mt-1 text-sm font-semibold text-navy-900">Platinum Casa Millenia, 104</p>
              <p className="text-xs text-navy-600 mt-0.5">Next to Nakshatra Hospital, D.N. Nagar</p>
            </div>
          </Link>

          <Link
            to="/emergency"
            className="p-5 sm:p-6 flex items-start gap-3.5 hover:bg-mauve-200/25 transition-colors rounded-b-2xl md:rounded-bl-none md:rounded-r-2xl"
          >
            <AlertCircle className="w-5 h-5 text-mauve-700 shrink-0 mt-0.5" />
            <div>
              <p className="text-[11px] uppercase tracking-[0.16em] text-mauve-700 font-semibold">
                Urgent Care
              </p>
              <p className="mt-1 text-sm font-semibold text-navy-900">Dental Emergency Guidance</p>
              <p className="text-xs text-navy-600 mt-0.5">Call {CLINIC.phoneDisplay} or seek urgent ER care</p>
            </div>
          </Link>
        </div>
      </section>

      {/* ================================================================= */}
      {/* "WHAT BRINGS YOU IN?" — Non-Diagnostic Guided Shortcuts           */}
      {/* ================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20 lg:py-24">
        <SoftReveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-gold-700 font-semibold">
                Start Here
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-5xl text-navy-900">
                What brings you in?
              </h2>
            </div>
            <p className="text-sm text-navy-600 max-w-md border-l-2 border-gold-500 pl-4 leading-relaxed">
              These shortcuts only point to related informational pages. They do not diagnose any
              condition — a dentist must examine you in person before recommending treatment.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {WHAT_BRINGS_YOU_IN.map((item) => {
              const active = item.id === selectedConcern;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedConcern(item.id)}
                  className={`text-left p-4 rounded-xl border transition-all ${
                    active
                      ? 'bg-navy-900 text-ivory-50 border-navy-900 shadow-soft'
                      : 'bg-white text-navy-900 border-ivory-300 hover:border-gold-500'
                  }`}
                >
                  <p className="font-serif text-lg font-medium leading-tight">{item.label}</p>
                  <p
                    className={`mt-1.5 text-[11px] leading-snug ${
                      active ? 'text-ivory-300' : 'text-navy-600'
                    }`}
                  >
                    {item.sub}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Active Shortcut Panel */}
          <div className="mt-5 p-6 sm:p-7 rounded-2xl bg-ivory-200/70 border border-ivory-300 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div>
              <p className="text-xs uppercase tracking-[0.14em] text-gold-700 font-semibold">
                Related Treatment Pages
              </p>
              <p className="mt-1 font-serif text-2xl text-navy-900">
                Exploring options for <span className="italic">{activeConcern.label.toLowerCase()}</span>
              </p>
              <p className="mt-1 text-xs text-navy-600">
                For educational reference only. Final care plans depend on an in-clinic examination.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {activeConcern.links.map((link) => (
                <Link
                  key={link.slug}
                  to={`/treatments/${link.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white border border-ivory-300 px-4 py-2 text-xs font-semibold text-navy-900 hover:border-gold-500 transition-colors"
                >
                  {link.label}
                  <ArrowRight className="w-3.5 h-3.5 text-gold-600" />
                </Link>
              ))}
            </div>
          </div>
        </SoftReveal>
      </section>

      {/* ================================================================= */}
      {/* CONTRAST DEEP-NAVY BAND — Featured Treatments                     */}
      {/* ================================================================= */}
      <section className="bg-navy-900 text-ivory-100 py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SoftReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#E8D59C] font-semibold">
                  Clinical Focus
                </p>
                <h2 className="mt-2 font-serif text-3xl sm:text-5xl text-ivory-50">
                  Treatments & <em className="italic font-normal">care pathways</em>
                </h2>
              </div>
              <Link
                to="/treatments"
                className="inline-flex items-center gap-2 rounded-full border border-[#E8D59C]/50 text-[#E8D59C] px-5 py-2.5 text-xs font-semibold tracking-wide hover:bg-[#E8D59C] hover:text-navy-900 transition-colors self-start"
              >
                View all {TREATMENTS.length} treatments
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredTreatments.map((t) => (
                <Link
                  key={t.slug}
                  to={`/treatments/${t.slug}`}
                  className="group bg-navy-800/70 border border-ivory-300/15 rounded-2xl overflow-hidden flex flex-col hover:border-[#E8D59C]/60 transition-colors"
                >
                  <ImageCard imageKey={t.imageKey} aspectClass="aspect-[16/10]" />
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="font-serif text-xl text-[#E8D59C]">{t.number}</span>
                      {!t.verified ? (
                        <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-mauve-500/25 text-ivory-100 border border-mauve-400/40">
                          Sample: confirm with clinic
                        </span>
                      ) : (
                        <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-gold-500/20 text-[#E8D59C]">
                          Listed on Maps / Signboard
                        </span>
                      )}
                    </div>
                    <h3 className="font-serif text-2xl text-ivory-50 group-hover:text-[#E8D59C] transition-colors">
                      {t.name}
                    </h3>
                    <p className="mt-2 text-sm text-ivory-300/85 leading-relaxed flex-1">
                      {t.shortDesc}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#E8D59C]">
                      Read details
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </SoftReveal>
        </div>
      </section>

      {/* ================================================================= */}
      {/* HOW A VISIT WORKS — Vertical-Rule Numbered Steps                  */}
      {/* ================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20 lg:py-24">
        <SoftReveal>
          <div className="max-w-2xl mb-12">
            <p className="text-[11px] uppercase tracking-[0.2em] text-gold-700 font-semibold">
              What To Expect
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-5xl text-navy-900">
              How a visit works
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {VISIT_STEPS.map((s) => (
              <div key={s.step} className="border-t border-gold-500/50 pt-5">
                <span className="font-serif text-3xl text-gold-600">{s.step}</span>
                <h3 className="mt-3 font-serif text-2xl text-navy-900 leading-snug">{s.title}</h3>
                <p className="mt-2.5 text-sm text-navy-600 leading-relaxed">{s.body}</p>
              </div>
            ))}
          </div>
        </SoftReveal>
      </section>

      {/* ================================================================= */}
      {/* CLINIC TOUR (Placeholders) & HYGIENE DISCIPLINE                   */}
      {/* ================================================================= */}
      <section className="bg-ivory-200/55 border-y border-ivory-300 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-16">
          <SoftReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5 space-y-4">
                <p className="text-[11px] uppercase tracking-[0.2em] text-gold-700 font-semibold">
                  Clinic Space
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl text-navy-900">
                  Tour gallery <em className="italic font-normal">(photos pending)</em>
                </h2>
                <p className="text-sm text-navy-600 leading-relaxed">
                  To follow strict accuracy rules, this demo never uses AI-generated clinic rooms or
                  photos showing patients. Replace these placeholders with the clinic’s own approved
                  exterior, reception, operatory, and scanner photographs before publishing.
                </p>
                <a
                  href={CLINIC.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-semibold text-navy-900 underline underline-offset-4 decoration-gold-500 hover:text-gold-700"
                >
                  View clinic listing on Google Maps
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
                {['Exterior & Signboard', 'Reception & Waiting', 'Operatory & Scanner'].map((label) => (
                  <div
                    key={label}
                    className="aspect-[4/5] rounded-2xl border border-dashed border-navy-600/30 bg-ivory-50 flex flex-col items-center justify-center text-center p-5"
                  >
                    <Camera className="w-6 h-6 text-gold-600 mb-3" />
                    <p className="font-serif text-lg text-navy-900">{label}</p>
                    <p className="mt-1.5 text-[11px] text-navy-600">
                      Placeholder — add verified clinic photo (no patients)
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </SoftReveal>

          <SoftReveal>
            <div className="border-t border-ivory-300 pt-14">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-gold-700 font-semibold inline-flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    Hygiene & Sterilisation
                  </p>
                  <h2 className="mt-1 font-serif text-3xl text-navy-900">
                    Protocols to confirm with the clinic
                  </h2>
                </div>
                <TagPill variant="mauve">Unverified details left as placeholders</TagPill>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {HYGIENE_STANDARDS.map((h) => (
                  <div key={h.title} className="hairline-card rounded-xl p-5">
                    <p className="text-[10px] uppercase tracking-[0.12em] text-mauve-700 font-semibold mb-2">
                      {h.status}
                    </p>
                    <h3 className="font-serif text-xl text-navy-900">{h.title}</h3>
                    <p className="mt-2 text-xs text-navy-600 leading-relaxed">{h.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </SoftReveal>
        </div>
      </section>

      {/* ================================================================= */}
      {/* FAQ PREVIEW + DRAFT HEALTH ARTICLES                               */}
      {/* ================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-14">
        <div className="lg:col-span-5">
          <SoftReveal>
            <p className="text-[11px] uppercase tracking-[0.2em] text-gold-700 font-semibold">
              Common Questions
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-navy-900 mb-6">
              Frequently asked
            </h2>
            <div className="divide-y divide-ivory-300 border-y border-ivory-300">
              {FAQS.slice(0, 4).map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={faq.q}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="w-full py-4 flex items-center justify-between gap-4 text-left"
                    >
                      <span className="font-medium text-sm text-navy-900">{faq.q}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-gold-600 shrink-0 transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="pb-4 text-sm text-navy-600 leading-relaxed pr-6">{faq.a}</p>
                    )}
                  </div>
                );
              })}
            </div>
            <Link
              to="/patient-guide"
              className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-navy-900 underline underline-offset-4 decoration-gold-500"
            >
              Read full Patient Guide & FAQ
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </SoftReveal>
        </div>

        <div className="lg:col-span-7">
          <SoftReveal delay={0.08}>
            <div className="flex items-end justify-between gap-4 mb-6">
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-gold-700 font-semibold">
                  Patient Reading
                </p>
                <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-navy-900">
                  Dental health tips
                </h2>
              </div>
              <Link
                to="/tips"
                className="text-xs font-semibold text-navy-900 underline underline-offset-4 decoration-gold-500 whitespace-nowrap"
              >
                All articles
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {ARTICLES.slice(0, 2).map((article) => (
                <Link
                  key={article.slug}
                  to={`/tips#${article.slug}`}
                  className="hairline-card rounded-2xl overflow-hidden flex flex-col"
                >
                  <ImageCard imageKey={article.imageKey} aspectClass="aspect-[16/10]" />
                  <div className="p-5 flex-1 flex flex-col">
                    <TagPill variant="mauve" className="self-start mb-2.5">
                      {article.status}
                    </TagPill>
                    <h3 className="font-serif text-xl text-navy-900 leading-snug">
                      {article.title}
                    </h3>
                    <p className="mt-2 text-xs text-navy-600 leading-relaxed flex-1">
                      {article.excerpt}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </SoftReveal>
        </div>
      </section>

      {/* ================================================================= */}
      {/* EDUCATIONAL INSTAGRAM SECTION (No promotions, no patients)        */}
      {/* ================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-8">
        <SoftReveal>
          <div className="rounded-3xl bg-white border border-ivory-300 p-7 sm:p-10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-gold-700 font-semibold inline-flex items-center gap-1.5">
                  <Instagram className="w-3.5 h-3.5" />
                  Oral Health Education
                </p>
                <h2 className="mt-1 font-serif text-3xl text-navy-900">
                  Educational posts {CLINIC.instagramConfirmed ? CLINIC.instagramHandle : '(handle to confirm)'}
                </h2>
              </div>
              <TagPill variant="neutral">Education only · No patient photos</TagPill>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {EDUCATIONAL_INSTAGRAM_POSTS.map((post, idx) => (
                <div
                  key={post.id}
                  className={`rounded-2xl p-5 flex flex-col justify-between min-h-[190px] border ${
                    idx % 2 === 0
                      ? 'bg-ivory-100 border-ivory-300 text-navy-900'
                      : 'bg-mauve-200/45 border-mauve-400/35 text-navy-900'
                  }`}
                >
                  <span className="text-[10px] uppercase tracking-[0.16em] font-semibold text-gold-700">
                    {post.topic}
                  </span>
                  <p className="my-3 font-serif text-xl leading-snug">{post.title}</p>
                  <p className="text-[11px] text-navy-600 leading-relaxed">{post.caption}</p>
                </div>
              ))}
            </div>
          </div>
        </SoftReveal>
      </section>
    </div>
  );
}
