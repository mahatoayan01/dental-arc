import React, { useState } from 'react';
import { ChevronDown, ShieldCheck, MessageCircle, Mail, CheckCircle2 } from 'lucide-react';
import { CLINIC, FAQS, HYGIENE_STANDARDS } from '../data/clinicData';
import { TagPill } from '../components/MotionPrimitives';

export default function PatientGuide() {
  const [openFaq, setOpenFaq] = useState(0);
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    preferredTime: 'Morning (10:30 AM – 1:30 PM)',
    language: 'English',
    consent: false,
  });
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e, channel) => {
    e.preventDefault();
    if (!form.fullName.trim() || !form.phone.trim()) {
      setError('Please enter your name and phone number.');
      return;
    }
    if (!form.consent) {
      setError('Please confirm that you understand this form collects contact details only.');
      return;
    }
    setError('');

    const message = [
      `Hello ${CLINIC.name},`,
      'New Patient Contact Details (No medical history):',
      `Name: ${form.fullName}`,
      `Phone: ${form.phone}`,
      form.email ? `Email: ${form.email}` : null,
      `Preferred time: ${form.preferredTime}`,
      `Preferred language: ${form.language}`,
      '',
      'Please reply to confirm an appointment.',
    ]
      .filter(Boolean)
      .join('\n');

    if (channel === 'whatsapp') {
      window.open(
        `https://wa.me/${CLINIC.whatsappNumber}?text=${encodeURIComponent(message)}`,
        '_blank',
        'noopener,noreferrer'
      );
    } else {
      window.location.href = `mailto:${CLINIC.email}?subject=${encodeURIComponent(
        'New Patient Contact — The Dental Arc'
      )}&body=${encodeURIComponent(message)}`;
    }
    setSubmitted(true);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20 space-y-16">
      <div className="max-w-3xl space-y-4">
        <p className="text-[11px] uppercase tracking-[0.2em] text-gold-700 font-semibold">
          Patient Guide
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-navy-900 leading-[1.08]">
          Preparing for your <em className="italic font-normal text-mauve-700">visit</em>
        </h1>
        <p className="text-base text-navy-600 leading-relaxed">
          Clear practical answers, hygiene placeholders awaiting clinic verification, and a simple
          new-patient contact form that intentionally never asks for symptoms or medical history.
        </p>
      </div>

      {/* Hygiene & Sterilisation */}
      <section className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-serif text-3xl text-navy-900 inline-flex items-center gap-2">
            <ShieldCheck className="w-6 h-6 text-gold-600" />
            Hygiene & sterilisation
          </h2>
          <TagPill variant="mauve">Placeholders — confirm with clinic</TagPill>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {HYGIENE_STANDARDS.map((h) => (
            <div key={h.title} className="hairline-card rounded-2xl p-6 space-y-2">
              <p className="text-[10px] uppercase tracking-[0.12em] font-semibold text-mauve-700">
                {h.status}
              </p>
              <h3 className="font-serif text-xl text-navy-900">{h.title}</h3>
              <p className="text-xs text-navy-600 leading-relaxed">{h.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ + New Patient Form Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-6 space-y-6">
          <h2 className="font-serif text-3xl text-navy-900">Frequently asked questions</h2>
          <div className="divide-y divide-ivory-300 border-y border-ivory-300">
            {FAQS.map((faq, idx) => {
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
        </div>

        {/* New Patient Form — NO medical history or symptoms */}
        <div className="lg:col-span-6 rounded-3xl bg-white border border-ivory-300 p-7 sm:p-8 shadow-soft space-y-5">
          <div>
            <TagPill variant="gold" className="mb-2">
              No medical history or symptoms collected
            </TagPill>
            <h2 className="font-serif text-3xl text-navy-900">New-patient contact form</h2>
            <p className="mt-1.5 text-xs text-navy-600 leading-relaxed">
              Share basic contact preferences only. Any health history is discussed privately in
              person with the dentist at your visit.
            </p>
          </div>

          <form className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-navy-900 mb-1.5">
                Full name *
              </label>
              <input
                type="text"
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                placeholder="Your full name"
                className="w-full rounded-xl border border-ivory-300 bg-ivory-50 px-4 py-2.5 text-sm focus:border-gold-500 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-navy-900 mb-1.5">
                  Phone number *
                </label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="10-digit mobile number"
                  className="w-full rounded-xl border border-ivory-300 bg-ivory-50 px-4 py-2.5 text-sm focus:border-gold-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-navy-900 mb-1.5">
                  Email (optional)
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="name@example.com"
                  className="w-full rounded-xl border border-ivory-300 bg-ivory-50 px-4 py-2.5 text-sm focus:border-gold-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-navy-900 mb-1.5">
                  Preferred time to reach you
                </label>
                <select
                  value={form.preferredTime}
                  onChange={(e) => setForm({ ...form, preferredTime: e.target.value })}
                  className="w-full rounded-xl border border-ivory-300 bg-ivory-50 px-4 py-2.5 text-sm focus:border-gold-500 focus:outline-none"
                >
                  <option>Morning (10:30 AM – 1:30 PM)</option>
                  <option>Afternoon (1:30 PM – 5:00 PM)</option>
                  <option>Evening (5:00 PM – 8:30 PM)</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-navy-900 mb-1.5">
                  Preferred language
                </label>
                <select
                  value={form.language}
                  onChange={(e) => setForm({ ...form, language: e.target.value })}
                  className="w-full rounded-xl border border-ivory-300 bg-ivory-50 px-4 py-2.5 text-sm focus:border-gold-500 focus:outline-none"
                >
                  <option>English</option>
                  <option>Marathi</option>
                  <option>Hindi (confirm with clinic)</option>
                </select>
              </div>
            </div>

            <label className="flex items-start gap-2.5 text-xs text-navy-600 cursor-pointer pt-1">
              <input
                type="checkbox"
                checked={form.consent}
                onChange={(e) => setForm({ ...form, consent: e.target.checked })}
                className="mt-0.5 accent-navy-900"
              />
              <span>
                I understand this form prepares a contact request sent via WhatsApp or email. It
                does not store medical records, and nothing is confirmed until the clinic replies.
              </span>
            </label>

            {error && <p className="text-xs font-medium text-mauve-700">{error}</p>}
            {submitted && (
              <p className="text-xs font-medium text-gold-700 inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                Request draft opened. Nothing is confirmed until the clinic replies.
              </p>
            )}

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={(e) => handleSubmit(e, 'whatsapp')}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-navy-900 text-ivory-50 px-5 py-3 text-xs font-semibold hover:bg-navy-800 transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#E8D59C]" />
                Send via WhatsApp
              </button>
              <button
                type="button"
                onClick={(e) => handleSubmit(e, 'email')}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-full border border-ivory-300 bg-ivory-100 text-navy-900 px-5 py-3 text-xs font-semibold hover:border-gold-500 transition-colors"
              >
                <Mail className="w-4 h-4 text-gold-600" />
                Send via Email
              </button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}
