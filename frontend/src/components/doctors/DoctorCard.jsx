import { Star, MapPin, Building2, ChevronRight, Award } from 'lucide-react';
import styles from './DoctorCard.module.css';

// Avatar color pairs for variety
const AVATAR_COLORS = [
  { bg: '#EAF4FC', fg: '#1769AA' }, // blue
  { bg: '#E5F6F3', fg: '#0E6E65' }, // teal
  { bg: '#FBF3E2', fg: '#7A4F0E' }, // amber
  { bg: '#EDE9FE', fg: '#6D28D9' }, // purple
  { bg: '#FCE8EA', fg: '#7A1E27' }, // red
];

// Specialty-specific accent color for the badge
const SPECIALTY_COLORS = {
  cardiologist: { bg: '#FCE8EA', fg: '#7A1E27' },
  'general-physician': { bg: '#EAF4FC', fg: '#1769AA' },
  dermatologist: { bg: '#E5F6F3', fg: '#0E6E65' },
  pediatrician: { bg: '#FBF3E2', fg: '#7A4F0E' },
  gynecologist: { bg: '#EDE9FE', fg: '#6D28D9' },
  orthopedic: { bg: '#EAF4FC', fg: '#1769AA' },
  neurologist: { bg: '#E5F6F3', fg: '#0E6E65' },
};

function getInitials(name) {
  if (!name) return '?';
  // Strip "Dr." prefix
  const cleaned = name.replace(/^Dr\.?\s*/i, '').trim();
  const parts = cleaned.split(/\s+/);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
  return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
}

function getAvatarColor(id) {
  // Simple hash from id → deterministic color
  let hash = 0;
  for (let i = 0; i < id.length; i++) {
    hash = (hash * 31 + id.charCodeAt(i)) % AVATAR_COLORS.length;
  }
  return AVATAR_COLORS[hash];
}

function DoctorCard({ doctor, onOpen }) {
  const initials = getInitials(doctor.name);
  const avatarColor = getAvatarColor(doctor.id);
  const specialtyColor =
    SPECIALTY_COLORS[doctor.specialty] || SPECIALTY_COLORS['general-physician'];

  return (
    <button
      type="button"
      className={styles.card}
      onClick={onOpen}
      aria-label={`View profile for ${doctor.name}`}
    >
      {/* Avatar */}
      <div
        className={styles.avatar}
        style={{ background: avatarColor.bg, color: avatarColor.fg }}
      >
        {initials}
      </div>

      {/* Content */}
      <div className={styles.content}>
        <div className={styles.headerRow}>
          <h3 className={styles.name}>{doctor.name}</h3>
          <span
            className={styles.specialtyBadge}
            style={{ background: specialtyColor.bg, color: specialtyColor.fg }}
          >
            {doctor.specialtyLabel}
          </span>
        </div>

        <div className={styles.metaRow}>
          <span className={styles.meta}>
            <Building2 size={12} />
            {doctor.hospitalName}
          </span>
          <span className={styles.meta}>
            <MapPin size={12} />
            {doctor.cityLabel}
          </span>
          <span className={styles.meta}>
            <Award size={12} />
            {doctor.experience}+ years
          </span>
        </div>

        <div className={styles.ratingRow}>
          <span className={styles.rating}>
            <Star size={14} className={styles.starIcon} fill="currentColor" />
            <strong>{doctor.rating.toFixed(1)}</strong>
            <span className={styles.reviewCount}>
              ({doctor.reviewCount} reviews)
            </span>
          </span>
        </div>
      </div>

      {/* Chevron */}
      <ChevronRight size={18} className={styles.chevron} />
    </button>
  );
}

export default DoctorCard;