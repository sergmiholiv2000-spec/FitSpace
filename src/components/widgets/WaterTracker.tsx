import { useState } from 'react';
import { Icon } from '../ui/Icon';
import { cx } from '../../lib/cx';

const GLASS_ML = 250;
const GLASSES = 8;

function formatLiters(ml: number): string {
  return `${(ml / 1000).toFixed(1).replace('.', ',')} л`;
}

export type WaterTrackerProps = {
  initiallyFilled?: number;
  className?: string;
};

export function WaterTracker({ initiallyFilled = 4, className }: WaterTrackerProps) {
  const [filled, setFilled] = useState(
    Math.min(Math.max(initiallyFilled, 0), GLASSES),
  );

  const select = (index: number) => {
    // Clicking the last filled glass empties it, otherwise fill up to it.
    setFilled((prev) => (index + 1 === prev ? index : index + 1));
  };

  const ml = filled * GLASS_ML;
  const goal = GLASSES * GLASS_ML;

  return (
    <div className={cx('water', className)}>
      <div className="water__meta">
        <span className="water__value">
          {formatLiters(ml)} <span style={{ color: 'var(--muted-soft)', fontWeight: 500 }}>из {formatLiters(goal)}</span>
        </span>
        <span>{filled} / {GLASSES} стаканов</span>
      </div>

      <div className="water__glasses" role="group" aria-label="Трекер выпитой воды">
        {Array.from({ length: GLASSES }, (_, index) => {
          const isFilled = index < filled;
          return (
            <button
              key={index}
              type="button"
              className={cx('water__glass', isFilled && 'is-filled')}
              aria-label={`Стакан ${index + 1} из ${GLASSES}`}
              aria-pressed={isFilled}
              onClick={() => select(index)}
            >
              <Icon name="droplet" size={12} strokeWidth={1.9} />
            </button>
          );
        })}
      </div>
    </div>
  );
}
