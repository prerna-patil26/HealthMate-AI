import { Calendar, Filter, X } from 'lucide-react';
import { DATE_RANGE_OPTIONS } from '../../data/mockAnalytics';
import styles from './FilterBar.module.css';

function FilterBar({
  dateRange = 'all',
  onDateRangeChange,
  resultCount = 0,
  totalCount = 0,
  onClearFilters,
}) {
  const hasFilter = dateRange !== 'all';
  const isFiltered = resultCount !== totalCount;

  return (
    <div className={styles.container}>
      {/* Left: date range selector */}
      <div className={styles.leftSection}>
        <div className={styles.labelWrapper}>
          <Calendar size={14} className={styles.labelIcon} />
          <span className={styles.label}>Time range</span>
        </div>
        <div className={styles.pillGroup} role="radiogroup" aria-label="Date range">
          {DATE_RANGE_OPTIONS.map((option) => {
            const isActive = dateRange === option.id;
            return (
              <button
                key={option.id}
                type="button"
                className={`${styles.pill} ${isActive ? styles.pillActive : ''}`}
                onClick={() => onDateRangeChange(option.id)}
                role="radio"
                aria-checked={isActive}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Right: count + clear */}
      <div className={styles.rightSection}>
        <span className={styles.countText}>
          {isFiltered ? (
            <>
              Showing <strong>{resultCount}</strong> of {totalCount}{' '}
              {totalCount === 1 ? 'metric' : 'metrics'}
            </>
          ) : (
            <>
              <strong>{totalCount}</strong>{' '}
              {totalCount === 1 ? 'metric' : 'metrics'} tracked
            </>
          )}
        </span>

        {hasFilter && onClearFilters && (
          <button
            type="button"
            className={styles.clearButton}
            onClick={onClearFilters}
          >
            <X size={12} />
            Clear
          </button>
        )}
      </div>
    </div>
  );
}

export default FilterBar;