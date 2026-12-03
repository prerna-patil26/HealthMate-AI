/**
 * Mock appointments data.
 * Linked to doctors from mockDoctors.js via doctorId.
 * Will be replaced with real backend in Phase 9.
 */

// Helper to build ISO date strings relative to "today"
const now = new Date();
const futureDate = (daysFromNow, hour, minute = 0) => {
  const d = new Date(now);
  d.setDate(d.getDate() + daysFromNow);
  d.setHours(hour, minute, 0, 0);
  return d.toISOString();
};
const pastDate = (daysAgo, hour, minute = 0) => {
  const d = new Date(now);
  d.setDate(d.getDate() - daysAgo);
  d.setHours(hour, minute, 0, 0);
  return d.toISOString();
};

export const MOCK_APPOINTMENTS = [
  // ---------- Upcoming ----------
  {
    id: 'apt-1',
    doctorId: 'dr-priya-sharma',
    date: futureDate(2, 10, 30), // 2 days from now
    status: 'confirmed',
    reason:
      'Routine cardiac check-up and review of recent cholesterol results.',
    location: 'Apollo Hospital',
    address: 'Plot 13, CIDCO, Navi Mumbai, Maharashtra 400614',
    contact: '+91 22 3355 3355',
    createdAt: pastDate(10, 9, 0),
  },
  {
    id: 'apt-2',
    doctorId: 'dr-anjali-mehta',
    date: futureDate(9, 14, 0), // 9 days from now
    status: 'scheduled',
    reason:
      'Follow-up consultation for acne treatment and skin allergy review.',
    location: 'Skin Care Center',
    address: 'A-12, Vasant Vihar, New Delhi 110057',
    contact: '+91 11 4321 6789',
    createdAt: pastDate(3, 11, 30),
  },
  {
    id: 'apt-3',
    doctorId: 'dr-kavita-singh',
    date: futureDate(17, 11, 15), // 17 days from now
    status: 'pending',
    reason:
      'Initial consultation for recurring headaches and migraine assessment.',
    location: 'Max Hospital',
    address: '1, Press Enclave Road, Saket, New Delhi 110017',
    contact: '+91 11 2651 5050',
    createdAt: pastDate(1, 16, 0),
  },

  // ---------- Past ----------
  {
    id: 'apt-4',
    doctorId: 'dr-rajesh-patel',
    date: pastDate(15, 9, 0), // 15 days ago
    status: 'completed',
    reason: 'Annual general health check-up and blood pressure monitoring.',
    location: 'Kokilaben Clinic',
    address: '14, Linking Road, Bandra West, Mumbai 400050',
    contact: '+91 22 6122 4455',
    createdAt: pastDate(30, 10, 0),
  },
  {
    id: 'apt-5',
    doctorId: 'dr-vikram-rao',
    date: pastDate(34, 15, 30), // 34 days ago
    status: 'completed',
    reason: 'Childhood vaccination and growth milestone check.',
    location: 'Rainbow Children\u2019s Hospital',
    address: 'Marathahalli, Outer Ring Road, Bangalore 560037',
    contact: '+91 80 4111 8888',
    createdAt: pastDate(45, 14, 0),
  },
  {
    id: 'apt-6',
    doctorId: 'dr-arun-kapoor',
    date: pastDate(54, 12, 0), // 54 days ago
    status: 'cancelled',
    reason:
      'Knee pain evaluation — cancelled by patient due to schedule conflict.',
    location: 'Max Hospital',
    address: '1, Press Enclave Road, Saket, New Delhi 110017',
    contact: '+91 11 2651 5050',
    createdAt: pastDate(60, 9, 0),
    cancelledAt: pastDate(52, 18, 0),
  },
];

// ---------- Status configuration ----------

export const APPOINTMENT_STATUS = {
  confirmed: {
    label: 'Confirmed',
    bg: '#E6F4EC',
    fg: '#198754',
    variant: 'success',
  },
  scheduled: {
    label: 'Scheduled',
    bg: '#EAF4FC',
    fg: '#1769AA',
    variant: 'info',
  },
  pending: {
    label: 'Pending',
    bg: '#FBF3E2',
    fg: '#A56B0E',
    variant: 'warning',
  },
  completed: {
    label: 'Completed',
    bg: '#EEF2F5',
    fg: '#5A7184',
    variant: 'neutral',
  },
  cancelled: {
    label: 'Cancelled',
    bg: '#FCE8EA',
    fg: '#7A1E27',
    variant: 'danger',
  },
};

// ---------- Helpers ----------

/**
 * Returns appointments in the future (date >= now), sorted by date ascending.
 * Only includes statuses: confirmed, scheduled, pending.
 */
export function getUpcomingAppointments() {
  const now = new Date();
  return MOCK_APPOINTMENTS.filter(
    (apt) =>
      new Date(apt.date) >= now &&
      ['confirmed', 'scheduled', 'pending'].includes(apt.status)
  ).sort((a, b) => new Date(a.date) - new Date(b.date));
}

/**
 * Returns appointments in the past, sorted by date descending (most recent first).
 */
export function getPastAppointments() {
  const now = new Date();
  return MOCK_APPOINTMENTS.filter(
    (apt) =>
      new Date(apt.date) < now ||
      ['completed', 'cancelled'].includes(apt.status)
  ).sort((a, b) => new Date(b.date) - new Date(a.date));
}

/**
 * Get an appointment by ID.
 */
export function getAppointmentById(id) {
  return MOCK_APPOINTMENTS.find((a) => a.id === id) || null;
}

/**
 * Format a full date + time — "December 5, 2026 at 10:30 AM"
 */
export function formatAppointmentDate(iso) {
  const d = new Date(iso);
  const datePart = d.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
  const timePart = d.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
  return `${datePart} at ${timePart}`;
}

/**
 * Format just the date part — "December 5, 2026"
 */
export function formatDateOnly(iso) {
  const d = new Date(iso);
  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

/**
 * Format just the time part — "10:30 AM"
 */
export function formatTimeOnly(iso) {
  const d = new Date(iso);
  return d.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
}

/**
 * Get relative day label — "In 2 days", "Tomorrow", "Today", "15 days ago"
 */
export function getRelativeDay(iso) {
  const d = new Date(iso);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(d);
  target.setHours(0, 0, 0, 0);

  const diffDays = Math.round((target - today) / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return 'Today';
  if (diffDays === 1) return 'Tomorrow';
  if (diffDays === -1) return 'Yesterday';
  if (diffDays > 1) return `In ${diffDays} days`;
  return `${Math.abs(diffDays)} days ago`;
}