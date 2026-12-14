import { cx } from '../../lib/cx';

export type ScheduleTone = 'sage' | 'peach' | 'sky' | 'sand' | 'rose';

export type ScheduleEvent = {
  id: string;
  /** 0 = Пн … 6 = Вс */
  day: number;
  /** "10:00" */
  start: string;
  /** hours */
  duration: number;
  title: string;
  tone?: ScheduleTone;
  client?: string;
};

export const WEEK_DAYS = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];
export const WEEK_DATES = ['7', '8', '9', '10', '11', '12', '13'];

export const TRAINER_EVENTS: ScheduleEvent[] = [
  { id: 'e1', day: 0, start: '13:00', duration: 3, title: 'Силовая', tone: 'sage', client: 'Анна В.' },
  { id: 'e2', day: 1, start: '09:00', duration: 1, title: 'Йога', tone: 'peach', client: 'Гульнара В.' },
  { id: 'e3', day: 1, start: '11:00', duration: 2, title: 'Кардио', tone: 'sky', client: 'Полина Р.' },
  { id: 'e4', day: 2, start: '10:00', duration: 3, title: 'Пилатес', tone: 'sky', client: 'Мария К.' },
  { id: 'e5', day: 2, start: '15:00', duration: 1, title: 'Растяжка', tone: 'sage', client: 'Анна В.' },
  { id: 'e6', day: 3, start: '09:00', duration: 2, title: 'Силовая', tone: 'sage', client: 'Анна В.' },
  { id: 'e7', day: 3, start: '14:00', duration: 1, title: 'Растяжка', tone: 'peach', client: 'Мария К.' },
  { id: 'e8', day: 4, start: '09:00', duration: 3, title: 'Функционал', tone: 'peach', client: 'Полина Р.' },
  { id: 'e9', day: 4, start: '13:00', duration: 2, title: 'Мобильность', tone: 'sand', client: 'Гульнара В.' },
  { id: 'e10', day: 5, start: '11:00', duration: 2, title: 'Йога', tone: 'sage', client: 'Анна В.' },
  { id: 'e11', day: 6, start: '10:00', duration: 1, title: 'Восстановление', tone: 'rose', client: 'Мария К.' },
];

export const CLIENT_EVENTS: ScheduleEvent[] = [
  { id: 'c1', day: 0, start: '10:00', duration: 1, title: 'Йога', tone: 'sage' },
  { id: 'c2', day: 2, start: '18:00', duration: 2, title: 'Силовая', tone: 'peach' },
  { id: 'c3', day: 4, start: '09:00', duration: 1, title: 'Кардио', tone: 'sky' },
  { id: 'c4', day: 5, start: '12:00', duration: 1, title: 'Растяжка', tone: 'sand' },
  { id: 'c5', day: 6, start: '11:00', duration: 1, title: 'Прогулка', tone: 'rose' },
];

export type ScheduleCalendarProps = {
  events: ScheduleEvent[];
  startHour?: number;
  hours?: number;
  todayIndex?: number;
  dates?: string[];
  showLegend?: boolean;
  className?: string;
};

function endTime(start: string, duration: number): string {
  const hour = Number(start.slice(0, 2)) + duration;
  return `${String(hour).padStart(2, '0')}:00`;
}

export function ScheduleCalendar({
  events,
  startHour = 9,
  hours = 8,
  todayIndex = 3,
  dates = WEEK_DATES,
  showLegend = true,
  className,
}: ScheduleCalendarProps) {
  const ticks = Array.from({ length: hours }, (_, index) => startHour + index);

  return (
    <div className={cx('schedule', className)}>
      <div className="schedule__top">
        <span aria-hidden="true" />
        {WEEK_DAYS.map((day, index) => (
          <div
            key={day}
            className={cx('schedule__day', index === todayIndex && 'schedule__day--today')}
          >
            {day}
            <span>{dates[index]}</span>
          </div>
        ))}
      </div>

      <div className="schedule__body">
        <div className="schedule__times" aria-hidden="true">
          {ticks.map((tick) => (
            <span key={tick}>{String(tick).padStart(2, '0')}:00</span>
          ))}
        </div>

        <div
          className="schedule__canvas"
          style={{ height: 'calc(var(--hour) * ' + hours + ')' }}
        >
          <div className="schedule__cols" aria-hidden="true">
            {WEEK_DAYS.map((day) => (
              <span key={day} className="schedule__col" />
            ))}
          </div>

          {events.map((event) => {
            const row = Number(event.start.slice(0, 2)) - startHour;
            const tone = event.tone ?? 'sage';
            return (
              <div
                key={event.id}
                className={cx(
                  'schedule__event',
                  tone !== 'sage' && `schedule__event--${tone}`,
                )}
                style={{
                  top: `calc(var(--hour) * ${row} + 2px)`,
                  height: `calc(var(--hour) * ${event.duration} - 5px)`,
                  left: `calc(${(event.day / 7) * 100}% + 2px)`,
                  width: `calc(${100 / 7}% - 4px)`,
                }}
                tabIndex={0}
                role="button"
                aria-label={`${event.title}, ${event.start}–${endTime(event.start, event.duration)}${
                  event.client ? `, ${event.client}` : ''
                }`}
                title={`${event.title} · ${event.start}–${endTime(event.start, event.duration)}${
                  event.client ? ` · ${event.client}` : ''
                }`}
              >
                <span>{event.start}–{endTime(event.start, event.duration)}</span>
                {event.title}
              </div>
            );
          })}
        </div>
      </div>

      {showLegend && (
        <div className="schedule__legend">
          <span className="schedule__legend-item">
            <i className="dot" style={{ background: 'var(--sage-400)' }} />
            Силовая
          </span>
          <span className="schedule__legend-item">
            <i className="dot" style={{ background: 'var(--peach-300)' }} />
            Йога
          </span>
          <span className="schedule__legend-item">
            <i className="dot" style={{ background: 'var(--sky-300)' }} />
            Кардио
          </span>
          <span className="schedule__legend-item">
            <i className="dot" style={{ background: 'var(--line-strong)' }} />
            Мобильность
          </span>
        </div>
      )}
    </div>
  );
}
