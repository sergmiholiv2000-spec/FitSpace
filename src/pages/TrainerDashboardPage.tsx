import { AppShell } from '../components/app/AppShell';
import type { AppNavItem } from '../components/app/AppShell';
import { Badge } from '../components/ui/Badge';
import { Icon } from '../components/ui/Icon';
import { buttonClass } from '../components/ui/Button';
import { ClientCard } from '../components/widgets/ClientCard';
import { ChatPanel } from '../components/widgets/ChatPanel';
import { ScheduleCalendar, TRAINER_EVENTS } from '../components/widgets/ScheduleCalendar';
import { CLIENTS } from '../data/mock';

const NAV: AppNavItem[] = [
  { id: 'clients', label: 'Мои клиенты', icon: 'users', count: 4 },
  { id: 'schedule', label: 'Расписание', icon: 'calendar' },
  { id: 'programs', label: 'Программы', icon: 'clipboard' },
  { id: 'messages', label: 'Сообщения', icon: 'message', count: 3 },
];

const PROGRAMS = [
  {
    name: 'Сила и тонус',
    meta: '12 недель · 3 тренировки в неделю',
    clients: 6,
    tone: 'sage',
    icon: 'dumbbell' as const,
  },
  {
    name: 'Мобильность',
    meta: '6 недель · 2 тренировки в неделю',
    clients: 4,
    tone: 'peach',
    icon: 'leaf' as const,
  },
  {
    name: 'Старт после перерыва',
    meta: '8 недель · 2 тренировки в неделю',
    clients: 3,
    tone: 'sky',
    icon: 'target' as const,
  },
];

export function TrainerDashboardPage() {
  return (
    <AppShell
      title="Кабинет тренера"
      subtitle="Добрый день, Анна! Сегодня три тренировки и два новых сообщения."
      role="Тренер"
      userName="Анна В."
      nav={NAV}
      activeId="clients"
      topActions={
        <button type="button" className={buttonClass('soft', 'sm')}>
          <Icon name="plus" size={15} />
          Добавить клиента
        </button>
      }
    >
      <section id="clients" aria-labelledby="clients-heading">
        <div className="shell__section-head">
          <h2 className="shell__section-title" id="clients-heading">
            Активных клиентов
            <Badge tone="neutral">4</Badge>
          </h2>
          <button type="button" className="shell__section-link">
            Недавние
            <Icon name="chevronRight" size={13} />
          </button>
        </div>
        <div className="client-row">
          {CLIENTS.map((client) => (
            <ClientCard
              key={client.id}
              name={client.name}
              plan={client.plan}
              tone={client.tone}
              note={client.note}
            />
          ))}
        </div>
      </section>

      <div className="dash-grid">
        <section id="schedule" className="panel" aria-labelledby="schedule-heading">
          <div className="panel__head">
            <div>
              <h2 className="panel__title" id="schedule-heading">
                Календарь тренировок
              </h2>
              <span className="panel__hint">7–13 декабря</span>
            </div>
            <div className="panel__tools">
              <button type="button" className="panel__tool" aria-label="Предыдущая неделя">
                <Icon name="chevronLeft" size={14} />
              </button>
              <button type="button" className="panel__tool" aria-label="Следующая неделя">
                <Icon name="chevronRight" size={14} />
              </button>
            </div>
          </div>
          <ScheduleCalendar events={TRAINER_EVENTS} todayIndex={3} />
        </section>

        <section id="messages" className="panel" aria-labelledby="chat-heading">
          <ChatPanel />
          <h2 id="chat-heading" className="sr-only">
            Сообщения
          </h2>
        </section>
      </div>

      <section id="programs" className="panel" aria-labelledby="programs-heading">
        <div className="panel__head">
          <div>
            <h2 className="panel__title" id="programs-heading">
              Программы
            </h2>
            <span className="panel__hint">шаблоны, которые вы ведёте</span>
          </div>
          <button type="button" className="shell__section-link">
            Все программы
            <Icon name="chevronRight" size={13} />
          </button>
        </div>
        <div className="program-list">
          {PROGRAMS.map((program) => (
            <article className="program-row" key={program.name}>
              <span className={`icon-tile icon-tile--sm icon-tile--${program.tone}`}>
                <Icon name={program.icon} size={17} />
              </span>
              <div style={{ minWidth: 0 }}>
                <div className="program-row__name">{program.name}</div>
                <div className="program-row__meta">{program.meta}</div>
              </div>
              <span className="program-row__count">{program.clients} клиентов</span>
            </article>
          ))}
        </div>
      </section>
    </AppShell>
  );
}
