import { useState, useMemo } from 'react';
import { BarChart3, AlertCircle } from 'lucide-react';
import MetricCard from '../../components/analytics/MetricCard';
import {
  MOCK_ANALYTICS,
  DATE_RANGE_OPTIONS,
  filterByDateRange,
} from '../../data/mockAnalytics';
import styles from './AnalyticsPage.module.css';

function AnalyticsPage() {
  const [dateRange, setDateRange] = useState('all');

  const filteredMetrics = useMemo(
    () => filterByDateRange(MOCK_ANALYTICS, dateRange),
    [dateRange]
  );

  return (
    <div className={styles.page}>
      {/* ---------- Header ---------- */}
      <header className={styles.header}>
        <div className={styles.headerLeft}>
          <div className={styles.headerIcon}>
            <BarChart3 size={22} />
          </div>
          <div>
            <h1 className={styles.headerTitle}>Health Analytics</h1>
            <p className={styles.headerSubtitle}>
              Trends from your uploaded health data
            </p>
          </div>
        </div>
      </header>

      {/* ---------- Body ---------- */}
      <div className={styles.body}>
        {/* Filter bar placeholder (File 5) */}
        <div className={styles.filterPlaceholder}>
          <p>Date range filter arrives in File 5</p>
          <div className={styles.filterButtons}>
            {DATE_RANGE_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                className={`${styles.filterButton} ${
                  dateRange === opt.id ? styles.filterButtonActive : ''
                }`}
                onClick={() => setDateRange(opt.id)}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Metrics grid */}
        {filteredMetrics.length === 0 ? (
          <div className={styles.emptyState}>
            <AlertCircle size={28} />
            <h3>No data in this range</h3>
            <p>Try a wider date range or upload more reports.</p>
          </div>
        ) : (
          <div className={styles.metricsGrid}>
            {filteredMetrics.map((metric) => (
              <MetricCard key={metric.id} metric={metric} />
            ))}
          </div>
        )}

        {/* Safety disclaimer */}
        <div className={styles.disclaimer}>
          <AlertCircle size={16} />
          <p>
            These charts reflect your uploaded data only. They are{' '}
            <strong>not a diagnosis</strong>. Discuss any concerning trends with
            your doctor.
          </p>
        </div>
      </div>
    </div>
  );
}

export default AnalyticsPage;