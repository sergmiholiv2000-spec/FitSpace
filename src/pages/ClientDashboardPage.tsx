import { AppShell } from '../components/app/AppShell';
import type { AppNavItem } from '../components/app/AppShell';
import { Badge } from '../components/ui/Badge';
import { Icon } from '../components/ui/Icon';
import { Photo } from '../components/ui/Photo';
import { ActivityChart } from '../components/widgets/ActivityChart';
import { MonthCalendar } from '../components/widgets/MonthCalendar';
import { ScheduleCalendar, CLIENT_EVENTS } from '../components/widgets/ScheduleCalendar';
import { DiaryPanel } from '../components/widgets/DiaryPanel';
import { ProgressBar } from '../components/ui/ProgressBar';
import { PHOTOS } from '../data/mock';

const NAV: AppNavItem[] = [
  { id: 'plan', label: 'Мой план', icon: 'target' },
  { id: 'schedule', label: 'Расписание', icon: 'calendar' },
  { id: 'programs', label: 'Программы', icon: 'clipboard', count: 2 },
  { id: 'messages', label: 'Сообщения', icon: 'message' },
];

const PROGRAMS = [
  {
    name: 'Сила и тонус',
    meta: 'Основная программа · 8 недель',
    plan: 80,
    tone: 'sage' as const,
    icon: 'dumbbell' as const,
  },
  {
    name: 'Мобильность',
    meta: 'Дополнительно · 30 минут в день',
    plan: 45,
    tone: 'peach' as const,
    icon: 'leaf' as const,
  },
];

const ACTIVITY = [42, 58, 47, 66, 54, 78, 64];

export function ClientDashboardPage() {
  return (
    <AppShell
      title="Дневник клиента"
      subtitle="Сегодня: силовая тренировка и 15 минут растяжки."
      role="Клиент"
      userName="Анна В."
      avatarTone="peach"
      nav={NAV}
      activeId="plan"
      topActions={
        <button type="button" className="icon-btn" aria-label="Календарь тренировок">
          <Icon name="calendar" size={17} />
        </button>
      }
    >
      <div className="client-layout">
        <div className="client-main">
          <section id="plan" aria-labelledby="plan-heading">
            <div className="shell__section-head">
              <h2 className="shell__section-title" id="plan-heading">
                Мои программы
                <Badge tone="neutral">2 активных</Badge>
              </h2>
              <button type="button" className="shell__section-link">
                Весь план
                <Icon name="chevronRight" size={13} />
              </button>
            </div>

            <div className="program-card-grid" id="programs">
              {PROGRAMS.map((program) => (
                <article className="program-card" key={program.name}>
                  <div className="program-card__top">
                    <span className={`icon-tile icon-tile--sm icon-tile--${program.tone}`}>
                      <Icon name={program.icon} size={16} />
                    </span>
                    <div style={{ minWidth: 0 }}>
                      <div className="program-card__title">{program.name}</div>
                      <div className="program-card__meta">{program.meta}</div>
                    </div>
                    <span className="program-card__value">{program.plan}%</span>
                  </div>
                  <ProgressBar value={program.plan} label={`${program.name}: ${program.plan}%`} />
                </article>
              ))}
            </div>
          </section>

          <section id="schedule" className="panel" aria-labelledby="client-schedule-heading">
            <div className="panel__head">
              <div>
                <h2 className="panel__title" id="client-schedule-heading">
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
            <ScheduleCalendar
              events={CLIENT_EVENTS}
              startHour={9}
              hours={11}
              todayIndex={3}
              showLegend={false}
            />
          </section>

          <div className="client-duo">
            <section className="panel" aria-labelledby="activity-heading">
              <div className="panel__head">
                <div>
                  <h2 className="panel__title" id="activity-heading">
                    График активности
                  </h2>
                  <span className="panel__hint">минуты движения за неделю</span>
                </div>
                <Badge>+18%</Badge>
              </div>
              <div className="chart-card" style={{ padding: 0 }}>
                <div className="chart-card__stat">
                  <span className="chart-card__value">312</span>
                  <span className="chart-card__unit">минут за неделю</span>
                </div>
                <ActivityChart data={ACTIVITY} height={92} />
              </div>
            </section>

            <section className="photo-card" aria-label="Фото тренировки">
              <Photo
                src={PHOTOS.client}
                alt="Клиентка FitSpace выполняет упражнение"
                tone="peach"
                position="50% 35%"
              />
              <span className="photo-card__chip" aria-hidden="true">
                <Icon name="calendar" size={16} />
              </span>
              <div className="photo-card__overlay">
                <div className="widget">
                  <div className="widget__title">Календарь занятий</div>
                  <MonthCalendar startOffset={1} days={30} />
                </div>
              </div>
            </section>
          </div>
        </div>

        <div id="messages" className="client-aside">
          <DiaryPanel trainerName="Анна В." />
        </div>
      </div>
    </AppShell>
  );
}
