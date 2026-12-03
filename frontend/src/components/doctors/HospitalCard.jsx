import { Building2, MapPin, BedDouble, Calendar, ChevronRight } from 'lucide-react';
import styles from './HospitalCard.module.css';

// Hospital type → color mapping
const TYPE_COLORS = {
  'Multi-specialty hospital': { bg: '#EAF4FC', fg: '#1769AA' },
  'Specialty clinic': { bg: '#E5F6F3', fg: '#0E6E65' },
  'Pediatric hospital': { bg: '#FBF3E2', fg: '#7A4F0E' },
  'General clinic': { bg: '#EDE9FE', fg: '#6D28D9' },
};

function HospitalCard({ hospital, onOpen }) {
  const colors = TYPE_COLORS[hospital.type] || TYPE_COLORS['Multi-specialty hospital'];

  return (
    <button
      type="button"
      className={styles.card}
      onClick={onOpen}
      aria-label={`View details for ${hospital.name}`}
    >
      {/* Icon */}
      <div
        className={styles.iconBox}
        style={{ background: colors.bg, color: colors.fg }}
      >
        <Building2 size={24} />
      </div>

      {/* Content */}
      <div className={styles.content}>
        <div className={styles.headerRow}>
          <h3 className={styles.name}>{hospital.name}</h3>
          <span
            className={styles.typeBadge}
            style={{ background: colors.bg, color: colors.fg }}
          >
            {hospital.type}
          </span>
        </div>

        <div className={styles.metaRow}>
          <span className={styles.meta}>
            <MapPin size={12} />
            {hospital.cityLabel}
          </span>
          <span className={styles.meta}>
            <Building2 size={12} />
            {hospital.departments.length} departments
          </span>
          <span className={styles.meta}>
            <BedDouble size={12} />
            {hospital.beds} beds
          </span>
          <span className={styles.meta}>
            <Calendar size={12} />
            Est. {hospital.established}
          </span>
        </div>

        <p className={styles.address}>{hospital.address}</p>
      </div>

      {/* Chevron */}
      <ChevronRight size={18} className={styles.chevron} />
    </button>
  );
}

export default HospitalCard;