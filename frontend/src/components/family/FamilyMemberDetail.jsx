import { useState } from 'react';
import {
  User,
  ShieldCheck,
  Clock,
  XCircle,
  FileText,
  CalendarCheck2,
  Pill,
  Activity,
  Check,
  X,
  AlertTriangle,
  Send,
} from 'lucide-react';
import {
  CONSENT_STATUS,
  ACCESS_LEVELS,
  PERMISSION_DEFINITIONS,
  formatAge,
  formatLastSync,
  getInitials,
} from '../../data/mockFamily';
import styles from './FamilyMemberDetail.module.css';

const CONSENT_ICONS = {
  granted: ShieldCheck,
  pending: Clock,
  revoked: XCircle,
};

const ALL_PERMISSIONS = Object.keys(PERMISSION_DEFINITIONS);

function FamilyMemberDetail({ member, onBack, onRevoke, onRequestConsent }) {
  const [showRevokeDialog, setShowRevokeDialog] = useState(false);
  const [revokedLocally, setRevokedLocally] = useState(false);

  if (!member) {
    return (
      <div className={styles.emptyState}>
        <p>Family member not found.</p>
      </div>
    );
  }

  const isRevoked = revokedLocally || member.consentStatus === 'revoked';
  const isPending = member.consentStatus === 'pending' && !revokedLocally;
  const isGranted = member.consentStatus === 'granted' && !revokedLocally;

  const consent = isRevoked
    ? CONSENT_STATUS.revoked
    : CONSENT_STATUS[member.consentStatus];
  const ConsentIcon = isRevoked
    ? XCircle
    : CONSENT_ICONS[member.consentStatus] || Clock;
  const access = ACCESS_LEVELS[member.accessLevel] || ACCESS_LEVELS['read-only'];
  const initials = getInitials(member.name);
  const age = formatAge(member.dateOfBirth);
  const lastSync = formatLastSync(member.lastSync);

  const handleRevoke = () => {
    setShowRevokeDialog(false);
    setRevokedLocally(true);
    if (onRevoke) onRevoke(member.id);
    console.log('Access revoked for:', member.id);
  };

  const handleRequestConsent = () => {
    if (onRequestConsent) onRequestConsent(member.id);
    console.log('Consent requested for:', member.id);
  };

  return (
    <div className={styles.container}>
      {/* ---------- Header card ---------- */}
      <section className={styles.headerCard}>
        <div className={styles.headerTop}>
          <div
            className={styles.avatar}
            style={{
              background: member.avatarColor.bg,
              color: member.avatarColor.fg,
            }}
          >
            {member.isSelf ? <User size={28} /> : initials}
          </div>
          <div className={styles.headerInfo}>
            <h1 className={styles.name}>
              {member.name}
              {member.isSelf && <span className={styles.selfBadge}>You</span>}
            </h1>
            <p className={styles.relation}>
              {member.relation} · {age}
              {member.gender && member.gender !== 'Not specified'
                ? ` · ${member.gender}`
                : ''}
              {member.bloodGroup ? ` · ${member.bloodGroup}` : ''}
            </p>
            <div className={styles.badgeRow}>
              <span
                className={styles.consentBadge}
                style={{ background: consent.bg, color: consent.fg }}
              >
                <ConsentIcon size={12} />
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
        </div>
        <p className={styles.syncText}>
          <Clock size={12} />
          Last updated {lastSync}
        </p>
      </section>

      {/* ---------- Consent banner ---------- */}
      {isPending && (
        <div className={styles.bannerPending}>
          <Clock size={18} />
          <div className={styles.bannerContent}>
            <p className={styles.bannerTitle}>Consent pending</p>
            <p className={styles.bannerText}>
              {member.relation === 'Daughter' || member.relation === 'Son'
                ? 'Awaiting consent from the guardian.'
                : 'Awaiting consent from this family member.'}{' '}
              Access is currently limited until consent is granted.
            </p>
          </div>
        </div>
      )}

      {isRevoked && (
        <div className={styles.bannerRevoked}>
          <XCircle size={18} />
          <div className={styles.bannerContent}>
            <p className={styles.bannerTitle}>Access revoked</p>
            <p className={styles.bannerText}>
              You can no longer view this family member's health information.
              Request consent again to restore access.
            </p>
          </div>
        </div>
      )}

      {/* ---------- Health snapshot ---------- */}
      {!isRevoked && (
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Health snapshot</h2>
          <div className={styles.snapshotGrid}>
            <div className={styles.snapshotCard}>
              <FileText size={20} className={styles.snapshotIcon} />
              <span className={styles.snapshotValue}>
                {member.healthSnapshot.reports}
              </span>
              <span className={styles.snapshotLabel}>
                {member.healthSnapshot.reports === 1 ? 'Report' : 'Reports'}
              </span>
            </div>
            <div className={styles.snapshotCard}>
              <CalendarCheck2 size={20} className={styles.snapshotIcon} />
              <span className={styles.snapshotValue}>
                {member.healthSnapshot.appointments}
              </span>
              <span className={styles.snapshotLabel}>
                {member.healthSnapshot.appointments === 1
                  ? 'Appointment'
                  : 'Appointments'}
              </span>
            </div>
            <div className={styles.snapshotCard}>
              <Pill size={20} className={styles.snapshotIcon} />
              <span className={styles.snapshotValue}>
                {member.healthSnapshot.medicines}
              </span>
              <span className={styles.snapshotLabel}>
                {member.healthSnapshot.medicines === 1 ? 'Medicine' : 'Medicines'}
              </span>
            </div>
            <div className={styles.snapshotCard}>
              <Activity size={20} className={styles.snapshotIcon} />
              <span className={styles.snapshotValue}>
                {member.healthSnapshot.timelineEvents}
              </span>
              <span className={styles.snapshotLabel}>Timeline events</span>
            </div>
          </div>
        </section>
      )}

      {/* ---------- Permissions ---------- */}
      {!isRevoked && (
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>
            <ShieldCheck size={18} />
            Permissions
          </h2>
          <div className={styles.permissionsList}>
            {ALL_PERMISSIONS.map((permKey) => {
              const perm = PERMISSION_DEFINITIONS[permKey];
              const isGrantedPerm = member.permissions.includes(permKey);
              return (
                <div
                  key={permKey}
                  className={`${styles.permissionItem} ${
                    isGrantedPerm ? '' : styles.permissionDenied
                  }`}
                >
                  <span
                    className={`${styles.permIcon} ${
                      isGrantedPerm
                        ? styles.permIconGranted
                        : styles.permIconDenied
                    }`}
                  >
                    {isGrantedPerm ? <Check size={12} /> : <X size={12} />}
                  </span>
                  <div className={styles.permText}>
                    <p className={styles.permLabel}>{perm.label}</p>
                    <p className={styles.permDesc}>{perm.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
          {isGranted && !member.isSelf && (
            <p className={styles.manageNote}>
              Permissions can be managed by revoking and re-requesting access.
              Fine-grained permission editing arrives in Phase 9.
            </p>
          )}
        </section>
      )}

      {/* ---------- Actions ---------- */}
      <div className={styles.ctaRow}>
        {isPending && (
          <button
            type="button"
            className={styles.primaryCta}
            onClick={handleRequestConsent}
          >
            <Send size={16} />
            Request consent again
          </button>
        )}

        {isGranted && !member.isSelf && (
          <button
            type="button"
            className={styles.dangerCta}
            onClick={() => setShowRevokeDialog(true)}
          >
            <XCircle size={16} />
            Revoke access
          </button>
        )}

        {isRevoked && (
          <button
            type="button"
            className={styles.primaryCta}
            onClick={handleRequestConsent}
          >
            <Send size={16} />
            Request consent
          </button>
        )}

        <button type="button" className={styles.secondaryCta} onClick={onBack}>
          Back to family
        </button>
      </div>

      {/* ---------- Privacy disclaimer ---------- */}
      <div className={styles.disclaimer}>
        <ShieldCheck size={16} />
        <p>
          Family member health data is protected by explicit consent. You can
          revoke access at any time. For emergencies, call{' '}
          <strong>112</strong>.
        </p>
      </div>

      {/* ---------- Revoke confirmation dialog ---------- */}
      {showRevokeDialog && (
        <div
          className={styles.dialogBackdrop}
          onClick={() => setShowRevokeDialog(false)}
        >
          <div
            className={styles.dialog}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="revoke-dialog-title"
          >
            <div className={styles.dialogIcon}>
              <AlertTriangle size={24} />
            </div>
            <h3 id="revoke-dialog-title" className={styles.dialogTitle}>
              Revoke access?
            </h3>
            <p className={styles.dialogText}>
              You will no longer be able to view{' '}
              <strong>{member.name}'s</strong> health information. You can
              request consent again later.
            </p>
            <div className={styles.dialogActions}>
              <button
                type="button"
                className={styles.dialogCancel}
                onClick={() => setShowRevokeDialog(false)}
              >
                Keep access
              </button>
              <button
                type="button"
                className={styles.dialogConfirm}
                onClick={handleRevoke}
              >
                <XCircle size={14} />
                Yes, revoke
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default FamilyMemberDetail;