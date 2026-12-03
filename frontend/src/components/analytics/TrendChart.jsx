import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceArea,
} from 'recharts';
import {
  formatChartDate,
  formatTooltipDate,
  getMetricStatus,
} from '../../data/mockAnalytics';
import styles from './TrendChart.module.css';

// Line color by status
const LINE_COLORS = {
  normal: '#1769AA',
  high: '#D99A24',
  low: '#D99A24',
  unknown: '#5A7184',
};

// ---------- Custom tooltip ----------

function CustomTooltip({ active, payload, label, unit, referenceLabel }) {
  if (!active || !payload || payload.length === 0) return null;
  const point = payload[0].payload;
  return (
    <div className={styles.tooltip}>
      <p className={styles.tooltipDate}>{formatTooltipDate(point.date)}</p>
      <p className={styles.tooltipValue}>
        <strong>{point.value}</strong> {unit}
      </p>
      {referenceLabel && (
        <p className={styles.tooltipReference}>Reference: {referenceLabel}</p>
      )}
    </div>
  );
}

// ---------- Main chart ----------

function TrendChart({ metric, height = 180 }) {
  const status = getMetricStatus(metric);
  const lineColor = LINE_COLORS[status] || LINE_COLORS.unknown;

  // Prepare chart data
  const chartData = metric.points.map((p) => ({
    date: p.date,
    value: p.value,
    displayDate: formatChartDate(p.date),
  }));

  // Compute Y-axis domain with some padding
  const values = chartData.map((d) => d.value);
  const { min: refMin, max: refMax } = metric.referenceRange;

  const allValues = [...values, refMin, refMax].filter((v) => v !== null);
  const minValue = Math.min(...allValues);
  const maxValue = Math.max(...allValues);
  const padding = (maxValue - minValue) * 0.15 || maxValue * 0.1;

  const yDomain = [
    Math.max(0, Math.floor(minValue - padding)),
    Math.ceil(maxValue + padding),
  ];

  // Reference band bounds (clamp to y-domain)
  const refBandY1 =
    refMin !== null ? Math.max(refMin, yDomain[0]) : yDomain[0];
  const refBandY2 =
    refMax !== null ? Math.min(refMax, yDomain[1]) : yDomain[1];

  const showReferenceBand =
    (refMin !== null || refMax !== null) && refBandY2 > refBandY1;

  return (
    <div className={styles.chartWrapper} style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={chartData}
          margin={{ top: 8, right: 12, left: -8, bottom: 0 }}
        >
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="var(--color-border)"
            vertical={false}
          />

          {/* Green reference band */}
          {showReferenceBand && (
            <ReferenceArea
              y1={refBandY1}
              y2={refBandY2}
              fill="#198754"
              fillOpacity={0.08}
              stroke="none"
            />
          )}

          <XAxis
            dataKey="displayDate"
            tick={{ fontSize: 10, fill: 'var(--color-text-secondary)' }}
            axisLine={{ stroke: 'var(--color-border)' }}
            tickLine={{ stroke: 'var(--color-border)' }}
            interval="preserveStartEnd"
          />

          <YAxis
            domain={yDomain}
            tick={{ fontSize: 10, fill: 'var(--color-text-secondary)' }}
            axisLine={{ stroke: 'var(--color-border)' }}
            tickLine={{ stroke: 'var(--color-border)' }}
            width={36}
          />

          <Tooltip
            content={
              <CustomTooltip
                unit={metric.unit}
                referenceLabel={metric.referenceLabel}
              />
            }
            cursor={{ stroke: 'var(--color-primary)', strokeDasharray: '3 3' }}
          />

          <Line
            type="monotone"
            dataKey="value"
            stroke={lineColor}
            strokeWidth={2.5}
            dot={{
              fill: lineColor,
              r: 4,
              strokeWidth: 2,
              stroke: 'var(--color-surface)',
            }}
            activeDot={{
              r: 6,
              stroke: 'var(--color-surface)',
              strokeWidth: 2,
            }}
            animationDuration={600}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default TrendChart;