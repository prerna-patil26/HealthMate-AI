import { useState } from 'react';
import { X, UserPlus, AlertCircle, ShieldCheck, Check } from 'lucide-react';
import styles from './AddMemberModal.module.css';

const RELATIONSHIPS = [
  { id: 'spouse', label: 'Spouse' },
  { id: 'father', label: 'Father' },
  { id: 'mother', label: 'Mother' },
  { id: 'son', label: 'Son' },
  { id: 'daughter', label: 'Daughter' },
  { id: 'brother', label: 'Brother' },
  { id: 'sister', label: 'Sister' },
  { id: 'other', label: 'Other' },
];

function AddMemberModal({ onClose, onAdd }) {
  const [form, setForm] = useState({
    name: '',
    relationship: '',
    dateOfBirth: '',
    gender: '',
    bloodGroup: '',
  });
  const [errors, setErrors] = useState({});
  const [consentAgreed, setConsentAgreed] = useState(false);

  const handleChange = (field) => (e) => {
    setForm({ ...form, [field]: e.target.value });
    if (errors[field]) {
      setErrors({ ...errors, [field]: '' });
    }
  };

  const validate = () => {
    const next = {};

    if (!form.name.trim()) {
      next.name = 'Name is required';
    } else if (form.name.trim().length < 2) {
      next.name = 'Name is too short';
    }

    if (!form.relationship) {
      next.relationship = 'Please select a relationship';
    }

    if (!form.dateOfBirth) {
      next.dateOfBirth = 'Date of birth is required';
    } else {
      const dob = new Date(form.dateOfBirth);
      const today = new Date();
      if (dob > today) {
        next.dateOfBirth = 'Date of birth cannot be in the future';
      }
    }

    if (!consentAgreed) {
      next.consent = 'You must agree to the consent terms';
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const newMember = {
      name: form.name.trim(),
      relation:
        RELATIONSHIPS.find((r) => r.id === form.relationship)?.label ||
        'Family',
      dateOfBirth: form.dateOfBirth,
      gender: form.gender || 'Not specified',
      bloodGroup: form.bloodGroup,
      consentStatus: 'pending',
      accessLevel: 'read-only',
    };

    if (onAdd) onAdd(newMember);
    console.log('New family member:', newMember);
    onClose();
  };

  return (
    <div className={styles.backdrop} onClick={onClose}>
      <div
        className={styles.modal}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="add-member-title"
      >
        {/* Header */}
        <div className={styles.header}>
          <div className={styles.headerIcon}>
            <UserPlus size={20} />
          </div>
          <div className={styles.headerText}>
            <h2 id="add-member-title" className={styles.title}>
              Add family member
            </h2>
            <p className={styles.subtitle}>
              Family members must consent before their health data is shared.
            </p>
          </div>
          <button
            type="button"
            className={styles.closeButton}
            onClick={onClose}
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className={styles.form} noValidate>
          {/* Name */}
          <div className={styles.field}>
            <label htmlFor="member-name" className={styles.label}>
              Full name <span className={styles.required}>*</span>
            </label>
            <input
              id="member-name"
              type="text"
              className={`${styles.input} ${
                errors.name ? styles.inputError : ''
              }`}
              value={form.name}
              onChange={handleChange('name')}
              placeholder="e.g., Ramesh Kumar"
              autoFocus
            />
            {errors.name && (
              <span className={styles.errorText}>{errors.name}</span>
            )}
          </div>

          {/* Relationship */}
          <div className={styles.field}>
            <label htmlFor="member-relationship" className={styles.label}>
              Relationship <span className={styles.required}>*</span>
            </label>
            <select
              id="member-relationship"
              className={`${styles.select} ${
                errors.relationship ? styles.inputError : ''
              }`}
              value={form.relationship}
              onChange={handleChange('relationship')}
            >
              <option value="">Select relationship</option>
              {RELATIONSHIPS.map((rel) => (
                <option key={rel.id} value={rel.id}>
                  {rel.label}
                </option>
              ))}
            </select>
            {errors.relationship && (
              <span className={styles.errorText}>{errors.relationship}</span>
            )}
          </div>

          {/* Date of birth */}
          <div className={styles.field}>
            <label htmlFor="member-dob" className={styles.label}>
              Date of birth <span className={styles.required}>*</span>
            </label>
            <input
              id="member-dob"
              type="date"
              className={`${styles.input} ${
                errors.dateOfBirth ? styles.inputError : ''
              }`}
              value={form.dateOfBirth}
              onChange={handleChange('dateOfBirth')}
              max={new Date().toISOString().split('T')[0]}
            />
            {errors.dateOfBirth && (
              <span className={styles.errorText}>{errors.dateOfBirth}</span>
            )}
          </div>

          {/* Gender + Blood group (2-col) */}
          <div className={styles.fieldRow}>
            <div className={styles.field}>
              <label htmlFor="member-gender" className={styles.label}>
                Gender <span className={styles.optional}>(optional)</span>
              </label>
              <select
                id="member-gender"
                className={styles.select}
                value={form.gender}
                onChange={handleChange('gender')}
              >
                <option value="">Select</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
                <option value="Not specified">Prefer not to say</option>
              </select>
            </div>

            <div className={styles.field}>
              <label htmlFor="member-blood" className={styles.label}>
                Blood group <span className={styles.optional}>(optional)</span>
              </label>
              <select
                id="member-blood"
                className={styles.select}
                value={form.bloodGroup}
                onChange={handleChange('bloodGroup')}
              >
                <option value="">Select</option>
                <option value="A+">A+</option>
                <option value="A-">A-</option>
                <option value="B+">B+</option>
                <option value="B-">B-</option>
                <option value="AB+">AB+</option>
                <option value="AB-">AB-</option>
                <option value="O+">O+</option>
                <option value="O-">O-</option>
              </select>
            </div>
          </div>

          {/* Consent notice */}
          <div className={styles.consentBox}>
            <div className={styles.consentHeader}>
              <ShieldCheck size={16} />
              <h3 className={styles.consentTitle}>Consent required</h3>
            </div>
            <p className={styles.consentText}>
              This family member's health information will remain{' '}
              <strong>private and separate</strong> from yours. Access will be
              limited to <strong>read-only</strong> until they explicitly
              consent. You can revoke access at any time.
            </p>
            <label className={styles.consentCheckbox}>
              <input
                type="checkbox"
                checked={consentAgreed}
                onChange={(e) => {
                  setConsentAgreed(e.target.checked);
                  if (errors.consent) {
                    setErrors({ ...errors, consent: '' });
                  }
                }}
              />
              <span>
                I confirm I have permission to create a health profile for this
                person, and I agree to the consent terms.
              </span>
            </label>
            {errors.consent && (
              <span className={styles.errorText}>{errors.consent}</span>
            )}
          </div>

          {/* Actions */}
          <div className={styles.actions}>
            <button
              type="button"
              className={styles.cancelButton}
              onClick={onClose}
            >
              Cancel
            </button>
            <button type="submit" className={styles.submitButton}>
              <Check size={14} />
              Add family member
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddMemberModal;