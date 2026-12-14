import { useState } from 'react';
import { Icon } from '../ui/Icon';
import { ProgressBar } from '../ui/ProgressBar';
import { cx } from '../../lib/cx';

export const DEFAULT_EXERCISES = [
  'Упражнение 1',
  'Упражнение 2',
  'Упражнение 3',
  'Упражнение 4',
  'Упражнение 5',
];

export type WorkoutChecklistProps = {
  items?: string[];
  initiallyDone?: number[];
  className?: string;
};

export function WorkoutChecklist({
  items = DEFAULT_EXERCISES,
  initiallyDone = [0, 1],
  className,
}: WorkoutChecklistProps) {
  const [done, setDone] = useState<number[]>(initiallyDone);

  const toggle = (index: number) => {
    setDone((prev) =>
      prev.includes(index) ? prev.filter((item) => item !== index) : [...prev, index],
    );
  };

  const completed = done.length;
  const total = items.length;
  const percent = total === 0 ? 0 : (completed / total) * 100;
  const finished = completed === total;

  return (
    <div className={cx('workout', className)}>
      <div className="workout__progress">
        <span>
          Выполнено <strong>{completed}</strong> из {total}
        </span>
        <span>{Math.round(percent)}%</span>
      </div>
      <ProgressBar value={percent} label={`Тренировка выполнена на ${Math.round(percent)}%`} />

      <div role="group" aria-label="Упражнения на сегодня" style={{ marginTop: 8 }}>
        {items.map((item, index) => {
          const isDone = done.includes(index);
          return (
            <button
              key={item}
              type="button"
              className={cx('workout__item', isDone && 'is-done')}
              aria-pressed={isDone}
              onClick={() => toggle(index)}
            >
              <span className="workout__check" aria-hidden="true">
                <Icon name="check" size={11} strokeWidth={2.6} />
              </span>
              <span className="workout__label">{item}</span>
            </button>
          );
        })}
      </div>

      {finished && (
        <p role="status" style={{ fontSize: 10.5, color: 'var(--sage-700)', marginTop: 6 }}>
          Тренировка дня закрыта. Так держать!
        </p>
      )}
    </div>
  );
}
