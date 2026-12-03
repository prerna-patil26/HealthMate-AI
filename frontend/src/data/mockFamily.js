/**
 * Mock family health data.
 * Will be replaced with real backend + authorization in Phase 9.
 *
 * Consent statuses per spec 5.14:
 *   - granted:  full access with explicit consent
 *   - pending:  awaiting consent from the family member
 *   - revoked:  consent was previously granted but has been withdrawn
 *
 * Access levels per spec Part 14:
 *   - full:      view + add reports/appointments on their behalf
 *   - read-only: view only (no writes)
 *   - limited:   summary only (no detail views)
 */

// Helper for dates relative to today
const now = new Date();
const daysAgo = (d) => {
  const date = new Date(now);
  date.setDate(date.getDate() - d);
  return date.toISOString();
};
const yearsAgo = (y) => {
  const date = new Date(now);
  date.setFullYear(date.getFullYear() - y);
  return date.toISOString().split('T')[0];
};

export const MOCK_FAMILY = [
  // ---------- Self (primary user) ----------
  {
    id: 'family-self',
    isSelf: true,
    name: 'Guest User',
    relation: 'Self',
    dateOfBirth: yearsAgo(30),
    gender: 'Not specified',
    bloodGroup: 'O+',
    avatarColor: { bg: '#EAF4FC', fg: '#1769AA' },
    consentStatus: 'granted',
    accessLevel: 'full',
    permissions: [
      'view-reports',
      'view-appointments',
      'view-medicines',
      'view-timeline',
      'add-data',
      'edit-data',
    ],
    healthSnapshot: {
      reports: 5,
      appointments: 3,
      medicines: 8,
      timelineEvents: 15,
    },
    lastSync: new Date().toISOString(),
    addedAt: daysAgo(90),
  },

  // ---------- Father ----------
  {
    id: 'family-father',
    isSelf: false,
    name: 'Ramesh Kumar',
    relation: 'Father',
    dateOfBirth: yearsAgo(62),
    gender: 'Male',
    bloodGroup: 'B+',
    avatarColor: { bg: '#E5F6F3', fg: '#0E6E65' },
    consentStatus: 'granted',
    accessLevel: 'full',
    permissions: [
      'view-reports',
      'view-appointments',
      'view-medicines',
      'add-data',
    ],
    healthSnapshot: {
      reports: 2,
      appointments: 1,
      medicines: 3,
      timelineEvents: 4,
    },
    lastSync: daysAgo(2),
    addedAt: daysAgo(45),
    consentGrantedAt: daysAgo(45),
  },

  // ---------- Daughter ----------
  {
    id: 'family-daughter',
    isSelf: false,
    name: 'Ananya Kumar',
    relation: 'Daughter',
    dateOfBirth: yearsAgo(8),
    gender: 'Female',
    bloodGroup: 'O+',
    avatarColor: { bg: '#FBF3E2', fg: '#7A4F0E' },
    consentStatus: 'pending',
    accessLevel: 'read-only',
    permissions: ['view-reports', 'view-appointments'],
    healthSnapshot: {
      reports: 0,
      appointments: 1,
      medicines: 0,
      timelineEvents: 1,
    },
    lastSync: daysAgo(1),
    addedAt: daysAgo(3),
    pendingSince: daysAgo(3),
  },
];

// ---------- Consent status config ----------

export const CONSENT_STATUS = {
  granted: {
    label: 'Consent granted',
    bg: '#E6F4EC',
    fg: '#198754',
    variant: 'success',
    icon: 'check',
  },
  pending: {
    label: 'Consent pending',
    bg: '#FBF3E2',
    fg: '#A56B0E',
    variant: 'warning',
    icon: 'clock',
  },
  revoked: {
    label: 'Consent revoked',
    bg: '#FCE8EA',
    fg: '#7A1E27',
    variant: 'danger',
    icon: 'x',
  },
};

// ---------- Access level config ----------

export const ACCESS_LEVELS = {
  full: {
    label: 'Full access',
    description: 'View + add reports and appointments on their behalf',
    bg: '#EAF4FC',
    fg: '#1769AA',
  },
  'read-only': {
    label: 'Read-only access',
    description: 'View their health information but cannot make changes',
    bg: '#EEF2F5',
    fg: '#5A7184',
  },
  limited: {
    label: 'Limited access',
    description: 'Summary only — no detail views available',
    bg: '#FBF3E2',
    fg: '#7A4F0E',
  },
};

// ---------- Permission definitions ----------

export const PERMISSION_DEFINITIONS = {
  'view-reports': {
    label: 'View medical reports',
    description: 'See uploaded reports and analysis',
  },
  'view-appointments': {
    label: 'View appointments',
    description: 'See scheduled and past appointments',
  },
  'view-medicines': {
    label: 'View medicines',
    description: 'See medicine list and information',
  },
  'view-timeline': {
    label: 'View health timeline',
    description: 'See chronological health events',
  },
  'add-data': {
    label: 'Add health data',
    description: 'Upload reports and schedule appointments on their behalf',
  },
  'edit-data': {
    label: 'Edit health data',
    description: 'Modify existing health records',
  },
};

// ---------- Helpers ----------

/**
 * Get all family members (self included).
 */
export function getFamilyMembers() {
  return MOCK_FAMILY;
}

/**
 * Get a family member by ID.
 */
export function getFamilyMemberById(id) {
  return MOCK_FAMILY.find((m) => m.id === id) || null;
}

/**
 * Format age from date of birth.
 */
export function formatAge(dateOfBirth) {
  if (!dateOfBirth) return '';
  const dob = new Date(dateOfBirth);
  const now = new Date();
  let age = now.getFullYear() - dob.getFullYear();
  const monthDiff = now.getMonth() - dob.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && now.getDate() < dob.getDate())) {
    age--;
  }
  return `${age} years old`;
}

/**
 * Format relative time — "Just now", "2 days ago", "X weeks ago"
 */
export function formatLastSync(iso) {
  if (!iso) return '';
  const then = new Date(iso);
  const now = new Date();
  const diffMs = now - then;
  const diffMin = Math.floor(diffMs / (1000 * 60));
  const diffHr = Math.floor(diffMs / (1000 * 60 * 60));
  const diffDay = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffMin < 1) return 'Just now';
  if (diffMin < 60) return `${diffMin} min ago`;
  if (diffHr < 24) return `${diffHr} ${diffHr === 1 ? 'hour' : 'hours'} ago`;
  if (diffDay === 1) return 'Yesterday';
  if (diffDay < 7) return `${diffDay} days ago`;
  if (diffDay < 30) {
    const weeks = Math.floor(diffDay / 7);
    return `${weeks} ${weeks === 1 ? 'week' : 'weeks'} ago`;
  }
  return then.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

/**
 * Get initials from a name.
 */
export function getInitials(name) {
  if (!name) return '?';
  const parts = name.trim().split(/\s+/);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
  return (
    parts[0].charAt(0) + parts[parts.length - 1].charAt(0)
  ).toUpperCase();
}

/**
 * Get total health snapshot across all family members.
 */
export function getFamilyTotalSnapshot() {
  return MOCK_FAMILY.reduce(
    (acc, member) => ({
      reports: acc.reports + (member.healthSnapshot?.reports || 0),
      appointments:
        acc.appointments + (member.healthSnapshot?.appointments || 0),
      medicines: acc.medicines + (member.healthSnapshot?.medicines || 0),
      members: acc.members + 1,
    }),
    { reports: 0, appointments: 0, medicines: 0, members: 0 }
  );
}