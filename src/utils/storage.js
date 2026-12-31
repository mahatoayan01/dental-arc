import { DEMO_BOOKINGS_SEED } from '../data/clinicData';

const BOOKINGS_KEY = 'tda_demo_bookings_v1';
const OWNER_SESSION_KEY = 'tda_demo_owner_session';

export function getDemoBookings() {
  try {
    const raw = localStorage.getItem(BOOKINGS_KEY);
    if (!raw) {
      localStorage.setItem(BOOKINGS_KEY, JSON.stringify(DEMO_BOOKINGS_SEED));
      return DEMO_BOOKINGS_SEED;
    }
    return JSON.parse(raw);
  } catch {
    return DEMO_BOOKINGS_SEED;
  }
}

export function saveDemoBookings(list) {
  try {
    localStorage.setItem(BOOKINGS_KEY, JSON.stringify(list));
  } catch {
    // Ignore storage quota errors in restricted browsers
  }
}

export function addDemoBooking(booking) {
  const existing = getDemoBookings();
  const next = [booking, ...existing];
  saveDemoBookings(next);
  return next;
}

export function resetDemoBookings() {
  saveDemoBookings(DEMO_BOOKINGS_SEED);
  return DEMO_BOOKINGS_SEED;
}

export function isOwnerLoggedIn() {
  try {
    return sessionStorage.getItem(OWNER_SESSION_KEY) === 'true';
  } catch {
    return false;
  }
}

export function setOwnerLoggedIn(val) {
  try {
    if (val) {
      sessionStorage.setItem(OWNER_SESSION_KEY, 'true');
    } else {
      sessionStorage.removeItem(OWNER_SESSION_KEY);
    }
  } catch {
    // Ignore
  }
}
