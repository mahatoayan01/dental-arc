import React from 'react';
import { Link } from 'react-router-dom';
import { Video, CheckCircle2, AlertTriangle, ArrowRight, ShieldCheck, Calendar } from 'lucide-react';
import { CLINIC, SITE_SWITCHES, REGULATORY_LINKS } from '../data/clinicData';
import { TagPill } from '../components/MotionPrimitives';

export default function VideoConsultation() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-14 sm:py-20 space-y-12">
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-2.5">
          <p className="text-[11px] uppercase tracking-[0.2em] text-gold-700 font-semibold inline-flex items-center gap-1.5">
            <Video className="w-3.5 h-3.5" />
            Remote Discussion
          </p>
          {SITE_SWITCHES.videoConsultNeedsConfirmation && (
            <TagPill variant="mauve">Clinic to confirm before going live</TagPill>
          )}
        </div>
        <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-navy-900 leading-[1.08]">
          Video <em className="italic font-normal text-mauve-700">consultation</em>
        </h1>
        <p className="text-base text-navy-600 leading-relaxed max-w-2xl">
          An optional remote conversation to help you ask general questions, review an existing
          plan, or check in on orthodontic progress. There is no built-in calling inside this
          website — after confirming your slot, the clinic sends a Google Meet, Zoom, or WhatsApp
          video link.
        </p>
      </div>

      {/* Suitable vs Limits */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <section className="hairline-card rounded-2xl p-7 space-y-4">
          <h2 className="font-serif text-2xl text-navy-900 inline-flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-gold-600" />
            What it suits
          </h2>
          <ul className="space-y-2.5 text-sm text-navy-600 leading-relaxed list-disc pl-5">
            <li>A first discussion before visiting the clinic in person</li>
            <li>A second opinion on general treatment options</li>
            <li>Braces or clear aligner check-ins</li>
            <li>Routine follow-up conversations after an earlier visit</li>
          </ul>
        </section>

        <section className="hairline-card rounded-2xl p-7 space-y-4 bg-mauve-200/25">
          <h2 className="font-serif text-2xl text-navy-900 inline-flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-mauve-700" />
            Important limitations
          </h2>
          <ul className="space-y-2.5 text-sm text-navy-700 leading-relaxed list-disc pl-5">
            <li>Cannot replace an in-person dental examination, X-rays, or treatment</li>
            <li>Not for emergencies, swelling, injuries, or bleeding that will not stop</li>
            <li>Booking requests require manual confirmation from the clinic</li>
            <li>For anyone under 18, a parent or legal guardian must join and consent</li>
          </ul>
        </section>
      </div>

      {/* How it works */}
      <section className="rounded-3xl bg-white border border-ivory-300 p-7 sm:p-10 space-y-6">
        <h2 className="font-serif text-3xl text-navy-900">How the video link is sent</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            {
              step: '01',
              title: 'Send your request',
              body: 'Choose "Video consultation" in the booking form. Include your current country and state, and tick the consent box.',
            },
            {
              step: '02',
              title: 'Clinic confirms timing',
              body: 'The front desk reviews availability and replies directly via WhatsApp or email. Nothing is confirmed until they reply.',
            },
            {
              step: '03',
              title: 'Receive Meet, Zoom, or WhatsApp link',
              body: 'Once confirmed, the clinic shares your preferred video link ahead of the scheduled time.',
            },
          ].map((s) => (
            <div key={s.step} className="border-t border-gold-500/45 pt-4">
              <span className="font-serif text-2xl text-gold-600">{s.step}</span>
              <h3 className="mt-2 font-serif text-xl text-navy-900">{s.title}</h3>
              <p className="mt-1.5 text-sm text-navy-600 leading-relaxed">{s.body}</p>
            </div>
          ))}
        </div>
        <div className="pt-2 flex flex-wrap gap-3">
          <Link
            to="/book?mode=video"
            className="inline-flex items-center gap-2 rounded-full bg-navy-900 text-ivory-50 px-7 py-3.5 text-sm font-semibold hover:bg-navy-800 transition-colors"
          >
            <Calendar className="w-4 h-4 text-[#E8D59C]" />
            Request Video Consultation
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/emergency"
            className="inline-flex items-center gap-2 rounded-full border border-mauve-500/40 bg-white text-mauve-700 px-6 py-3.5 text-sm font-semibold hover:bg-mauve-200/30 transition-colors"
          >
            Emergency guidance
          </Link>
        </div>
      </section>

      {/* Regulatory Note */}
      <section className="rounded-2xl bg-ivory-200/70 border border-ivory-300 p-6 flex items-start gap-3.5">
        <ShieldCheck className="w-5 h-5 text-gold-600 shrink-0 mt-0.5" />
        <div className="space-y-1.5 text-xs text-navy-700 leading-relaxed">
          <p className="font-semibold text-navy-900">
            Regulatory context — India (checked 31 December 2026)
          </p>
          <p>
            Remote consultations in India are guided by the{' '}
            <a
              href={REGULATORY_LINKS[1].url}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-gold-500"
            >
              MoHFW Telemedicine Practice Guidelines (2020)
            </a>
            , covering practitioner identification, patient identity/location verification, explicit
            consent, and guardian presence for minors. Because the Dental Council of India has not
            published a separate standalone teledentistry statute, this demo keeps the video
            consult switch ON with the tag{' '}
            <strong>“Clinic to confirm before going live.”</strong>
          </p>
          <p className="text-navy-600">
            Emergency notice: {CLINIC.emergencyNotice}
          </p>
        </div>
      </section>
    </div>
  );
}
