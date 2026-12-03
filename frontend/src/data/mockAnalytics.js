/**
 * Mock historical health data for the Analytics module.
 * Will be replaced with real backend aggregation in Phase 9.
 *
 * Each metric contains:
 * {
 *   id: string,
 *   name: string,
 *   unit: string,
 *   referenceRange: { min: number | null, max: number | null },
 *   referenceLabel: string,
 *   points: [{ date: ISO string, value: number }],
 *   context: string (plain-language note about what this metric measures),
 * }
 */

// Generate dates at 6-week intervals for 6 months of history
const now = new Date();
const dateMonthsAgo = (months) => {
  const d = new Date(now);
  d.setMonth(d.getMonth() - months);
  return d.toISOString().split('T')[0];
};

export const MOCK_ANALYTICS = [
  {
    id: 'total-cholesterol',
    name: 'Total Cholesterol',
    unit: 'mg/dL',
    referenceRange: { min: null, max: 200 },
    referenceLabel: '< 200 mg/dL',
    context:
      'Total cholesterol is the sum of all cholesterol in your blood. Values above 200 mg/dL are considered elevated.',
    points: [
      { date: dateMonthsAgo(6), value: 205 },
      { date: dateMonthsAgo(4), value: 212 },
      { date: dateMonthsAgo(2), value: 218 },
      { date: dateMonthsAgo(0), value: 220 },
    ],
  },

  {
    id: 'ldl-cholesterol',
    name: 'LDL Cholesterol',
    unit: 'mg/dL',
    referenceRange: { min: null, max: 100 },
    referenceLabel: '< 100 mg/dL',
    context:
      'LDL is often called "bad" cholesterol. Values below 100 mg/dL are ideal for most adults.',
    points: [
      { date: dateMonthsAgo(6), value: 125 },
      { date: dateMonthsAgo(4), value: 132 },
      { date: dateMonthsAgo(2), value: 136 },
      { date: dateMonthsAgo(0), value: 140 },
    ],
  },

  {
    id: 'hdl-cholesterol',
    name: 'HDL Cholesterol',
    unit: 'mg/dL',
    referenceRange: { min: 40, max: null },
    referenceLabel: '> 40 mg/dL',
    context:
      'HDL is often called "good" cholesterol. Higher levels are generally protective.',
    points: [
      { date: dateMonthsAgo(6), value: 58 },
      { date: dateMonthsAgo(4), value: 57 },
      { date: dateMonthsAgo(2), value: 56 },
      { date: dateMonthsAgo(0), value: 55 },
    ],
  },

  {
    id: 'fasting-glucose',
    name: 'Fasting Glucose',
    unit: 'mg/dL',
    referenceRange: { min: null, max: 100 },
    referenceLabel: '< 100 mg/dL',
    context:
      'Fasting blood sugar after not eating for 8+ hours. Values of 100–125 mg/dL may indicate prediabetes.',
    points: [
      { date: dateMonthsAgo(6), value: 105 },
      { date: dateMonthsAgo(4), value: 110 },
      { date: dateMonthsAgo(2), value: 114 },
      { date: dateMonthsAgo(0), value: 118 },
    ],
  },

  {
    id: 'hba1c',
    name: 'HbA1c',
    unit: '%',
    referenceRange: { min: null, max: 5.7 },
    referenceLabel: '< 5.7%',
    context:
      'HbA1c reflects average blood sugar over 2–3 months. Values of 5.7–6.4% are considered prediabetes.',
    points: [
      { date: dateMonthsAgo(6), value: 5.4 },
      { date: dateMonthsAgo(4), value: 5.5 },
      { date: dateMonthsAgo(2), value: 5.7 },
      { date: dateMonthsAgo(0), value: 5.8 },
    ],
  },

  {
    id: 'hemoglobin',
    name: 'Hemoglobin',
    unit: 'g/dL',
    referenceRange: { min: 13.5, max: 17.5 },
    referenceLabel: '13.5 – 17.5 g/dL',
    context:
      'Hemoglobin carries oxygen in red blood cells. Levels vary by age and sex.',
    points: [
      { date: dateMonthsAgo(6), value: 14.0 },
      { date: dateMonthsAgo(4), value: 14.1 },
      { date: dateMonthsAgo(2), value: 14.2 },
      { date: dateMonthsAgo(0), value: 14.2 },
    ],
  },
];

// ---------- Filter options ----------

export const DATE_RANGE_OPTIONS = [
  { id: 'all', label: 'All time', months: 999 },
  { id: '6m', label: 'Last 6 months', months: 6 },
  { id: '3m', label: 'Last 3 months', months: 3 },
  { id: '1m', label: 'Last month', months: 1 },
];

// ---------- Helpers ----------

/**
 * Filter metrics' data points by date range.
 * Returns metrics with filtered points (only those that still have ≥1 point).
 */
export function filterByDateRange(metrics, rangeId) {
  if (!rangeId || rangeId === 'all') return metrics;

  const range = DATE_RANGE_OPTIONS.find((r) => r.id === rangeId);
  if (!range) return metrics;

  const cutoff = new Date();
  cutoff.setMonth(cutoff.getMonth() - range.months);

  return metrics
    .map((metric) => {
      const filteredPoints = metric.points.filter(
        (p) => new Date(p.date) >= cutoff
      );
      return { ...metric, points: filteredPoints };
    })
    .filter((metric) => metric.points.length > 0);
}

/**
 * Get latest value for a metric.
 */
export function getLatestValue(metric) {
  if (!metric.points || metric.points.length === 0) return null;
  return metric.points[metric.points.length - 1];
}

/**
 * Determine status for latest value relative to reference range.
 * Returns 'normal' | 'high' | 'low' | 'unknown'
 */
export function getMetricStatus(metric) {
  const latest = getLatestValue(metric);
  if (!latest) return 'unknown';

  const { min, max } = metric.referenceRange;
  if (max !== null && latest.value > max) return 'high';
  if (min !== null && latest.value < min) return 'low';
  return 'normal';
}

/**
 * Calculate trend direction by comparing first and last point.
 * Returns 'up' | 'down' | 'flat'
 */
export function getTrendDirection(metric) {
  if (!metric.points || metric.points.length < 2) return 'flat';
  const first = metric.points[0].value;
  const last = metric.points[metric.points.length - 1].value;
  const diff = last - first;
  if (Math.abs(diff) < 0.5) return 'flat';
  return diff > 0 ? 'up' : 'down';
}

/**
 * Format a date for chart X-axis labels.
 */
export function formatChartDate(isoString) {
  const d = new Date(isoString);
  return d.toLocaleDateString('en-US', { month: 'short', year: '2-digit' });
}

/**
 * Format a date for tooltip display.
 */
export function formatTooltipDate(isoString) {
  const d = new Date(isoString);
  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}