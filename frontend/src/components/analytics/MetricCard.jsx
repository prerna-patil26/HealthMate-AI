import TrendChart from './TrendChart';
import {
  getLatestValue,
  getMetricStatus,
  getTrendDirection,
} from '../../data/mockAnalytics';
import styles from './MetricCard.module.css';

const STATUS_COLORS = {
  normal: { bg: '#E6F4EC', fg: '#198754', label: 'Normal' },
  high: { bg: '#FBF3E2', fg: '#A56B0E', label: 'High' },
  low: { bg: '#FBF3E2', fg: '#A56B0E', label: 'Low' },
  unknown: { bg: '#EEF2F5', fg: '#5A7184', label: 'Unknown' },
};

function MetricCard({ metric }) {
  const latest = getLatestValue(metric);
  const status = getMetricStatus(metric);
  const trend = getTrendDirection(metric);
  const statusConfig = STATUS_COLORS[status] || STATUS_COLORS.unknown;

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <h3 className={styles.name}>{metric.name}</h3>
        <span
          className={styles.statusBadge}
          style={{ background: statusConfig.bg, color: statusConfig.fg }}
        >
          {statusConfig.label}
        </span>
      </div>

      <div className={styles.valueRow}>
        <div className={styles.valueBlock}>
          <span className={styles.value}>{latest ? latest.value : '—'}</span>
          <span className={styles.unit}>{metric.unit}</span>
        </div>
        {trend !== 'flat' && (
          <span
            className={`${styles.trendBadge} ${
              trend === 'up' ? styles.trendUp : styles.trendDown
            }`}
          >
            {trend === 'up' ? '↑' : '↓'} {trend === 'up' ? 'Rising' : 'Falling'}
          </span>
        )}
      </div>

      <TrendChart metric={metric} />

      <div className={styles.footer}>
        <p className={styles.reference}>Reference: {metric.referenceLabel}</p>
        <p className={styles.context}>{metric.context}</p>
      </div>
    </div>
  );
}

export default MetricCard;