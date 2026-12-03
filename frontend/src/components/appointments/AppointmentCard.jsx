import {
  Calendar,
  MapPin,
  Clock,
  ChevronRight,
  Building2,
} from 'lucide-react';
import {
  APPOINTMENT_STATUS,
  formatDateOnly,
  formatTimeOnly,
  getRelativeDay,
} from '../../data/mockAppointments';
import styles from './AppointmentCard.module.css';

const AVATAR_COLORS = [
  { bg: '#EAF4FC', fg: '#1769AA' },
  { bg: '#E5F6F3', fg: '#0E6E65' },
  { bg: '#FBF3E2', fg: '#7A4F0E' },
  { bg: '#EDE9FE', fg: '#6D28D9' },
  { bg: '#FCE8EA', fg: '#7A1E27' },
];

function getInitials(name) {
  if (!name) return '?';
  const cleaned = name.replace(/^Dr\.?\s*/i, '').trim();
  const parts = cleaned.split(/\s+/);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
  return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
}

function getAvatarColor(id) {
  let hash = 0;
  for (let i = 0; i < id.length; i++) {
    hash = (hash * 31 + id.charCodeAt(i)) % AVATAR_COLORS.length;
  }
  return AVATAR_COLORS[hash];
}

function AppointmentCard({ appointment, doctor, onOpen }) {
  const status = APPOINTMENT_STATUS[appointment.status] || APPOINTMENT_STATUS.pending;
  const initials = doctor ? getInitials(doctor.name) : '?';
  const avatarColor = doctor ? getAvatarColor(doctor.id) : AVATAR_COLORS[0];
  const relative = getRelativeDay(appointment.date);
  const isPast = new Date(appointment.date) < new Date();

  return (
    <button
      type="button"
      className={`${styles.card} ${isPast ? styles.cardPast : ''}`}
      onClick={onOpen}
      aria-label={`View appointment with ${doctor?.name || 'unknown doctor'}`}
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
          <div className={styles.nameBlock}>
            <h3 className={styles.doctorName}>
              {doctor?.name || 'Unknown Doctor'}
            </h3>
            {doctor && (
              <span className={styles.specialty}>{doctor.specialtyLabel}</span>
            )}
          </div>
          <span
            className={styles.statusBadge}
            style={{ background: status.bg, color: status.fg }}
          >
            {status.label}
          </span>
        </div>

        <div className={styles.metaRow}>
          <span className={styles.metaPrimary}>
            <Calendar size={12} />
            {formatDateOnly(appointment.date)} · {formatTimeOnly(appointment.date)}
          </span>
          <span className={styles.relativeBadge}>
            <Clock size={11} />
            {relative}
          </span>
        </div>

        <div className={styles.metaRow}>
          <span className={styles.meta}>
            <Building2 size={12} />
            {appointment.location}
          </span>
          <span className={styles.meta}>
            <MapPin size={12} />
            {doctor?.cityLabel || 'N/A'}
          </span>
        </div>
      </div>

      {/* Chevron */}
      <ChevronRight size={18} className={styles.chevron} />
    </button>
  );
}

export default AppointmentCard;