import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, AlertTriangle } from 'lucide-react';
import { DEMO_AUTH } from '../data/clinicData';
import { setOwnerLoggedIn } from '../utils/storage';

export default function OwnerLogin() {
  const navigate = useNavigate();
  const [username, setUsername] = useState(DEMO_AUTH.username);
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username.trim() === DEMO_AUTH.username && pin.trim() === DEMO_AUTH.pin) {
      setOwnerLoggedIn(true);
      navigate('/owner/dashboard');
    } else {
      setError(`Demo login only. Use username "${DEMO_AUTH.username}" and PIN "${DEMO_AUTH.pin}".`);
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 sm:px-6 py-20 space-y-6">
      <div className="rounded-2xl bg-mauve-200/45 border border-mauve-500/40 p-4 flex items-start gap-3 text-xs text-navy-900">
        <AlertTriangle className="w-4 h-4 text-mauve-700 shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <strong>DEMO LOGIN ONLY — NOT SECURE.</strong> Do not enter or store real patient data
          here. All data stays strictly in this browser.
        </p>
      </div>

      <div className="bg-white border border-ivory-300 rounded-3xl p-8 shadow-soft space-y-6">
        <div className="space-y-2 text-center">
          <div className="w-11 h-11 rounded-full bg-ivory-200 mx-auto flex items-center justify-center">
            <Lock className="w-5 h-5 text-gold-600" />
          </div>
          <h1 className="font-serif text-3xl text-navy-900">Owner Login (Demo)</h1>
          <p className="text-xs text-navy-600">
            Demo credentials: <code className="bg-ivory-200 px-1.5 py-0.5 rounded">{DEMO_AUTH.username}</code> / PIN{' '}
            <code className="bg-ivory-200 px-1.5 py-0.5 rounded">{DEMO_AUTH.pin}</code>
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-navy-900 mb-1.5">Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full rounded-xl border border-ivory-300 bg-ivory-50 px-4 py-2.5 text-sm focus:border-gold-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-navy-900 mb-1.5">Demo PIN</label>
            <input
              type="password"
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              placeholder="Enter 1234"
              className="w-full rounded-xl border border-ivory-300 bg-ivory-50 px-4 py-2.5 text-sm focus:border-gold-500 focus:outline-none"
            />
          </div>
          {error && <p className="text-xs text-mauve-700 font-medium">{error}</p>}
          <button
            type="submit"
            className="w-full rounded-full bg-navy-900 text-ivory-50 py-3 text-sm font-semibold hover:bg-navy-800 transition-colors"
          >
            Open Demo Dashboard
          </button>
        </form>
      </div>
    </div>
  );
}
