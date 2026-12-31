import React from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, Phone, Clock, MapPin, Calendar } from 'lucide-react';
import { CLINIC } from '../data/clinicData';

export default function Emergency() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-14 sm:py-20 space-y-12">
      {/* Urgent Medical Warning Banner */}
      <section className="rounded-3xl bg-mauve-700 text-ivory-50 p-7 sm:p-10 shadow-card space-y-5">
        <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold text-[#F6E2B0]">
          <AlertTriangle className="w-4 h-4" />
          Urgent Medical Notice
        </div>
        <h1 className="font-serif text-3xl sm:text-5xl leading-tight">
          When to seek emergency hospital care right away
        </h1>
        <p className="text-base text-ivory-100/95 leading-relaxed max-w-3xl">
          {CLINIC.emergencyNotice}
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <a
            href={`tel:${CLINIC.emergencyNumbers.indiaEmergency}`}
            className="inline-flex items-center gap-2 rounded-full bg-ivory-50 text-navy-900 px-6 py-3 text-sm font-bold hover:bg-ivory-200 transition-colors"
          >
            <Phone className="w-4 h-4 text-mauve-700" />
            Call {CLINIC.emergencyNumbers.indiaEmergency} (Emergency Services)
          </a>
          <a
            href={`tel:${CLINIC.emergencyNumbers.indiaAmbulance}`}
            className="inline-flex items-center gap-2 rounded-full border border-ivory-100/50 text-ivory-50 px-6 py-3 text-sm font-semibold hover:bg-ivory-50/10 transition-colors"
          >
            Call {CLINIC.emergencyNumbers.indiaAmbulance} (Ambulance)
          </a>
        </div>
      </section>

      {/* Clinic Emergency Contact Card */}
      <section className="rounded-3xl bg-white border border-ivory-300 p-7 sm:p-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        <div className="md:col-span-7 space-y-4">
          <p className="text-[11px] uppercase tracking-[0.2em] text-gold-700 font-semibold">
            Non-Life-Threatening Dental Urgencies
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl text-navy-900">
            Call {CLINIC.name} directly
          </h2>
          <p className="text-sm text-navy-600 leading-relaxed">
            Google Maps lists Emergency services under clinic offerings. For urgent dental issues
            such as a broken tooth, dislodged crown, or severe toothache without breathing or
            swallowing trouble, please phone the clinic first so the team can advise you on the
            earliest available slot.
          </p>
          <div className="flex flex-wrap gap-4 text-xs text-navy-700 pt-1">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-gold-600" />
              {CLINIC.hoursSummary}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-gold-600" />
              D.N. Nagar, Andheri West
            </span>
          </div>
        </div>
        <div className="md:col-span-5 flex flex-col gap-3">
          <a
            href={CLINIC.phoneHref}
            className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-navy-900 text-ivory-50 px-6 py-4 text-base font-semibold hover:bg-navy-800 transition-colors"
          >
            <Phone className="w-5 h-5 text-[#E8D59C]" />
            Call {CLINIC.phoneDisplay}
          </a>
          <Link
            to="/book"
            className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-ivory-300 bg-ivory-100 text-navy-900 px-6 py-3.5 text-sm font-semibold hover:border-gold-500 transition-colors"
          >
            <Calendar className="w-4 h-4 text-gold-600" />
            Request next available visit
          </Link>
        </div>
      </section>

      {/* Safe general guidance */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {[
          {
            title: 'Knocked-out tooth',
            body: 'Hold the tooth gently by the crown (never the root), rinse briefly if dirty without scrubbing, keep it moist in clean milk or saliva, and contact a dentist immediately.',
          },
          {
            title: 'Chipped or broken tooth',
            body: 'Rinse gently with lukewarm water and keep any clean fragments. Avoid chewing on that side until examined by a dentist.',
          },
          {
            title: 'Not for Video Consult',
            body: 'Video consultations are not appropriate for dental emergencies, injuries, uncontrolled bleeding, or swelling.',
          },
        ].map((item) => (
          <div key={item.title} className="hairline-card rounded-2xl p-6 space-y-2">
            <h3 className="font-serif text-2xl text-navy-900">{item.title}</h3>
            <p className="text-sm text-navy-600 leading-relaxed">{item.body}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
