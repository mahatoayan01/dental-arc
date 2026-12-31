import React from 'react';
import { ShieldCheck, ExternalLink } from 'lucide-react';
import { CLINIC, IMAGE_ASSETS, REGULATORY_LINKS, SITE_SWITCHES } from '../data/clinicData';

export default function Privacy() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-14 sm:py-20 space-y-12">
      <div className="space-y-4">
        <p className="text-[11px] uppercase tracking-[0.2em] text-gold-700 font-semibold inline-flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5" />
          Governance & Transparency
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl text-navy-900 leading-tight">
          Privacy Policy & Disclaimer
        </h1>
        <p className="text-sm text-navy-600">
          Last updated: 31 December 2026 · Demo preview (`demoMode: {String(SITE_SWITCHES.demoMode)}`)
        </p>
      </div>

      <section className="space-y-4 text-sm text-navy-700 leading-relaxed">
        <h2 className="font-serif text-3xl text-navy-900">1. What forms collect</h2>
        <p>
          The booking, contact, and new-patient forms collect basic contact and scheduling details
          only: name, age, phone number, email address, preferred date/time, dentist, general visit
          reason, and (for video consultations) current country, state, consent confirmation, and
          parent/guardian name for minors. Forms intentionally do <strong>not</strong> ask for
          medical history, X-rays, reports, or symptoms.
        </p>
      </section>

      <section className="space-y-4 text-sm text-navy-700 leading-relaxed">
        <h2 className="font-serif text-3xl text-navy-900">
          2. How requests are sent (No backend server)
        </h2>
        <p>
          This demo website is a static React application with no backend server, database, or
          payment gateway. When you press “Send request”, your details are formatted into a
          pre-filled message that opens directly in <strong>WhatsApp</strong> or your{' '}
          <strong>email client</strong>. No appointment is confirmed until the clinic replies.
        </p>
      </section>

      <section className="space-y-4 text-sm text-navy-700 leading-relaxed">
        <h2 className="font-serif text-3xl text-navy-900">3. What is stored in your browser</h2>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            <strong>localStorage (`tda_demo_bookings_v1`):</strong> Stores fictional seed entries
            plus any demo appointment requests you submit, purely so the Owner Dashboard demo works
            locally on this device.
          </li>
          <li>
            <strong>localStorage (`tda_text_size`):</strong> Remembers your chosen accessibility
            text size (`A`, `A+`, `A++`).
          </li>
          <li>
            <strong>sessionStorage (`tda_demo_owner_session`):</strong> Tracks whether the demo
            owner login screen is open in the current tab. This is <strong>not</strong> secure
            authentication and must never hold real patient data.
          </li>
        </ul>
      </section>

      <section className="space-y-4 text-sm text-navy-700 leading-relaxed">
        <h2 className="font-serif text-3xl text-navy-900">4. Medical & dental disclaimer</h2>
        <p>
          Content on this website is educational only and does not diagnose any condition or replace
          an in-person dental examination. {CLINIC.emergencyNotice}
        </p>
      </section>

      <section className="space-y-4 text-sm text-navy-700 leading-relaxed">
        <h2 className="font-serif text-3xl text-navy-900">
          5. Regulatory references checked (31 December 2026)
        </h2>
        <ul className="space-y-3">
          {REGULATORY_LINKS.map((ref) => (
            <li
              key={ref.label}
              className="p-4 rounded-xl bg-white border border-ivory-300 flex flex-col gap-1"
            >
              <a
                href={ref.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-navy-900 inline-flex items-center gap-1.5 underline decoration-gold-500"
              >
                {ref.label}
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <span className="text-xs text-navy-600">{ref.note}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-4 text-sm text-navy-700 leading-relaxed">
        <h2 className="font-serif text-3xl text-navy-900">6. Image sources</h2>
        <p className="text-xs text-navy-600">
          No patient photos, dentist portraits, before-and-after results, or AI-generated clinic
          premises are used. Every illustration below is a neutral studio still life stored locally
          and labelled “AI-generated · Sample image”.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-ivory-300 bg-white">
          <table className="w-full text-left text-xs">
            <thead className="bg-ivory-200 text-navy-900">
              <tr>
                <th className="p-3 font-semibold">File</th>
                <th className="p-3 font-semibold">Type & Source</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ivory-300">
              {Object.values(IMAGE_ASSETS).map((img, i) => (
                <tr key={i}>
                  <td className="p-3 font-mono text-[11px]">{img.src}</td>
                  <td className="p-3 text-navy-600">{img.source}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
