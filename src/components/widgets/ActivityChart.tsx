import { useId } from 'react';
import { smoothPath, toPoints } from '../../lib/chart';
import { cx } from '../../lib/cx';

const DEFAULT_DATA = [38, 62, 48, 72, 55, 84, 66];
const DEFAULT_LABELS = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];

const TONE_COLOR = {
  sage: '#86a383',
  peach: '#e2ad84',
  sky: '#9dbfc2',
} as const;

export type ChartTone = keyof typeof TONE_COLOR;

export type ActivityChartProps = {
  data?: number[];
  labels?: string[];
  height?: number;
  tone?: ChartTone;
  showLabels?: boolean;
  className?: string;
};

export function ActivityChart({
  data = DEFAULT_DATA,
  labels = DEFAULT_LABELS,
  height = 84,
  tone = 'sage',
  showLabels = true,
  className,
}: ActivityChartProps) {
  const rawId = useId();
  const gradientId = `activity-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const width = 220;
  const color = TONE_COLOR[tone];

  if (data.length === 0) return null;

  const points = toPoints(data, {
    width,
    height,
    min: 0,
    max: Math.max(...data, 1) * 1.15,
    padX: 7,
    padY: 9,
  });

  const line = smoothPath(points);
  const first = points[0];
  const last = points[points.length - 1];
  const area = `${line} L ${last.x} ${height} L ${first.x} ${height} Z`;
  const peakIndex = data.indexOf(Math.max(...data));

  return (
    <div className={cx('chart', tone !== 'sage' && `chart--${tone}`, className)}>
      <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="График активности за неделю">
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.34" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>

        {[0.3, 0.6, 0.9].map((ratio) => (
          <line
            key={ratio}
            className="chart__grid"
            x1={7}
            x2={width - 7}
            y1={height * ratio}
            y2={height * ratio}
          />
        ))}

        <path d={area} fill={`url(#${gradientId})`} />
        <path
          d={line}
          fill="none"
          stroke={color}
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {points.map((point, index) => (
          <circle
            key={index}
            cx={point.x}
            cy={point.y}
            r={index === peakIndex ? 3 : 1.6}
            fill={index === peakIndex ? color : '#fffdf8'}
            stroke={color}
            strokeWidth={index === peakIndex ? 2 : 1.4}
            opacity={index === peakIndex ? 1 : 0}
          />
        ))}
      </svg>

      {showLabels && (
        <div className="chart__labels">
          {labels.map((label) => (
            <span key={label}>{label}</span>
          ))}
        </div>
      )}
    </div>
  );
}
