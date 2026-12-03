import { useState, useMemo } from 'react';
import { Users, ArrowLeft, Plus, ShieldCheck } from 'lucide-react';
import FamilyMemberCard from '../../components/family/FamilyMemberCard';
import FamilyMemberDetail from '../../components/family/FamilyMemberDetail';
import AddMemberModal from '../../components/family/AddMemberModal';
import {
  getFamilyMembers,
  getFamilyMemberById,
  getFamilyTotalSnapshot,
} from '../../data/mockFamily';
import styles from './FamilyPage.module.css';

function FamilyPage() {
  const [view, setView] = useState('list');
  const [selectedId, setSelectedId] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);

  const members = useMemo(() => getFamilyMembers(), []);
  const totals = useMemo(() => getFamilyTotalSnapshot(), []);

  const handleOpenDetail = (id) => {
    setSelectedId(id);
    setView('detail');
  };

  const handleBackToList = () => {
    setSelectedId(null);
    setView('list');
  };

  const selectedMember = getFamilyMemberById(selectedId);

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        {view === 'detail' ? (
          <button
            type="button"
            className={styles.backButton}
            onClick={handleBackToList}
          >
            <ArrowLeft size={16} />
            Back to family
          </button>
        ) : (
          <div className={styles.headerLeft}>
            <div className={styles.headerIcon}>
              <Users size={22} />
            </div>
            <div>
              <h1 className={styles.headerTitle}>Family Health</h1>
              <p className={styles.headerSubtitle}>
                Manage health profiles for your family
              </p>
            </div>
          </div>
        )}

        {view === 'list' && (
          <button
            type="button"
            className={styles.addButton}
            onClick={() => setShowAddModal(true)}
          >
            <Plus size={16} />
            Add family member
          </button>
        )}
      </header>

      <div className={styles.body}>
        {view === 'list' ? (
          <>
            <section className={styles.statsRow}>
              <div className={styles.statCard}>
                <span className={styles.statValue}>{totals.members}</span>
                <span className={styles.statLabel}>Family members</span>
              </div>
              <div className={styles.statCard}>
                <span className={styles.statValue}>{totals.reports}</span>
                <span className={styles.statLabel}>Total reports</span>
              </div>
              <div className={styles.statCard}>
                <span className={styles.statValue}>
                  {totals.appointments}
                </span>
                <span className={styles.statLabel}>Appointments</span>
              </div>
              <div className={styles.statCard}>
                <span className={styles.statValue}>{totals.medicines}</span>
                <span className={styles.statLabel}>Medicines tracked</span>
              </div>
            </section>

            <div className={styles.membersList}>
              {members.map((member) => (
                <FamilyMemberCard
                  key={member.id}
                  member={member}
                  onOpen={() => handleOpenDetail(member.id)}
                />
              ))}
            </div>

            <div className={styles.consentNote}>
              <ShieldCheck size={16} />
              <p>
                Family member data is protected by explicit consent. You can
                revoke access at any time from the profile details.
              </p>
            </div>
          </>
        ) : (
          <FamilyMemberDetail
            member={selectedMember}
            onBack={handleBackToList}
            onRevoke={(id) => console.log('Revoked access:', id)}
            onRequestConsent={(id) => console.log('Requested consent:', id)}
          />
        )}
      </div>

      {showAddModal && (
        <AddMemberModal
          onClose={() => setShowAddModal(false)}
          onAdd={(newMember) => {
            console.log('New member to add:', newMember);
          }}
        />
      )}
    </div>
  );
}

export default FamilyPage;