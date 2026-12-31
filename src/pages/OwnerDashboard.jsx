import React, { useMemo, useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import {
  AlertTriangle,
  Calendar,
  IndianRupee,
  LogOut,
  RotateCcw,
  Send,
  Video,
  Building2,
} from 'lucide-react';
import {
  getDemoBookings,
  isOwnerLoggedIn,
  resetDemoBookings,
  saveDemoBookings,
  setOwnerLoggedIn,
} from '../utils/storage';
import { TagPill } from '../components/MotionPrimitives';

const STATUSES = ['Pending', 'Confirmed', 'Completed', 'Cancelled', 'No-show'];

export default function OwnerDashboard() {
  const navigate = useNavigate();
  const [bookings, setBookings] = useState(() => getDemoBookings());
  const [typeFilter, setTypeFilter] = useState('all');
  const [linkDrafts, setLinkDrafts] = useState({});
  const [notice, setNotice] = useState('');

  if (!isOwnerLoggedIn()) {
    return <Navigate to="/owner/login" replace />;
  }

  const todayStr = new Date().toISOString().split('T')[0];

  const stats = useMemo(() => {
    const todays = bookings.filter((b) => b.date === todayStr);
    const revenue = bookings.reduce((sum, b) => sum + (Number(b.amount) || 0), 0);
    return {
      todayCount: todays.length,
      totalRevenue: revenue,
      pendingCount: bookings.filter((b) => b.status === 'Pending').length,
      videoCount: bookings.filter((b) => b.type === 'video').length,
    };
  }, [bookings, todayStr]);

  const filtered = useMemo(() => {
    if (typeFilter === 'all') return bookings;
    return bookings.filter((b) => b.type === typeFilter);
  }, [bookings, typeFilter]);

  const updateStatus = (id, status) => {
    const next = bookings.map((b) => (b.id === id ? { ...b, status } : b));
    setBookings(next);
    saveDemoBookings(next);
  };

  const sendMeetingLink = (booking) => {
    const link = (linkDrafts[booking.id] ?? booking.meetingLink ?? '').trim();
    if (!link) {
      setNotice('Please enter a Meet, Zoom, or WhatsApp link before sending.');
      return;
    }
    const next = bookings.map((b) => (b.id === booking.id ? { ...b, meetingLink: link } : b));
    setBookings(next);
    saveDemoBookings(next);
    const msg = `Hello ${booking.patientName}, your demo video consultation link for ${booking.date} at ${booking.slot} is: ${link}`;
    window.open(
      `https://wa.me/${booking.phone.replace(/\D/g, '')}?text=${encodeURIComponent(msg)}`,
      '_blank',
      'noopener,noreferrer'
    );
    setNotice(`Saved link for ${booking.patientName} and opened WhatsApp draft (demo).`);
  };

  const handleReset = () => {
    const fresh = resetDemoBookings();
    setBookings(fresh);
    setNotice('Reset bookings back to fictional demo seed records.');
  };

  const handleLogout = () => {
    setOwnerLoggedIn(false);
    navigate('/owner/login');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-8">
      {/* Strict Security / Local Data Warning */}
      <div className="rounded-2xl bg-mauve-200/45 border border-mauve-500/40 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-navy-900">
        <div className="flex items-start gap-2.5">
          <AlertTriangle className="w-4 h-4 text-mauve-700 shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            <strong>DEMO DASHBOARD — NOT SECURE.</strong> Do not store real patient data here.
            Records shown below are fictional demo entries stored <strong>only on this device</strong>{' '}
            in your browser’s localStorage.
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1 rounded-full bg-white border border-ivory-300 px-3 py-1.5 font-semibold hover:border-gold-500"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Demo
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1 rounded-full bg-navy-900 text-ivory-50 px-3.5 py-1.5 font-semibold hover:bg-navy-800"
          >
            <LogOut className="w-3.5 h-3.5" />
            Sign out
          </button>
        </div>
      </div>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-gold-700 font-semibold">
            Owner Workspace (Local Demo)
          </p>
          <h1 className="font-serif text-4xl text-navy-900">Appointments & Demo Payments</h1>
        </div>
        <div className="flex gap-2">
          {[
            { id: 'all', label: 'All' },
            { id: 'clinic', label: 'Clinic' },
            { id: 'video', label: 'Video' },
          ].map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setTypeFilter(f.id)}
              className={`px-4 py-2 rounded-full text-xs font-semibold border ${
                typeFilter === f.id
                  ? 'bg-navy-900 text-ivory-50 border-navy-900'
                  : 'bg-white text-navy-700 border-ivory-300 hover:border-gold-500'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="hairline-card rounded-2xl p-5">
          <p className="text-xs text-navy-600 inline-flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-gold-600" />
            Today’s Appointments
          </p>
          <p className="mt-2 font-serif text-4xl text-navy-900 tabular-nums [font-variant-numeric:lining-nums]">
            {stats.todayCount}
          </p>
        </div>
        <div className="hairline-card rounded-2xl p-5">
          <p className="text-xs text-navy-600 inline-flex items-center gap-1.5">
            <IndianRupee className="w-3.5 h-3.5 text-gold-600" />
            Demo Revenue (₹0 Real)
          </p>
          <p className="mt-2 font-serif text-4xl text-navy-900 tabular-nums [font-variant-numeric:lining-nums]">
            ₹{stats.totalRevenue}
          </p>
        </div>
        <div className="hairline-card rounded-2xl p-5">
          <p className="text-xs text-navy-600">Pending Requests</p>
          <p className="mt-2 font-serif text-4xl text-navy-900 tabular-nums [font-variant-numeric:lining-nums]">
            {stats.pendingCount}
          </p>
        </div>
        <div className="hairline-card rounded-2xl p-5">
          <p className="text-xs text-navy-600">Video Requests</p>
          <p className="mt-2 font-serif text-4xl text-navy-900 tabular-nums [font-variant-numeric:lining-nums]">
            {stats.videoCount}
          </p>
        </div>
      </div>

      {notice && (
        <p className="text-xs font-medium text-gold-700 bg-gold-100 border border-gold-500/30 rounded-xl px-4 py-2.5">
          {notice}
        </p>
      )}

      {/* Bookings List */}
      <div className="space-y-4">
        {filtered.map((b) => (
          <div
            key={b.id}
            className="hairline-card rounded-2xl p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5"
          >
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-[11px] text-navy-600">{b.id}</span>
                <TagPill variant={b.type === 'video' ? 'gold' : 'neutral'}>
                  {b.type === 'video' ? (
                    <>
                      <Video className="w-3 h-3" /> Video
                    </>
                  ) : (
                    <>
                      <Building2 className="w-3 h-3" /> Clinic
                    </>
                  )}
                </TagPill>
                <span className="text-xs text-navy-600">
                  {b.date} · {b.slot}
                </span>
              </div>
              <h2 className="font-serif text-2xl text-navy-900">
                {b.patientName}{' '}
                <span className="font-sans text-xs font-normal text-navy-600">
                  (Age {b.age} · {b.patientStatus})
                </span>
              </h2>
              <p className="text-xs text-navy-700">
                {b.dentist} — {b.reason}
              </p>
              <p className="text-xs text-navy-600">
                {b.phone} · {b.email}
                {b.type === 'video' && b.country ? ` · Location: ${b.state}, ${b.country}` : ''}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 lg:min-w-[400px] lg:justify-end">
              {b.type === 'video' && (
                <div className="flex items-center gap-1.5">
                  <input
                    type="url"
                    value={linkDrafts[b.id] ?? b.meetingLink ?? ''}
                    onChange={(e) => setLinkDrafts({ ...linkDrafts, [b.id]: e.target.value })}
                    placeholder="Meet / Zoom link"
                    className="rounded-full border border-ivory-300 bg-ivory-50 px-3.5 py-2 text-xs w-44 focus:border-gold-500 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => sendMeetingLink(b)}
                    title="Save & send link via WhatsApp draft"
                    className="inline-flex items-center gap-1 rounded-full bg-gold-600 text-white px-3 py-2 text-xs font-semibold hover:bg-gold-700"
                  >
                    <Send className="w-3 h-3" />
                    Send
                  </button>
                </div>
              )}

              <select
                value={b.status}
                onChange={(e) => updateStatus(b.id, e.target.value)}
                aria-label={`Status for ${b.patientName}`}
                className="rounded-full border border-ivory-300 bg-white px-4 py-2 text-xs font-semibold text-navy-900 focus:border-gold-500 focus:outline-none"
              >
                {STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          </div>
        ))}
      </div>

      {/* Payment History Table */}
      <section className="space-y-3 pt-4">
        <h2 className="font-serif text-2xl text-navy-900">Demo Payment History</h2>
        <div className="overflow-x-auto rounded-2xl border border-ivory-300 bg-white">
          <table className="w-full text-left text-xs">
            <thead className="bg-ivory-200 text-navy-900">
              <tr>
                <th className="p-3.5 font-semibold">Ref</th>
                <th className="p-3.5 font-semibold">Patient</th>
                <th className="p-3.5 font-semibold">Visit Type</th>
                <th className="p-3.5 font-semibold">Amount (Demo)</th>
                <th className="p-3.5 font-semibold">Payment Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ivory-300">
              {bookings.map((b) => (
                <tr key={b.id}>
                  <td className="p-3.5 font-mono">{b.id}</td>
                  <td className="p-3.5">{b.patientName}</td>
                  <td className="p-3.5 capitalize">{b.type}</td>
                  <td className="p-3.5 font-semibold">₹{b.amount}</td>
                  <td className="p-3.5 text-navy-600">{b.paymentStatus}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
