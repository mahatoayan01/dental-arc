import React from 'react';
import { MapPin, Clock, Phone, ExternalLink, CreditCard } from 'lucide-react';
import { CLINIC } from '../data/clinicData';

export default function Location() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20 space-y-12">
      <div className="max-w-3xl space-y-4">
        <p className="text-[11px] uppercase tracking-[0.2em] text-gold-700 font-semibold">
          Location & Hours
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-navy-900 leading-[1.08]">
          Finding {CLINIC.name}
        </h1>
        <p className="text-base text-navy-600 leading-relaxed">
          Conveniently located in D.N. Nagar, Andheri West, Mumbai — next to Nakshatra Hospital
          (near Azad Nagar Metro & Bhavan’s College).
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-5">
          <div className="hairline-card rounded-2xl p-6 space-y-3">
            <h2 className="font-serif text-2xl text-navy-900 inline-flex items-center gap-2">
              <MapPin className="w-5 h-5 text-gold-600" />
              Address
            </h2>
            <p className="text-sm text-navy-700 leading-relaxed">{CLINIC.fullAddress}</p>
            <p className="text-xs text-navy-600">Plus Code: {CLINIC.plusCode}</p>
            <a
              href={CLINIC.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-navy-900 text-ivory-50 px-5 py-2.5 text-xs font-semibold hover:bg-navy-800 transition-colors mt-2"
            >
              Open in Google Maps
              <ExternalLink className="w-3.5 h-3.5 text-[#E8D59C]" />
            </a>
          </div>

          <div className="hairline-card rounded-2xl p-6 space-y-3">
            <h2 className="font-serif text-2xl text-navy-900 inline-flex items-center gap-2">
              <Clock className="w-5 h-5 text-gold-600" />
              Opening Hours
            </h2>
            <ul className="divide-y divide-ivory-300 text-xs">
              {CLINIC.hours.map((h) => (
                <li key={h.day} className="py-2 flex items-start justify-between gap-4">
                  <span className="font-semibold text-navy-900">{h.day}</span>
                  <span className={`text-right ${h.closed ? 'text-mauve-700' : 'text-navy-600'}`}>
                    {h.display}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="hairline-card rounded-2xl p-6 space-y-2 text-xs text-navy-600">
            <p className="inline-flex items-center gap-2 font-semibold text-navy-900 text-sm">
              <CreditCard className="w-4 h-4 text-gold-600" />
              Payments & Phone
            </p>
            <p>Payments accepted (Google Maps): {CLINIC.paymentsAccepted.join(', ')}</p>
            <p>Insurance / TPA: {CLINIC.insuranceNote}</p>
            <a
              href={CLINIC.phoneHref}
              className="inline-flex items-center gap-1.5 text-navy-900 font-semibold pt-2"
            >
              <Phone className="w-3.5 h-3.5 text-gold-600" />
              {CLINIC.phoneDisplay}
            </a>
          </div>
        </div>

        {/* Map Embed */}
        <div className="lg:col-span-7">
          <div className="rounded-3xl overflow-hidden border border-ivory-300 shadow-card bg-ivory-200 aspect-[4/3] lg:aspect-[5/4]">
            <iframe
              title="The Dental Arc — D.N. Nagar, Andheri West, Mumbai"
              src={`https://maps.google.com/maps?q=${CLINIC.coordinates.lat},${CLINIC.coordinates.lng}&z=16&output=embed`}
              width="100%"
              height="100%"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="border-0 w-full h-full"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
