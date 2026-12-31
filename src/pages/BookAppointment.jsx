import React, { useMemo, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  Calendar,
  Video,
  Building2,
  MessageCircle,
  Mail,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
} from 'lucide-react';
import { CLINIC, DENTISTS, SITE_SWITCHES, TREATMENTS } from '../data/clinicData';
import { addDemoBooking } from '../utils/storage';
import { TagPill } from '../components/MotionPrimitives';

const TIME_SLOTS = [
  '10:30 AM',
  '11:00 AM',
  '11:30 AM',
  '12:00 PM',
  '12:30 PM',
  '01:00 PM',
  '02:30 PM',
  '03:00 PM',
  '03:30 PM',
  '04:00 PM',
  '04:30 PM',
  '05:00 PM',
  '05:30 PM',
  '06:00 PM',
  '06:30 PM',
  '07:00 PM',
  '07:30 PM',
  '08:00 PM',
];

function getNextOpenDateString() {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  if (d.getDay() === 0) d.setDate(d.getDate() + 1); // Skip Sunday
  return d.toISOString().split('T')[0];
}

function getTodayString() {
  return new Date().toISOString().split('T')[0];
}

function isSunday(dateStr) {
  if (!dateStr) return false;
  const [y, m, day] = dateStr.split('-').map(Number);
  return new Date(y, m - 1, day).getDay() === 0;
}

export default function BookAppointment() {
  const [params] = useSearchParams();
  const initialMode =
    SITE_SWITCHES.showVideoConsult && params.get('mode') === 'video' ? 'video' : 'clinic';
  const initialTreatment = params.get('treatment') || 'New concern';
  const initialDentist = params.get('dentist') || DENTISTS[0].name;

  const [mode, setMode] = useState(initialMode);
  const [dentist, setDentist] = useState(initialDentist);
  const [reason, setReason] = useState(initialTreatment);
  const [date, setDate] = useState(getNextOpenDateString());
  const [slot, setSlot] = useState('11:00 AM');
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [patientStatus, setPatientStatus] = useState('New');
  const [country, setCountry] = useState('India');
  const [stateName, setStateName] = useState('Maharashtra');
  const [guardianName, setGuardianName] = useState('');
  const [videoConsent, setVideoConsent] = useState(false);
  const [payOption, setPayOption] = useState('pay-later');
  const [errors, setErrors] = useState({});
  const [submittedChannel, setSubmittedChannel] = useState('');

  const isMinor = useMemo(() => {
    const num = Number(age);
    return age !== '' && !Number.isNaN(num) && num > 0 && num < 18;
  }, [age]);

  const reasonOptions = useMemo(
    () => [
      'New concern',
      'Follow-up',
      'Second opinion',
      ...TREATMENTS.map((t) => t.name),
    ],
    []
  );

  const validate = () => {
    const next = {};
    const today = getTodayString();
    if (!date) next.date = 'Please select a preferred date.';
    else if (date < today) next.date = 'Past dates cannot be selected.';
    else if (isSunday(date))
      next.date =
        'Clinic is listed as Closed on Sundays. Please pick Mon–Sat, or call to enquire about Sunday by appointment.';

    if (!slot) next.slot = 'Please pick a preferred time slot.';
    if (!name.trim()) next.name = 'Full name is required.';

    const ageNum = Number(age);
    if (!age || Number.isNaN(ageNum) || ageNum < 1 || ageNum > 120) {
      next.age = 'Please enter a valid age (1–120).';
    }

    const digits = phone.replace(/\D/g, '');
    if (digits.length < 8) next.phone = 'Please enter a valid phone number.';

    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      next.email = 'Please enter a valid email address.';
    }

    if (mode === 'video') {
      if (!country.trim()) next.country = 'Current country is required for video consultations.';
      if (!stateName.trim()) next.stateName = 'Current state is required for video consultations.';
      if (!videoConsent)
        next.videoConsent = 'Please confirm consent and understanding of video consultation limits.';
      if (isMinor && !guardianName.trim()) {
        next.guardianName = 'Parent or guardian name is required for anyone under 18.';
      }
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const buildRequestText = () => {
    return [
      `Hello ${CLINIC.name},`,
      `Appointment Request (${mode === 'video' ? 'VIDEO CONSULTATION' : 'CLINIC VISIT'})`,
      `Dentist: ${dentist}`,
      `Treatment / Reason: ${reason}`,
      `Preferred Date: ${date}`,
      `Preferred Time: ${slot}`,
      `Patient Name: ${name}`,
      `Age: ${age}`,
      `New / Returning: ${patientStatus}`,
      `Phone: ${phone}`,
      `Email: ${email}`,
      mode === 'video' ? `Current Location: ${stateName}, ${country}` : null,
      mode === 'video' && isMinor ? `Parent / Guardian: ${guardianName}` : null,
      mode === 'video' ? 'Video consult consent: Confirmed' : null,
      `Payment preference: ${
        payOption === 'demo-online'
          ? 'DEMO online checkout (₹0 real money collected)'
          : 'Pay at clinic after confirmation'
      }`,
      '',
      'Note: No symptoms or medical history included. Waiting for clinic confirmation.',
    ]
      .filter(Boolean)
      .join('\n');
  };

  const handleSend = (channel) => {
    if (!validate()) return;

    const demoRecord = {
      id: `DEMO-${Math.floor(1000 + Math.random() * 9000)}`,
      type: mode,
      patientName: name.trim(),
      age: Number(age),
      phone: phone.trim(),
      email: email.trim(),
      ...(mode === 'video' ? { country: country.trim(), state: stateName.trim() } : {}),
      ...(mode === 'video' && isMinor ? { guardianName: guardianName.trim() } : {}),
      dentist,
      reason,
      patientStatus,
      date,
      slot,
      status: 'Pending',
      amount: payOption === 'demo-online' ? (mode === 'video' ? 500 : 800) : 0,
      paymentStatus:
        payOption === 'demo-online' ? 'DEMO only (₹0 real money)' : 'Pay at clinic',
      meetingLink: '',
    };

    addDemoBooking(demoRecord);

    const text = buildRequestText();
    if (channel === 'whatsapp') {
      window.open(
        `https://wa.me/${CLINIC.whatsappNumber}?text=${encodeURIComponent(text)}`,
        '_blank',
        'noopener,noreferrer'
      );
    } else {
      window.location.href = `mailto:${CLINIC.email}?subject=${encodeURIComponent(
        `Appointment Request — ${CLINIC.name} (${date})`
      )}&body=${encodeURIComponent(text)}`;
    }
    setSubmittedChannel(channel);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-10">
      <div className="max-w-3xl space-y-3">
        <p className="text-[11px] uppercase tracking-[0.2em] text-gold-700 font-semibold">
          Appointment Request
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl text-navy-900 leading-[1.08]">
          Book a visit at <em className="italic font-normal text-mauve-700">The Dental Arc</em>
        </h1>
        <p className="text-sm text-navy-600 leading-relaxed">
          Do <strong>not</strong> share medical history or symptoms in this form. Sending a request
          opens WhatsApp or email pre-filled with your details —{' '}
          <strong>nothing is confirmed until the clinic replies.</strong>
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Form Card */}
        <div className="lg:col-span-8 bg-white border border-ivory-300 rounded-3xl p-6 sm:p-9 shadow-soft space-y-7">
          {/* Visit Type Toggle (Video hidden completely when switch OFF) */}
          {SITE_SWITCHES.showVideoConsult && (
            <div className="space-y-2">
              <div className="grid grid-cols-2 gap-2 p-1.5 rounded-full bg-ivory-200 border border-ivory-300">
                <button
                  type="button"
                  onClick={() => setMode('clinic')}
                  className={`inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-full text-xs font-semibold transition-all ${
                    mode === 'clinic'
                      ? 'bg-navy-900 text-ivory-50 shadow-soft'
                      : 'text-navy-700 hover:text-navy-900'
                  }`}
                >
                  <Building2 className="w-4 h-4" />
                  Clinic visit
                </button>
                <button
                  type="button"
                  onClick={() => setMode('video')}
                  className={`inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-full text-xs font-semibold transition-all ${
                    mode === 'video'
                      ? 'bg-navy-900 text-ivory-50 shadow-soft'
                      : 'text-navy-700 hover:text-navy-900'
                  }`}
                >
                  <Video className="w-4 h-4" />
                  Video consultation
                </button>
              </div>
              {mode === 'video' && SITE_SWITCHES.videoConsultNeedsConfirmation && (
                <div className="flex flex-wrap items-center gap-2 text-xs text-navy-600 pt-1">
                  <TagPill variant="mauve">Clinic to confirm before going live</TagPill>
                  <span>Not for emergencies. Link sent via Meet / Zoom / WhatsApp after reply.</span>
                </div>
              )}
            </div>
          )}

          {/* Dentist & Reason */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-semibold text-navy-900 mb-1.5">Dentist</label>
              <select
                value={dentist}
                onChange={(e) => setDentist(e.target.value)}
                className="w-full rounded-xl border border-ivory-300 bg-ivory-50 px-4 py-2.5 text-sm focus:border-gold-500 focus:outline-none"
              >
                {DENTISTS.map((d) => (
                  <option key={d.id} value={d.name}>
                    {d.name}
                  </option>
                ))}
                <option value="First available dentist">First available dentist</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-navy-900 mb-1.5">
                Treatment or reason
              </label>
              <select
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                className="w-full rounded-xl border border-ivory-300 bg-ivory-50 px-4 py-2.5 text-sm focus:border-gold-500 focus:outline-none"
              >
                {reasonOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Date & Time Slots */}
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 items-start">
              <div>
                <label className="block text-xs font-semibold text-navy-900 mb-1.5">
                  Preferred date * (Mon – Sat)
                </label>
                <input
                  type="date"
                  min={getTodayString()}
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full rounded-xl border border-ivory-300 bg-ivory-50 px-4 py-2.5 text-sm focus:border-gold-500 focus:outline-none"
                />
                {errors.date && (
                  <p className="mt-1.5 text-xs text-mauve-700 flex items-start gap-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                    {errors.date}
                  </p>
                )}
              </div>
              <div>
                <label className="block text-xs font-semibold text-navy-900 mb-1.5">
                  Patient status
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {['New', 'Returning'].map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setPatientStatus(st)}
                      className={`py-2.5 rounded-xl border text-xs font-semibold transition-colors ${
                        patientStatus === st
                          ? 'bg-navy-900 text-ivory-50 border-navy-900'
                          : 'bg-ivory-50 text-navy-700 border-ivory-300 hover:border-gold-500'
                      }`}
                    >
                      {st} patient
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-navy-900 mb-2">
                Preferred time slot * ({CLINIC.hoursSummary})
              </label>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                {TIME_SLOTS.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setSlot(t)}
                    className={`py-2 px-1 rounded-full text-[11px] font-semibold border transition-colors ${
                      slot === t
                        ? 'bg-navy-900 text-ivory-50 border-navy-900'
                        : 'bg-ivory-50 text-navy-700 border-ivory-300 hover:border-gold-500'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
              {errors.slot && <p className="mt-1 text-xs text-mauve-700">{errors.slot}</p>}
            </div>
          </div>

          {/* Patient Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2 border-t border-ivory-300">
            <div>
              <label className="block text-xs font-semibold text-navy-900 mb-1.5">
                Full name *
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
                className="w-full rounded-xl border border-ivory-300 bg-ivory-50 px-4 py-2.5 text-sm focus:border-gold-500 focus:outline-none"
              />
              {errors.name && <p className="mt-1 text-xs text-mauve-700">{errors.name}</p>}
            </div>

            <div>
              <label className="block text-xs font-semibold text-navy-900 mb-1.5">Age *</label>
              <input
                type="number"
                min="1"
                max="120"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                placeholder="Years"
                className="w-full rounded-xl border border-ivory-300 bg-ivory-50 px-4 py-2.5 text-sm focus:border-gold-500 focus:outline-none"
              />
              {errors.age && <p className="mt-1 text-xs text-mauve-700">{errors.age}</p>}
            </div>

            <div>
              <label className="block text-xs font-semibold text-navy-900 mb-1.5">
                Phone number *
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 90000 00000"
                className="w-full rounded-xl border border-ivory-300 bg-ivory-50 px-4 py-2.5 text-sm focus:border-gold-500 focus:outline-none"
              />
              {errors.phone && <p className="mt-1 text-xs text-mauve-700">{errors.phone}</p>}
            </div>

            <div>
              <label className="block text-xs font-semibold text-navy-900 mb-1.5">Email *</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-ivory-300 bg-ivory-50 px-4 py-2.5 text-sm focus:border-gold-500 focus:outline-none"
              />
              {errors.email && <p className="mt-1 text-xs text-mauve-700">{errors.email}</p>}
            </div>
          </div>

          {/* Video Consultation Extra Fields */}
          {mode === 'video' && (
            <div className="rounded-2xl bg-ivory-100 border border-gold-500/35 p-5 space-y-4">
              <p className="text-xs uppercase tracking-[0.14em] font-semibold text-gold-700">
                Required for video consultation
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-navy-900 mb-1.5">
                    Current country *
                  </label>
                  <input
                    type="text"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="w-full rounded-xl border border-ivory-300 bg-white px-4 py-2.5 text-sm focus:border-gold-500 focus:outline-none"
                  />
                  {errors.country && (
                    <p className="mt-1 text-xs text-mauve-700">{errors.country}</p>
                  )}
                </div>
                <div>
                  <label className="block text-xs font-semibold text-navy-900 mb-1.5">
                    Current state *
                  </label>
                  <input
                    type="text"
                    value={stateName}
                    onChange={(e) => setStateName(e.target.value)}
                    className="w-full rounded-xl border border-ivory-300 bg-white px-4 py-2.5 text-sm focus:border-gold-500 focus:outline-none"
                  />
                  {errors.stateName && (
                    <p className="mt-1 text-xs text-mauve-700">{errors.stateName}</p>
                  )}
                </div>
              </div>

              {isMinor && (
                <div>
                  <label className="block text-xs font-semibold text-navy-900 mb-1.5">
                    Parent / legal guardian name * (required for patients under 18)
                  </label>
                  <input
                    type="text"
                    value={guardianName}
                    onChange={(e) => setGuardianName(e.target.value)}
                    placeholder="Full name of parent or guardian"
                    className="w-full rounded-xl border border-ivory-300 bg-white px-4 py-2.5 text-sm focus:border-gold-500 focus:outline-none"
                  />
                  {errors.guardianName && (
                    <p className="mt-1 text-xs text-mauve-700">{errors.guardianName}</p>
                  )}
                </div>
              )}

              <label className="flex items-start gap-2.5 text-xs text-navy-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={videoConsent}
                  onChange={(e) => setVideoConsent(e.target.checked)}
                  className="mt-0.5 accent-navy-900"
                />
                <span>
                  I consent to a remote video discussion and understand it cannot replace an
                  in-person examination or treatment, and is not for emergencies.
                </span>
              </label>
              {errors.videoConsent && (
                <p className="text-xs text-mauve-700">{errors.videoConsent}</p>
              )}
            </div>
          )}

          {/* Clearly Labelled DEMO Payment Option */}
          <div className="rounded-2xl bg-mauve-200/30 border border-mauve-500/30 p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-semibold text-navy-900">Checkout Preference</p>
              <TagPill variant="mauve">DEMO only — no real money taken</TagPill>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setPayOption('pay-later')}
                className={`text-left p-3.5 rounded-xl border transition-colors ${
                  payOption === 'pay-later'
                    ? 'bg-white border-navy-900'
                    : 'bg-white/60 border-ivory-300 hover:border-gold-500'
                }`}
              >
                <p className="text-xs font-semibold text-navy-900">Pay at clinic after reply</p>
                <p className="text-[11px] text-navy-600 mt-0.5">
                  Cards, debit cards & Google Pay accepted at clinic.
                </p>
              </button>
              <button
                type="button"
                onClick={() => setPayOption('demo-online')}
                className={`text-left p-3.5 rounded-xl border transition-colors ${
                  payOption === 'demo-online'
                    ? 'bg-white border-navy-900'
                    : 'bg-white/60 border-ivory-300 hover:border-gold-500'
                }`}
              >
                <p className="text-xs font-semibold text-navy-900">
                  Simulate online payment (DEMO)
                </p>
                <p className="text-[11px] text-navy-600 mt-0.5">
                  Collects NO card, UPI, or bank details. Charges ₹0.
                </p>
              </button>
            </div>
          </div>

          {/* Submit Buttons */}
          <div className="space-y-3 pt-2">
            <p className="text-xs text-navy-600">
              Clicking below opens your pre-filled request in WhatsApp or email and logs a local
              demo entry on this device. <strong>Nothing is confirmed until the clinic replies.</strong>
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => handleSend('whatsapp')}
                className="flex-1 min-w-[200px] inline-flex items-center justify-center gap-2 rounded-full bg-navy-900 text-ivory-50 px-6 py-3.5 text-sm font-semibold hover:bg-navy-800 transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#E8D59C]" />
                Send request via WhatsApp
              </button>
              <button
                type="button"
                onClick={() => handleSend('email')}
                className="flex-1 min-w-[200px] inline-flex items-center justify-center gap-2 rounded-full border border-navy-900/20 bg-ivory-100 text-navy-900 px-6 py-3.5 text-sm font-semibold hover:border-gold-500 transition-colors"
              >
                <Mail className="w-4 h-4 text-gold-600" />
                Send request via Email
              </button>
            </div>

            {submittedChannel && (
              <div className="rounded-xl bg-gold-100 border border-gold-500/40 p-4 text-xs text-navy-900 flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-gold-700 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold">
                    Draft opened in {submittedChannel === 'whatsapp' ? 'WhatsApp' : 'Email'} and
                    saved locally to the demo dashboard.
                  </p>
                  <p className="text-navy-600 mt-0.5">
                    Reminder: Your appointment is NOT confirmed until the clinic replies directly.
                    {payOption === 'demo-online' && ' No real payment was processed (DEMO mode).'}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Summary Sidebar */}
        <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-28">
          <div className="rounded-3xl bg-navy-900 text-ivory-100 p-7 space-y-4">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#E8D59C] font-semibold">
              <Calendar className="w-4 h-4" />
              Request Summary
            </div>
            <dl className="divide-y divide-ivory-300/15 text-sm">
              <div className="py-2.5 flex justify-between gap-2">
                <dt className="text-ivory-300/75">Type</dt>
                <dd className="font-medium capitalize">{mode} visit</dd>
              </div>
              <div className="py-2.5 flex justify-between gap-2">
                <dt className="text-ivory-300/75">Dentist</dt>
                <dd className="font-medium text-right">{dentist}</dd>
              </div>
              <div className="py-2.5 flex justify-between gap-2">
                <dt className="text-ivory-300/75">Reason</dt>
                <dd className="font-medium text-right">{reason}</dd>
              </div>
              <div className="py-2.5 flex justify-between gap-2">
                <dt className="text-ivory-300/75">Date</dt>
                <dd className="font-medium">{date || '—'}</dd>
              </div>
              <div className="py-2.5 flex justify-between gap-2">
                <dt className="text-ivory-300/75">Time</dt>
                <dd className="font-medium">{slot || '—'}</dd>
              </div>
              <div className="py-2.5 flex justify-between gap-2">
                <dt className="text-ivory-300/75">Checkout</dt>
                <dd className="font-medium text-right text-[#E8D59C]">
                  {payOption === 'demo-online' ? 'DEMO (₹0 real money)' : 'Pay at clinic'}
                </dd>
              </div>
            </dl>
          </div>

          <div className="rounded-2xl bg-white border border-ivory-300 p-5 text-xs text-navy-600 leading-relaxed space-y-2">
            <p className="inline-flex items-center gap-1.5 font-semibold text-navy-900">
              <ShieldCheck className="w-4 h-4 text-gold-600" />
              Privacy reminder
            </p>
            <p>
              This form intentionally omits medical history and symptoms. Demo bookings are stored
              only in this browser’s local storage. See our{' '}
              <Link to="/privacy" className="underline decoration-gold-500 text-navy-900">
                Privacy Policy & Disclaimer
              </Link>
              .
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
