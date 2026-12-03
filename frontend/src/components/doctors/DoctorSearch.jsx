import { Search, X, MapPin, Stethoscope } from 'lucide-react';
import { CITIES, SPECIALTIES } from '../../data/mockDoctors';
import styles from './DoctorSearch.module.css';

function DoctorSearch({
  searchQuery = '',
  selectedCity = 'all',
  selectedSpecialty = 'all',
  showSpecialty = true,
  resultCount = 0,
  totalCount = 0,
  onSearchChange,
  onCityChange,
  onSpecialtyChange,
  onClearFilters,
}) {
  const hasFilters =
    searchQuery.trim() !== '' ||
    selectedCity !== 'all' ||
    (showSpecialty && selectedSpecialty !== 'all');

  return (
    <div className={styles.container}>
      {/* ---------- Search bar ---------- */}
      <div className={styles.searchWrapper}>
        <Search size={16} className={styles.searchIcon} />
        <input
          type="search"
          className={styles.searchInput}
          placeholder="Search by name, specialty, or hospital..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          aria-label="Search providers"
        />
        {searchQuery && (
          <button
            type="button"
            className={styles.clearSearch}
            onClick={() => onSearchChange('')}
            aria-label="Clear search"
          >
            <X size={14} />
          </button>
        )}
      </div>

      {/* ---------- Filter row ---------- */}
      <div className={styles.filterRow}>
        {/* City dropdown */}
        <div className={styles.selectWrapper}>
          <MapPin size={14} className={styles.selectIcon} />
          <select
            className={styles.select}
            value={selectedCity}
            onChange={(e) => onCityChange(e.target.value)}
            aria-label="Filter by city"
          >
            {CITIES.map((city) => (
              <option key={city.id} value={city.id}>
                {city.label}
              </option>
            ))}
          </select>
        </div>

        {/* Specialty dropdown (only for doctors) */}
        {showSpecialty && (
          <div className={styles.selectWrapper}>
            <Stethoscope size={14} className={styles.selectIcon} />
            <select
              className={styles.select}
              value={selectedSpecialty}
              onChange={(e) => onSpecialtyChange(e.target.value)}
              aria-label="Filter by specialty"
            >
              {SPECIALTIES.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Clear + count on the right */}
        <div className={styles.rightInfo}>
          {hasFilters && (
            <button
              type="button"
              className={styles.clearButton}
              onClick={onClearFilters}
            >
              <X size={12} />
              Clear
            </button>
          )}
          <span className={styles.countText}>
            {hasFilters ? (
              <>
                Showing <strong>{resultCount}</strong> of {totalCount}
              </>
            ) : (
              <>
                <strong>{totalCount}</strong>{' '}
                {totalCount === 1 ? 'result' : 'results'}
              </>
            )}
          </span>
        </div>
      </div>
    </div>
  );
}

export default DoctorSearch;