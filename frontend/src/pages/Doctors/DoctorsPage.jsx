import { useState, useMemo } from 'react';
import { Building2, Stethoscope, ArrowLeft } from 'lucide-react';
import DoctorSearch from '../../components/doctors/DoctorSearch';
import DoctorCard from '../../components/doctors/DoctorCard';
import HospitalCard from '../../components/doctors/HospitalCard';
import ProviderDetail from '../../components/doctors/ProviderDetail';
import {
  MOCK_DOCTORS,
  MOCK_HOSPITALS,
  searchDoctors,
  filterByCity,
  filterBySpecialty,
} from '../../data/mockDoctors';
import styles from './DoctorsPage.module.css';

function DoctorsPage() {
  const [activeTab, setActiveTab] = useState('doctors'); // 'doctors' | 'hospitals'
  const [view, setView] = useState('list'); // 'list' | 'detail'
  const [selectedId, setSelectedId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState('all');
  const [selectedSpecialty, setSelectedSpecialty] = useState('all');

  const filteredDoctors = useMemo(() => {
    let result = searchDoctors(searchQuery);
    result = filterByCity(result, selectedCity);
    result = filterBySpecialty(result, selectedSpecialty);
    return result;
  }, [searchQuery, selectedCity, selectedSpecialty]);

  const filteredHospitals = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return MOCK_HOSPITALS.filter((h) => {
      if (selectedCity !== 'all' && h.city !== selectedCity) return false;
      if (q) {
        const matchesName = h.name.toLowerCase().includes(q);
        const matchesType = h.type.toLowerCase().includes(q);
        const matchesDept = h.departments.some((d) =>
          d.toLowerCase().includes(q)
        );
        if (!matchesName && !matchesType && !matchesDept) return false;
      }
      return true;
    });
  }, [searchQuery, selectedCity]);

  const handleOpenDetail = (id) => {
    setSelectedId(id);
    setView('detail');
  };

  const handleBackToList = () => {
    setSelectedId(null);
    setView('list');
  };

  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedCity('all');
    setSelectedSpecialty('all');
  };

  const currentList =
    activeTab === 'doctors' ? filteredDoctors : filteredHospitals;

  const getSelectedProvider = () => {
    if (activeTab === 'doctors') {
      return MOCK_DOCTORS.find((d) => d.id === selectedId) || null;
    }
    return MOCK_HOSPITALS.find((h) => h.id === selectedId) || null;
  };

  return (
    <div className={styles.page}>
      {/* ---------- Header ---------- */}
      <header className={styles.header}>
        {view === 'detail' ? (
          <button
            type="button"
            className={styles.backButton}
            onClick={handleBackToList}
          >
            <ArrowLeft size={16} />
            Back to {activeTab === 'doctors' ? 'doctors' : 'hospitals'}
          </button>
        ) : (
          <div className={styles.headerLeft}>
            <div className={styles.headerIcon}>
              <Stethoscope size={22} />
            </div>
            <div>
              <h1 className={styles.headerTitle}>Doctors & Hospitals</h1>
              <p className={styles.headerSubtitle}>
                Find healthcare providers near you
              </p>
            </div>
          </div>
        )}
      </header>

      {/* ---------- Body ---------- */}
      <div className={styles.body}>
        {view === 'list' ? (
          <>
            {/* Tab switcher */}
            <div className={styles.tabs}>
              <button
                type="button"
                className={`${styles.tab} ${
                  activeTab === 'doctors' ? styles.tabActive : ''
                }`}
                onClick={() => setActiveTab('doctors')}
              >
                <Stethoscope size={16} />
                Doctors
                <span className={styles.tabCount}>
                  {filteredDoctors.length}
                </span>
              </button>
              <button
                type="button"
                className={`${styles.tab} ${
                  activeTab === 'hospitals' ? styles.tabActive : ''
                }`}
                onClick={() => setActiveTab('hospitals')}
              >
                <Building2 size={16} />
                Hospitals
                <span className={styles.tabCount}>
                  {filteredHospitals.length}
                </span>
              </button>
            </div>

            {/* Search + Filters */}
            <DoctorSearch
              searchQuery={searchQuery}
              selectedCity={selectedCity}
              selectedSpecialty={selectedSpecialty}
              showSpecialty={activeTab === 'doctors'}
              resultCount={currentList.length}
              totalCount={
                activeTab === 'doctors'
                  ? MOCK_DOCTORS.length
                  : MOCK_HOSPITALS.length
              }
              onSearchChange={setSearchQuery}
              onCityChange={setSelectedCity}
              onSpecialtyChange={setSelectedSpecialty}
              onClearFilters={handleClearFilters}
            />

            {/* Results */}
            {currentList.length === 0 ? (
              <div className={styles.emptyState}>
                <p>No matches for the current filters.</p>
                <button
                  type="button"
                  className={styles.emptyCta}
                  onClick={handleClearFilters}
                >
                  Clear filters
                </button>
              </div>
            ) : (
              <div className={styles.resultsGrid}>
                {activeTab === 'doctors' &&
                  currentList.map((doctor) => (
                    <DoctorCard
                      key={doctor.id}
                      doctor={doctor}
                      onOpen={() => handleOpenDetail(doctor.id)}
                    />
                  ))}

                {activeTab === 'hospitals' &&
                  currentList.map((hospital) => (
                    <HospitalCard
                      key={hospital.id}
                      hospital={hospital}
                      onOpen={() => handleOpenDetail(hospital.id)}
                    />
                  ))}
              </div>
            )}

            {/* Safety disclaimer */}
            <div className={styles.disclaimer}>
              <p>
                Appointments are confirmed by the provider directly. We do not
                show real-time availability.
              </p>
            </div>
          </>
        ) : (
          <ProviderDetail provider={getSelectedProvider()} />
        )}
      </div>
    </div>
  );
}

export default DoctorsPage;