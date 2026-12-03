import { useState, useMemo } from 'react';
import { CalendarCheck2, ArrowLeft } from 'lucide-react';
import AppointmentCard from '../../components/appointments/AppointmentCard';
import AppointmentDetail from '../../components/appointments/AppointmentDetail';
import {
  getUpcomingAppointments,
  getPastAppointments,
  getAppointmentById,
} from '../../data/mockAppointments';
import { getDoctorById } from '../../data/mockDoctors';
import styles from './AppointmentsPage.module.css';

function AppointmentsPage() {
  const [activeTab, setActiveTab] = useState('upcoming');
  const [view, setView] = useState('list');
  const [selectedId, setSelectedId] = useState(null);

  const upcoming = useMemo(() => getUpcomingAppointments(), []);
  const past = useMemo(() => getPastAppointments(), []);

  const currentList = activeTab === 'upcoming' ? upcoming : past;

  const handleOpenDetail = (id) => {
    setSelectedId(id);
    setView('detail');
  };

  const handleBackToList = () => {
    setSelectedId(null);
    setView('list');
  };

  const getSelected = () => {
    const apt = getAppointmentById(selectedId);
    if (!apt) return { appointment: null, doctor: null };
    const doctor = getDoctorById(apt.doctorId);
    return { appointment: apt, doctor };
  };

  const selected = getSelected();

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
            Back to appointments
          </button>
        ) : (
          <div className={styles.headerLeft}>
            <div className={styles.headerIcon}>
              <CalendarCheck2 size={22} />
            </div>
            <div>
              <h1 className={styles.headerTitle}>Appointments</h1>
              <p className={styles.headerSubtitle}>
                Manage your scheduled healthcare visits
              </p>
            </div>
          </div>
        )}
      </header>

      <div className={styles.body}>
        {view === 'list' ? (
          <>
            <div className={styles.tabs}>
              <button
                type="button"
                className={`${styles.tab} ${
                  activeTab === 'upcoming' ? styles.tabActive : ''
                }`}
                onClick={() => setActiveTab('upcoming')}
              >
                Upcoming
                <span className={styles.tabCount}>{upcoming.length}</span>
              </button>
              <button
                type="button"
                className={`${styles.tab} ${
                  activeTab === 'past' ? styles.tabActive : ''
                }`}
                onClick={() => setActiveTab('past')}
              >
                Past
                <span className={styles.tabCount}>{past.length}</span>
              </button>
            </div>

            {currentList.length === 0 ? (
              <div className={styles.emptyState}>
                <p>
                  No {activeTab === 'upcoming' ? 'upcoming' : 'past'}{' '}
                  appointments.
                </p>
              </div>
            ) : (
              <div className={styles.listGrid}>
                {currentList.map((apt) => {
                  const doctor = getDoctorById(apt.doctorId);
                  return (
                    <AppointmentCard
                      key={apt.id}
                      appointment={apt}
                      doctor={doctor}
                      onOpen={() => handleOpenDetail(apt.id)}
                    />
                  );
                })}
              </div>
            )}

            <div className={styles.disclaimer}>
              <p>
                Confirmation is provided by the clinic directly. We do not show
                real-time availability.
              </p>
            </div>
          </>
        ) : (
          <AppointmentDetail
            appointment={selected.appointment}
            doctor={selected.doctor}
            onCancel={(id) => console.log('Cancelled appointment:', id)}
          />
        )}
      </div>
    </div>
  );
}

export default AppointmentsPage;