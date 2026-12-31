import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Info, Languages, ShieldCheck } from 'lucide-react';
import { CLINIC, DENTISTS, SITE_SWITCHES } from '../data/clinicData';
import { ImageCard } from '../components/ImageCard';
import { SoftReveal, TagPill } from '../components/MotionPrimitives';

export default function About() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-20 space-y-20">
      {/* Intro Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 space-y-5">
          <p className="text-[11px] uppercase tracking-[0.2em] text-gold-700 font-semibold">
            About the Practice
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-navy-900 leading-[1.08]">
            {CLINIC.name} <span className="block text-2xl sm:text-3xl text-mauve-700 mt-1 italic">{CLINIC.marathiSubtitle}</span>
          </h1>
          <p className="text-base text-navy-600 leading-relaxed max-w-2xl">
            Located in D.N. Nagar, Andheri West, Mumbai, {CLINIC.name} serves individuals and
            families with a focus on digital orthodontics, TMJ care, pediatric care, cosmetic
            consultations, and urgent dental visits. Every treatment recommendation follows an
            in-person clinical examination and clear discussion of options.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              to="/book"
              className="inline-flex items-center gap-2 rounded-full bg-navy-900 text-ivory-50 px-6 py-3 text-sm font-semibold hover:bg-navy-800 transition-colors"
            >
              Request an Appointment
              <ArrowRight className="w-4 h-4 text-[#E8D59C]" />
            </Link>
            <Link
              to="/treatments"
              className="inline-flex items-center gap-2 rounded-full border border-ivory-300 bg-white text-navy-900 px-6 py-3 text-sm font-semibold hover:border-gold-500 transition-colors"
            >
              Explore Treatments
            </Link>
          </div>
        </div>
        <div className="lg:col-span-5">
          <ImageCard
            imageKey="heroArch"
            aspectClass="aspect-[4/4]"
            className="rounded-3xl border border-ivory-300 shadow-card"
          />
        </div>
      </section>

      {/* Dentists Section — showDentistPhotos is OFF for India compliance */}
      <section className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-ivory-300 pb-6">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-gold-700 font-semibold">
              Clinical Team
            </p>
            <h2 className="mt-1 font-serif text-3xl sm:text-4xl text-navy-900">Dentists</h2>
          </div>
          <p className="text-xs text-navy-600 max-w-sm">
            Names listed reflect information visible on the clinic exterior signboard. Council
            registration numbers and unverified credentials must be confirmed by the clinic.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {DENTISTS.map((d) => (
            <SoftReveal key={d.id}>
              <div className="hairline-card rounded-2xl p-7 h-full flex flex-col justify-between gap-5">
                <div className="space-y-3">
                  {/* Note: Dentist photos are completely omitted when SITE_SWITCHES.showDentistPhotos is false */}
                  {SITE_SWITCHES.showDentistPhotos && (
                    <div className="w-24 h-24 rounded-full bg-ivory-200 border border-ivory-300 flex items-center justify-center text-xs text-navy-600">
                      Photo placeholder
                    </div>
                  )}
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-serif text-3xl text-navy-900">{d.name}</h3>
                    {d.qualificationsVerified ? (
                      <TagPill variant="gold">Signboard verified</TagPill>
                    ) : (
                      <TagPill variant="mauve">Confirm with clinic</TagPill>
                    )}
                  </div>
                  <p className="text-sm font-semibold text-navy-700">{d.role}</p>
                  <div className="p-4 rounded-xl bg-ivory-100 border border-ivory-300 space-y-1.5 text-xs text-navy-700">
                    <p>
                      <span className="font-semibold text-navy-900">Qualifications:</span>{' '}
                      {d.qualifications}
                    </p>
                    <p>
                      <span className="font-semibold text-navy-900">Registration:</span>{' '}
                      {d.registrationNumber}
                    </p>
                    <p className="inline-flex items-center gap-1.5 pt-1">
                      <Languages className="w-3.5 h-3.5 text-gold-600" />
                      {d.languages.join(', ')}
                    </p>
                  </div>
                  <p className="text-sm text-navy-600 leading-relaxed">{d.bio}</p>
                </div>

                <div>
                  <Link
                    to={`/book?dentist=${encodeURIComponent(d.name)}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy-900 underline underline-offset-4 decoration-gold-500 hover:text-gold-700"
                  >
                    Request a visit with {d.name}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </SoftReveal>
          ))}
        </div>
      </section>

      {/* Equipment & Technology (factual only) */}
      <section className="space-y-6">
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-gold-700 font-semibold">
            Clinic Technology
          </p>
          <h2 className="mt-1 font-serif text-3xl sm:text-4xl text-navy-900">
            Observed equipment & focus areas
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {CLINIC.technology.map((tech) => (
            <div key={tech.name} className="hairline-card rounded-2xl p-6 space-y-2.5">
              <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-gold-700">
                <CheckCircle2 className="w-3.5 h-3.5" />
                {tech.status}
              </p>
              <h3 className="font-serif text-2xl text-navy-900">{tech.name}</h3>
              <p className="text-sm text-navy-600 leading-relaxed">{tech.note}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Payments, Languages & Regulatory Notice */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-2xl bg-white border border-ivory-300 p-7 space-y-3">
          <h2 className="font-serif text-2xl text-navy-900 inline-flex items-center gap-2">
            <Info className="w-5 h-5 text-gold-600" />
            Practical Information
          </h2>
          <ul className="text-sm text-navy-600 space-y-2">
            <li>
              <strong className="text-navy-900">Payments (Maps listing):</strong>{' '}
              {CLINIC.paymentsAccepted.join(', ')}
            </li>
            <li>
              <strong className="text-navy-900">Insurance / TPA:</strong> {CLINIC.insuranceNote}
            </li>
            <li>
              <strong className="text-navy-900">Languages:</strong> {CLINIC.languages.join(', ')}
            </li>
            <li>
              <strong className="text-navy-900">Amenities:</strong> {CLINIC.amenities.join(', ')}
            </li>
          </ul>
        </div>
        <div className="rounded-2xl bg-ivory-200/70 border border-ivory-300 p-7 space-y-3">
          <h2 className="font-serif text-2xl text-navy-900 inline-flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-gold-600" />
            Ethical Information Notice
          </h2>
          <p className="text-sm text-navy-600 leading-relaxed">
            In accordance with the Dental Council of India (DCI) Revised Code of Ethics Regulations,
            2014 and National Dental Commission digital advisories, this demo site intentionally
            excludes patient reviews, star ratings, promotional offers, before-and-after imagery,
            and superiority claims.
          </p>
        </div>
      </section>
    </div>
  );
}
