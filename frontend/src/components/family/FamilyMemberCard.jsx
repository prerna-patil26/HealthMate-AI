import {
  FileText,
  CalendarCheck2,
  Pill,
  ChevronRight,
  ShieldCheck,
  Clock,
  User,
  XCircle,
} from 'lucide-react';
import {
  CONSENT_STATUS,
  ACCESS_LEVELS,
  formatAge,
  formatLastSync,
  getInitials,
} from '../../data/mockFamily';
import styles from './FamilyMemberCard.module.css';

const CONSENT_ICONS = {
  granted: ShieldCheck,
  pending: Clock,
  revoked: XCircle,
};

function FamilyMemberCard({ member, onOpen }) {
  const consent = CONSENT_STATUS[member.consentStatus] || CONSENT_STATUS.pending;
  const access = ACCESS_LEVELS[member.accessLevel] || ACCESS_LEVELS['read-only'];
  const ConsentIcon = CONSENT_ICONS[member.consentStatus] || Clock;
  const initials = getInitials(member.name);
  const age = formatAge(member.dateOfBirth);
  const lastSync = formatLastSync(member.lastSync);

  return (
    <button
      type="button"
      className={`${styles.card} ${
        member.isSelf ? styles.cardSelf : ''
      } ${member.consentStatus === 'revoked' ? styles.cardRevoked : ''}`}
      onClick={onOpen}
      aria-label={`View profile for ${member.name}`}
    >
      {/* Avatar */}
      <div
        className={styles.avatar}
        style={{
          background: member.avatarColor.bg,
          color: member.avatarColor.fg,
        }}
      >
        {member.isSelf ? <User size={22} /> : initials}
      </div>

      {/* Content */}
      <div className={styles.content}>
        {/* Header row: name + status badges */}
        <div className={styles.headerRow}>
          <div className={styles.nameBlock}>
            <h3 className={styles.name}>
              {member.name}
              {member.isSelf && <span className={styles.selfBadge}>You</span>}
            </h3>
            <p className={styles.relation}>
              {member.relation} · {age}
            </p>
          </div>

          <div className={styles.badgesColumn}>
            <span
              className={styles.consentBadge}
              style={{ background: consent.bg, color: consent.fg }}
            >
              <ConsentIcon size={11} />
              {consent.label}
            </span>
            <span
              className={styles.accessBadge}
              style={{ background: access.bg, color: access.fg }}
            >
              {access.label}
            </span>
          </div>
        </div>

        {/* Health snapshot row */}
        <div className={styles.snapshotRow}>
          <span className={styles.snapshotItem}>
            <FileText size={12} />
            {member.healthSnapshot.reports}{' '}
            {member.healthSnapshot.reports === 1 ? 'report' : 'reports'}
          </span>
          <span className={styles.snapshotDot}>·</span>
          <span className={styles.snapshotItem}>
            <CalendarCheck2 size={12} />
            {member.healthSnapshot.appointments}{' '}
            {member.healthSnapshot.appointments === 1
              ? 'appointment'
              : 'appointments'}
          </span>
          <span className={styles.snapshotDot}>·</span>
          <span className={styles.snapshotItem}>
            <Pill size={12} />
            {member.healthSnapshot.medicines}{' '}
            {member.healthSnapshot.medicines === 1 ? 'medicine' : 'medicines'}
          </span>
        </div>

        {/* Sync row */}
        <div className={styles.syncRow}>
          <span className={styles.syncText}>
            <Clock size={11} />
            Updated {lastSync}
          </span>
        </div>
      </div>

      {/* Chevron */}
      <ChevronRight size={18} className={styles.chevron} />
    </button>
  );
}

export default FamilyMemberCard;