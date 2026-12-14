import { smoothPath } from '../../lib/chart';

export type WeightPoint = number;

export type WeightChartProps = {
  weight?: WeightPoint[];
  volume?: WeightPoint[];
  domain?: [number, number];
  className?: string;
};

const DEFAULT_WEIGHT = [78.4, 77.9, 78.2, 77.2, 76.5, 76.9, 76.1];
const DEFAULT_VOLUME = [96, 95.2, 94.4, 93.8, 92.6, 92.1, 90.8];

/**
 * Two-series progress chart used in the client diary (вес и объёмы).
 */
export function WeightChart({
  weight = DEFAULT_WEIGHT,
  volume = DEFAULT_VOLUME,
  domain = [60, 120],
  className,
}: WeightChartProps) {
  const width = 220;
  const height = 104;
  const padL = 10;
  const padR = 26;
  const padT = 8;
  const padB = 18;
  const [min, max] = domain;
  const innerW = width - padL - padR;
  const innerH = height - padT - padB;
  const steps = Math.max(weight.length - 1, 1);

  const xAt = (index: number) => padL + (index / steps) * innerW;
  const yAt = (value: number) =>
    padT + innerH - ((value - min) / (max - min)) * innerH;

  const toSeries = (values: number[]) =>
    values.map((value, index) => ({ x: xAt(index), y: yAt(value) }));

  const weightPoints = toSeries(weight);
  const volumePoints = toSeries(volume);
  const ticks = [120, 100, 80, 60];

  return (
    <div className={className}>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="weight-chart"
        role="img"
        aria-label="График веса и объёмов за месяц"
      >
        {ticks.map((tick) => {
          const y = yAt(tick);
          return (
            <g key={tick}>
              <line
                x1={padL}
                x2={width - padR}
                y1={y}
                y2={y}
                className="chart__grid"
              />
              <text x={width - 2} y={y + 2.2} className="chart__y">
                {tick}
              </text>
            </g>
          );
        })}

        <path
          d={smoothPath(volumePoints)}
          fill="none"
          stroke="#e2ad84"
          strokeWidth={1.6}
          strokeDasharray="3 3"
          strokeLinecap="round"
        />
        <path
          d={smoothPath(weightPoints)}
          fill="none"
          stroke="#86a383"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {weightPoints.map((point, index) => (
          <circle
            key={index}
            cx={point.x}
            cy={point.y}
            r={index === weightPoints.length - 1 ? 2.6 : 1.4}
            fill="#fffdf8"
            stroke="#86a383"
            strokeWidth={1.5}
          />
        ))}
      </svg>

      <div className="weight-chart__legend">
        <span>
          <i className="dot dot--sage" />
          Вес
        </span>
        <span>
          <i className="dot dot--peach" />
          Объёмы
        </span>
      </div>
    </div>
  );
}
