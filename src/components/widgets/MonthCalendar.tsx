import { cx } from '../../lib/cx';

const WEEKDAYS = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];

type SessionTone = 'sage' | 'peach' | 'sky';

const DEFAULT_SESSIONS: Record<number, SessionTone> = {
  2: 'sage',
  4: 'peach',
  6: 'sage',
  8: 'peach',
  11: 'sage',
  13: 'sky',
  16: 'sage',
  18: 'peach',
  21: 'sage',
  23: 'sky',
  26: 'sage',
  28: 'peach',
  30: 'sage',
};

export type MonthCalendarProps = {
  /** Number of leading empty cells before the 1st day (0 = Monday). */
  startOffset?: number;
  days?: number;
  sessions?: Record<number, SessionTone>;
  className?: string;
};

export function MonthCalendar({
  startOffset = 1,
  days = 31,
  sessions = DEFAULT_SESSIONS,
  className,
}: MonthCalendarProps) {
  const cells = Array.from({ length: startOffset + days }, (_, index) =>
    index < startOffset ? null : index - startOffset + 1,
  );

  return (
    <div className={cx('month', className)}>
      <div className="month__weekdays" aria-hidden="true">
        {WEEKDAYS.map((day) => (
          <span key={day}>{day}</span>
        ))}
      </div>
      <div className="month__grid" aria-hidden="true">
        {cells.map((day, index) => {
          if (day === null) return <span key={`empty-${index}`} />;
          const tone = sessions[day];
          return (
            <span
              key={day}
              className={cx(
                'month__day',
                tone === 'sage' && 'month__day--session month__day--filled',
                tone === 'peach' && 'month__day--session month__day--peach',
                tone === 'sky' && 'month__day--session month__day--sky',
              )}
            >
              {day}
              {tone && <i className="month__dot" />}
            </span>
          );
        })}
      </div>
    </div>
  );
}
