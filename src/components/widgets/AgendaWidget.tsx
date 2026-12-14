import { Icon } from '../ui/Icon';

export type AgendaItem = {
  time: string;
  name: string;
  tone?: 'sage' | 'peach' | 'sky';
};

const DEFAULT_ITEMS: AgendaItem[] = [
  { time: '09:00', name: 'Йога', tone: 'sage' },
  { time: '12:30', name: 'Силовая', tone: 'peach' },
  { time: '18:00', name: 'Растяжка', tone: 'sky' },
];

export type AgendaWidgetProps = {
  items?: AgendaItem[];
  dayLabel?: string;
};

export function AgendaWidget({ items = DEFAULT_ITEMS, dayLabel = 'Сегодня' }: AgendaWidgetProps) {
  return (
    <div className="agenda">
      <div className="widget__head">
        <div className="widget__title">Календарь</div>
        <span className="widget__link" aria-hidden="true">
          <Icon name="chevronRight" size={12} />
        </span>
      </div>

      <div className="agenda__day">
        <span>{dayLabel}</span>
        <span>{items.length} занятия</span>
      </div>

      <ul className="agenda__list">
        {items.map((item) => (
          <li className="agenda__item" key={`${item.time}-${item.name}`}>
            <span className="agenda__time">{item.time}</span>
            <span
              className={
                item.tone && item.tone !== 'sage'
                  ? `agenda__bar agenda__bar--${item.tone}`
                  : 'agenda__bar'
              }
            />
            <span className="agenda__name">{item.name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
