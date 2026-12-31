import React, { useState } from 'react';
import { Phone, MessageCircle, Mail, MapPin, CheckCircle2 } from 'lucide-react';
import { CLINIC } from '../data/clinicData';
import { TagPill } from '../components/MotionPrimitives';

export default function Contact() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState('Appointment timings / availability');
  const [sent, setSent] = useState(false);

  const send = (channel) => {
    const body = [
      `Hello ${CLINIC.name},`,
      `Name: ${name || '(not provided)'}`,
      `Phone: ${phone || '(not provided)'}`,
      `Enquiry topic: ${topic}`,
      '',
      'Please note: no medical history or symptoms included.',
    ].join('\n');

    if (channel === 'whatsapp') {
      window.open(
        `https://wa.me/${CLINIC.whatsappNumber}?text=${encodeURIComponent(body)}`,
        '_blank',
        'noopener,noreferrer'
      );
    } else {
      window.location.href = `mailto:${CLINIC.email}?subject=${encodeURIComponent(
        `Enquiry — ${topic}`
      )}&body=${encodeURIComponent(body)}`;
    }
    setSent(true);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20 space-y-12">
      <div className="max-w-2xl space-y-4">
        <p className="text-[11px] uppercase tracking-[0.2em] text-gold-700 font-semibold">
          Contact
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-navy-900 leading-[1.08]">
          Speak with the <em className="italic font-normal text-mauve-700">clinic</em>
        </h1>
        <p className="text-base text-navy-600 leading-relaxed">
          Reach out for timings, directions, or general questions. For medical emergencies, please
          visit the nearest hospital emergency department immediately.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-4">
          <a
            href={CLINIC.phoneHref}
            className="hairline-card rounded-2xl p-6 flex items-start gap-4 block"
          >
            <Phone className="w-5 h-5 text-gold-600 shrink-0 mt-0.5" />
            <div>
              <p className="text-xs uppercase tracking-[0.14em] text-navy-600 font-semibold">
                Phone
              </p>
              <p className="mt-1 font-serif text-2xl text-navy-900">{CLINIC.phoneDisplay}</p>
              <p className="text-xs text-navy-600 mt-1">{CLINIC.hoursSummary}</p>
            </div>
          </a>

          <div className="hairline-card rounded-2xl p-6 flex items-start gap-4">
            <Mail className="w-5 h-5 text-gold-600 shrink-0 mt-0.5" />
            <div>
              <p className="text-xs uppercase tracking-[0.14em] text-navy-600 font-semibold">
                Email (Placeholder)
              </p>
              <p className="mt-1 text-sm font-medium text-navy-900">{CLINIC.email}</p>
              <p className="text-xs text-mauve-700 mt-1">
                Replace placeholder with clinic’s official email in clinicData.js
              </p>
            </div>
          </div>

          <div className="hairline-card rounded-2xl p-6 flex items-start gap-4">
            <MapPin className="w-5 h-5 text-gold-600 shrink-0 mt-0.5" />
            <div>
              <p className="text-xs uppercase tracking-[0.14em] text-navy-600 font-semibold">
                Address
              </p>
              <p className="mt-1 text-sm text-navy-700 leading-relaxed">{CLINIC.fullAddress}</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 rounded-3xl bg-white border border-ivory-300 p-7 sm:p-9 shadow-soft space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-serif text-3xl text-navy-900">Quick enquiry</h2>
            <TagPill variant="neutral">Do not share medical history</TagPill>
          </div>
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-navy-900 mb-1.5">Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full rounded-xl border border-ivory-300 bg-ivory-50 px-4 py-2.5 text-sm focus:border-gold-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-navy-900 mb-1.5">Phone</label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Your phone number"
                  className="w-full rounded-xl border border-ivory-300 bg-ivory-50 px-4 py-2.5 text-sm focus:border-gold-500 focus:outline-none"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-navy-900 mb-1.5">Topic</label>
              <select
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full rounded-xl border border-ivory-300 bg-ivory-50 px-4 py-2.5 text-sm focus:border-gold-500 focus:outline-none"
              >
                <option>Appointment timings / availability</option>
                <option>Directions & parking</option>
                <option>Payment & insurance question</option>
                <option>General clinic enquiry</option>
              </select>
            </div>
            {sent && (
              <p className="text-xs font-medium text-gold-700 inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                Enquiry draft prepared. Replies are handled directly by the clinic.
              </p>
            )}
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => send('whatsapp')}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-navy-900 text-ivory-50 px-5 py-3 text-xs font-semibold hover:bg-navy-800 transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#E8D59C]" />
                Open in WhatsApp
              </button>
              <button
                type="button"
                onClick={() => send('email')}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-full border border-ivory-300 bg-ivory-100 text-navy-900 px-5 py-3 text-xs font-semibold hover:border-gold-500 transition-colors"
              >
                <Mail className="w-4 h-4 text-gold-600" />
                Open in Email
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
