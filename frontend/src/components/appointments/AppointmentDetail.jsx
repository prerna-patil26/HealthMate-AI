import { useState } from 'react';
import {
  Calendar,
  Clock,
  MapPin,
  Phone,
  FileText,
  AlertTriangle,
  XCircle,
  CheckCircle2,
  Building2,
  X,
  Stethoscope,
} from 'lucide-react';
import {
  APPOINTMENT_STATUS,
  formatAppointmentDate,
  getRelativeDay,
  formatDateOnly,
  formatTimeOnly,
} from '../../data/mockAppointments';
import styles from './AppointmentDetail.module.css';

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

function AppointmentDetail({ appointment, doctor, onCancel }) {
  const [showCancelDialog, setShowCancelDialog] = useState(false);
  const [cancelledLocally, setCancelledLocally] = useState(false);

  if (!appointment) {
    return (
      <div className={styles.emptyState}>
        <p>Appointment not found.</p>
      </div>
    );
  }

  const status = APPOINTMENT_STATUS[appointment.status] || APPOINTMENT_STATUS.pending;
  const isUpcoming = ['confirmed', 'scheduled', 'pending'].includes(
    appointment.status
  );
  const isCancelled = cancelledLocally || appointment.status === 'cancelled';

  const initials = doctor ? getInitials(doctor.name) : '?';
  const avatarColor = doctor ? getAvatarColor(doctor.id) : AVATAR_COLORS[0];

  const handleCancelConfirm = () => {
    setShowCancelDialog(false);
    setCancelledLocally(true);
    if (onCancel) onCancel(appointment.id);
    console.log('Appointment cancelled:', appointment.id);
  };

  return (
    <div className={styles.container}>
      {/* ---------- Status banner ---------- */}
      <div
        className={styles.statusBanner}
        style={{
          background: isCancelled ? APPOINTMENT_STATUS.cancelled.bg : status.bg,
          color: isCancelled ? APPOINTMENT_STATUS.cancelled.fg : status.fg,
          borderColor: isCancelled
            ? APPOINTMENT_STATUS.cancelled.fg
            : status.fg,
        }}
      >
        <div className={styles.statusIconCircle}>
          {isCancelled ? (
            <XCircle size={20} />
          ) : (
            <CheckCircle2 size={20} />
          )}
        </div>
        <div className={styles.statusText}>
          <p className={styles.statusLabel}>
            {isCancelled ? 'Cancelled' : status.label}
          </p>
          <p className={styles.statusMessage}>
            {isCancelled
              ? 'This appointment has been cancelled.'
              : isUpcoming
              ? 'Your appointment is confirmed and scheduled.'
              : 'This appointment has been completed.'}
          </p>
        </div>
      </div>

      {/* ---------- Doctor header ---------- */}
      {doctor && (
        <section className={styles.doctorCard}>
          <div
            className={styles.avatar}
            style={{ background: avatarColor.bg, color: avatarColor.fg }}
          >
            {initials}
          </div>
          <div className={styles.doctorInfo}>
            <h1 className={styles.doctorName}>{doctor.name}</h1>
            <p className={styles.doctorSpecialty}>
              {doctor.specialtyLabel} · {doctor.hospitalName}
            </p>
            <p className={styles.doctorCity}>
              <MapPin size={12} />
              {doctor.cityLabel}
            </p>
          </div>
        </section>
      )}

      {/* ---------- Date & time ---------- */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <Calendar size={18} />
          <h2 className={styles.sectionTitle}>Date & time</h2>
        </div>
        <p className={styles.bigText}>
          {formatAppointmentDate(appointment.date)}
        </p>
        <span className={styles.relativeBadge}>
          <Clock size={11} />
          {getRelativeDay(appointment.date)}
        </span>
      </section>

      {/* ---------- Location ---------- */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <Building2 size={18} />
          <h2 className={styles.sectionTitle}>Location</h2>
        </div>
        <p className={styles.locationName}>{appointment.location}</p>
        <p className={styles.locationAddress}>{appointment.address}</p>
      </section>

      {/* ---------- Reason ---------- */}
      {appointment.reason && (
        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <FileText size={18} />
            <h2 className={styles.sectionTitle}>Reason for visit</h2>
          </div>
          <p className={styles.paragraph}>{appointment.reason}</p>
        </section>
      )}

      {/* ---------- Contact ---------- */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <Phone size={18} />
          <h2 className={styles.sectionTitle}>Contact clinic</h2>
        </div>
        <p className={styles.paragraph}>{appointment.contact}</p>
      </section>

      {/* ---------- Cancellation info (if cancelled) ---------- */}
      {isCancelled && appointment.cancelledAt && (
        <section className={styles.cancelledInfo}>
          <AlertTriangle size={16} />
          <p>
            Cancelled on {formatDateOnly(appointment.cancelledAt)} at{' '}
            {formatTimeOnly(appointment.cancelledAt)}.
          </p>
        </section>
      )}

      {/* ---------- Action buttons ---------- */}
      <div className={styles.ctaRow}>
        <a
          href={`tel:${appointment.contact.replace(/\s/g, '')}`}
          className={styles.primaryCta}
        >
          <Phone size={16} />
          Contact clinic
        </a>

        {isUpcoming && !isCancelled && (
          <button
            type="button"
            className={styles.dangerCta}
            onClick={() => setShowCancelDialog(true)}
          >
            <XCircle size={16} />
            Cancel appointment
          </button>
        )}

        {isCancelled && (
          <a
            href="/doctors"
            className={styles.secondaryCta}
          >
            <Stethoscope size={16} />
            Find another doctor
          </a>
        )}
      </div>

      {/* ---------- Safety disclaimer ---------- */}
      <div className={styles.disclaimer}>
        <p>
          Confirmation is provided by the clinic directly. We do not show
          real-time availability. For emergencies, call <strong>112</strong>.
        </p>
      </div>

      {/* ---------- Cancel confirmation dialog ---------- */}
      {showCancelDialog && (
        <div
          className={styles.dialogBackdrop}
          onClick={() => setShowCancelDialog(false)}
        >
          <div
            className={styles.dialog}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cancel-dialog-title"
          >
            <button
              type="button"
              className={styles.dialogClose}
              onClick={() => setShowCancelDialog(false)}
              aria-label="Close"
            >
              <X size={16} />
            </button>

            <div className={styles.dialogIcon}>
              <AlertTriangle size={24} />
            </div>

            <h3 id="cancel-dialog-title" className={styles.dialogTitle}>
              Cancel this appointment?
            </h3>
            <p className={styles.dialogText}>
              Your appointment with{' '}
              <strong>{doctor?.name || 'the doctor'}</strong> on{' '}
              <strong>{formatDateOnly(appointment.date)}</strong> will be
              cancelled. You may need to book a new appointment.
            </p>

            <div className={styles.dialogActions}>
              <button
                type="button"
                className={styles.dialogCancel}
                onClick={() => setShowCancelDialog(false)}
              >
                Keep appointment
              </button>
              <button
                type="button"
                className={styles.dialogConfirm}
                onClick={handleCancelConfirm}
              >
                <XCircle size={14} />
                Yes, cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AppointmentDetail;