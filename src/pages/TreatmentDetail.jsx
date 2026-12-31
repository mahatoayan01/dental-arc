import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Calendar, CheckCircle2, Clock, AlertTriangle } from 'lucide-react';
import { TREATMENTS } from '../data/clinicData';
import { ImageCard } from '../components/ImageCard';
import { TagPill } from '../components/MotionPrimitives';

export default function TreatmentDetail() {
  const { slug } = useParams();
  const treatment = TREATMENTS.find((t) => t.slug === slug);

  if (!treatment) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-24 text-center space-y-4">
        <h1 className="font-serif text-4xl text-navy-900">Treatment page not found</h1>
        <Link
          to="/treatments"
          className="inline-flex items-center gap-2 rounded-full bg-navy-900 text-ivory-50 px-6 py-3 text-sm font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Treatments
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-14">
      <Link
        to="/treatments"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy-600 hover:text-navy-900"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        All Treatments
      </Link>

      {/* Header Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7 space-y-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-serif text-2xl text-gold-600">{treatment.number}</span>
            <TagPill variant="neutral">{treatment.category}</TagPill>
            {treatment.verified ? (
              <TagPill variant="gold">Listed by clinic</TagPill>
            ) : (
              <TagPill variant="mauve">Sample: confirm with clinic</TagPill>
            )}
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-navy-900 leading-[1.08]">
            {treatment.name}
          </h1>
          <p className="text-base text-navy-600 leading-relaxed max-w-2xl">{treatment.whatItIs}</p>
          <p className="text-xs text-navy-600 italic">{treatment.verificationNote}</p>

          <div className="pt-3 flex flex-wrap items-center gap-3">
            <Link
              to={`/book?treatment=${encodeURIComponent(treatment.name)}`}
              className="inline-flex items-center gap-2 rounded-full bg-navy-900 text-ivory-50 px-7 py-3.5 text-sm font-semibold hover:bg-navy-800 transition-colors"
            >
              <Calendar className="w-4 h-4 text-[#E8D59C]" />
              Book this
            </Link>
            <span className="inline-flex items-center gap-1.5 text-xs text-navy-600">
              <Clock className="w-3.5 h-3.5 text-gold-600" />
              {treatment.fee ? `Estimated fee: ${treatment.fee}` : treatment.feeNote}
            </span>
          </div>
        </div>
        <div className="lg:col-span-5">
          <ImageCard
            imageKey={treatment.imageKey}
            aspectClass="aspect-[4/3]"
            className="rounded-3xl border border-ivory-300 shadow-card"
          />
        </div>
      </div>

      {/* Details Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <section className="hairline-card rounded-2xl p-7 space-y-3">
          <h2 className="font-serif text-2xl text-navy-900">Who it’s for</h2>
          <p className="text-sm text-navy-600 leading-relaxed">{treatment.whoItsFor}</p>
          <p className="text-xs text-mauve-700 pt-2">
            Suitability is always determined by a dentist after an in-person clinical examination.
          </p>
        </section>

        <section className="hairline-card rounded-2xl p-7 space-y-3">
          <h2 className="font-serif text-2xl text-navy-900">Visits needed</h2>
          <p className="text-sm text-navy-600 leading-relaxed">{treatment.visitsNeeded}</p>
          <p className="text-xs text-navy-600 pt-2">
            <strong>Fee:</strong>{' '}
            {treatment.fee ? treatment.fee : 'Not published online — confirmed after examination.'}
          </p>
        </section>

        <section className="hairline-card rounded-2xl p-7 space-y-4 md:col-span-2">
          <h2 className="font-serif text-2xl text-navy-900">Typical steps</h2>
          <ol className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {treatment.steps.map((step, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 p-4 rounded-xl bg-ivory-100 border border-ivory-300"
              >
                <span className="font-serif text-xl text-gold-600 shrink-0 leading-none">
                  0{idx + 1}
                </span>
                <span className="text-sm text-navy-700 leading-relaxed">{step}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="hairline-card rounded-2xl p-7 space-y-3">
          <h2 className="font-serif text-2xl text-navy-900 inline-flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-gold-600" />
            Aftercare
          </h2>
          <p className="text-sm text-navy-600 leading-relaxed">{treatment.aftercare}</p>
        </section>

        <section className="hairline-card rounded-2xl p-7 space-y-3 bg-mauve-200/20">
          <h2 className="font-serif text-2xl text-navy-900 inline-flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-mauve-700" />
            Possible risks & limitations
          </h2>
          <p className="text-sm text-navy-600 leading-relaxed">{treatment.risks}</p>
        </section>
      </div>

      {/* Bottom CTA */}
      <div className="rounded-3xl bg-navy-900 text-ivory-100 p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#E8D59C] font-semibold">
            Next Step
          </p>
          <h2 className="mt-1 font-serif text-3xl text-ivory-50">
            Have questions about {treatment.name.toLowerCase()}?
          </h2>
        </div>
        <Link
          to={`/book?treatment=${encodeURIComponent(treatment.name)}`}
          className="inline-flex items-center gap-2 rounded-full bg-[#E8D59C] text-navy-900 px-7 py-3.5 text-sm font-semibold hover:bg-ivory-100 transition-colors self-start"
        >
          Book this
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
