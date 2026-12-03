import {
  Star,
  MapPin,
  Building2,
  Award,
  Phone,
  Globe,
  GraduationCap,
  Stethoscope,
  BedDouble,
  Calendar,
} from 'lucide-react';
import { getHospitalById } from '../../data/mockDoctors';
import styles from './ProviderDetail.module.css';

// Avatar color pairs (same palette as DoctorCard)
const AVATAR_COLORS = [
  { bg: '#EAF4FC', fg: '#1769AA' },
  { bg: '#E5F6F3', fg: '#0E6E65' },
  { bg: '#FBF3E2', fg: '#7A4F0E' },
  { bg: '#EDE9FE', fg: '#6D28D9' },
  { bg: '#FCE8EA', fg: '#7A1E27' },
];

const TYPE_COLORS = {
  'Multi-specialty hospital': { bg: '#EAF4FC', fg: '#1769AA' },
  'Specialty clinic': { bg: '#E5F6F3', fg: '#0E6E65' },
  'Pediatric hospital': { bg: '#FBF3E2', fg: '#7A4F0E' },
  'General clinic': { bg: '#EDE9FE', fg: '#6D28D9' },
};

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

function ProviderDetail({ provider }) {
  if (!provider) {
    return (
      <div className={styles.emptyState}>
        <p>Provider not found.</p>
      </div>
    );
  }

  const isDoctor = Boolean(provider.specialty);

  return (
    <div className={styles.container}>
      {isDoctor ? (
        <DoctorDetailView doctor={provider} />
      ) : (
        <HospitalDetailView hospital={provider} />
      )}
    </div>
  );
}

// ---------- Doctor detail ----------

function DoctorDetailView({ doctor }) {
  const initials = getInitials(doctor.name);
  const avatarColor = getAvatarColor(doctor.id);
  const hospital = getHospitalById(doctor.hospitalId);

  return (
    <>
      {/* Header */}
      <section className={styles.headerCard}>
        <div className={styles.headerTop}>
          <div
            className={styles.avatar}
            style={{ background: avatarColor.bg, color: avatarColor.fg }}
          >
            {initials}
          </div>
          <div className={styles.headerInfo}>
            <h1 className={styles.name}>{doctor.name}</h1>
            <p className={styles.subtitle}>
              {doctor.specialtyLabel} · {doctor.hospitalName}
            </p>
            <div className={styles.badgeRow}>
              <span className={styles.rating}>
                <Star size={14} fill="currentColor" />
                <strong>{doctor.rating.toFixed(1)}</strong>
                <span className={styles.reviewCount}>
                  ({doctor.reviewCount} reviews)
                </span>
              </span>
              <span className={styles.metaBadge}>
                <Award size={12} />
                {doctor.experience}+ years experience
              </span>
              <span className={styles.metaBadge}>
                <MapPin size={12} />
                {doctor.cityLabel}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>About</h2>
        <p className={styles.paragraph}>{doctor.bio}</p>
      </section>

      {/* Specialties */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>
          <Stethoscope size={18} />
          Specialties
        </h2>
        <ul className={styles.bulletList}>
          {doctor.specialties.map((specialty, idx) => (
            <li key={idx} className={styles.bulletItem}>
              {specialty}
            </li>
          ))}
        </ul>
      </section>

      {/* Education */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>
          <GraduationCap size={18} />
          Education
        </h2>
        <ul className={styles.bulletList}>
          {doctor.education.map((edu, idx) => (
            <li key={idx} className={styles.bulletItem}>
              {edu}
            </li>
          ))}
        </ul>
      </section>

      {/* Contact */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Contact</h2>
        <div className={styles.contactGrid}>
          {hospital && (
            <div className={styles.contactItem}>
              <MapPin size={14} />
              <div>
                <p className={styles.contactLabel}>Address</p>
                <p className={styles.contactValue}>
                  {hospital.name}, {hospital.address}
                </p>
              </div>
            </div>
          )}
          <div className={styles.contactItem}>
            <Phone size={14} />
            <div>
              <p className={styles.contactLabel}>Phone</p>
              <p className={styles.contactValue}>{doctor.phone}</p>
            </div>
          </div>
          <div className={styles.contactItem}>
            <Globe size={14} />
            <div>
              <p className={styles.contactLabel}>Website</p>
              <p className={styles.contactValue}>{doctor.website}</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTAs */}
      <div className={styles.ctaRow}>
        <a
          href={`tel:${doctor.phone.replace(/\s/g, '')}`}
          className={styles.primaryCta}
        >
          <Phone size={16} />
          Contact clinic
        </a>
        <a
          href={doctor.website}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.secondaryCta}
        >
          <Globe size={16} />
          Hospital website
        </a>
      </div>

      {/* Safety disclaimer */}
      <div className={styles.disclaimer}>
        <p>
          Booking requests are confirmed by the clinic. We do not show real-time
          availability. Please call the hospital directly for urgent needs.
        </p>
      </div>
    </>
  );
}

// ---------- Hospital detail ----------

function HospitalDetailView({ hospital }) {
  const colors = TYPE_COLORS[hospital.type] || TYPE_COLORS['Multi-specialty hospital'];

  return (
    <>
      {/* Header */}
      <section className={styles.headerCard}>
        <div className={styles.headerTop}>
          <div
            className={styles.iconSquare}
            style={{ background: colors.bg, color: colors.fg }}
          >
            <Building2 size={32} />
          </div>
          <div className={styles.headerInfo}>
            <h1 className={styles.name}>{hospital.name}</h1>
            <p className={styles.subtitle}>{hospital.type}</p>
            <div className={styles.badgeRow}>
              <span className={styles.metaBadge}>
                <MapPin size={12} />
                {hospital.cityLabel}
              </span>
              <span className={styles.metaBadge}>
                <BedDouble size={12} />
                {hospital.beds} beds
              </span>
              <span className={styles.metaBadge}>
                <Calendar size={12} />
                Est. {hospital.established}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>About</h2>
        <p className={styles.paragraph}>{hospital.description}</p>
      </section>

      {/* Departments */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>
          <Stethoscope size={18} />
          Departments ({hospital.departments.length})
        </h2>
        <div className={styles.deptGrid}>
          {hospital.departments.map((dept, idx) => (
            <span key={idx} className={styles.deptPill}>
              {dept}
            </span>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Contact</h2>
        <div className={styles.contactGrid}>
          <div className={styles.contactItem}>
            <MapPin size={14} />
            <div>
              <p className={styles.contactLabel}>Address</p>
              <p className={styles.contactValue}>{hospital.address}</p>
            </div>
          </div>
          <div className={styles.contactItem}>
            <Phone size={14} />
            <div>
              <p className={styles.contactLabel}>Phone</p>
              <p className={styles.contactValue}>{hospital.phone}</p>
            </div>
          </div>
          <div className={styles.contactItem}>
            <Globe size={14} />
            <div>
              <p className={styles.contactLabel}>Website</p>
              <p className={styles.contactValue}>{hospital.website}</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTAs */}
      <div className={styles.ctaRow}>
        <a
          href={`tel:${hospital.phone.replace(/\s/g, '')}`}
          className={styles.primaryCta}
        >
          <Phone size={16} />
          Contact hospital
        </a>
        <a
          href={hospital.website}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.secondaryCta}
        >
          <Globe size={16} />
          Visit website
        </a>
      </div>

      {/* Safety disclaimer */}
      <div className={styles.disclaimer}>
        <p>
          Appointments are confirmed by the hospital directly. We do not show
          real-time availability. For emergencies, call{' '}
          <strong>112</strong>.
        </p>
      </div>
    </>
  );
}

export default ProviderDetail;