import { Link } from 'react-router-dom';
import { PageHero } from '../components/landing/PageHero';
import { SectionHeading } from '../components/ui/SectionHeading';
import { buttonClass } from '../components/ui/Button';
import { Icon } from '../components/ui/Icon';
import { Badge } from '../components/ui/Badge';
import { Avatar } from '../components/ui/Avatar';
import { Photo, LeafBranch } from '../components/ui/Photo';
import { ClientCard } from '../components/widgets/ClientCard';
import { ScheduleCalendar, TRAINER_EVENTS } from '../components/widgets/ScheduleCalendar';
import { PHOTOS } from '../data/mock';

const BENEFITS = [
  {
    icon: 'sparkles' as const,
    tone: 'sage',
    title: 'Меньше рутины',
    text: 'Шаблоны программ, автоподстановка расписания и напоминания клиентам вместо ручных сообщений.',
  },
  {
    icon: 'users' as const,
    tone: 'peach',
    title: 'Все клиенты перед глазами',
    text: 'Выполнение плана, активность и переписка собраны на одном экране — не нужно искать по чатам.',
  },
  {
    icon: 'chart' as const,
    tone: 'sky',
    title: 'Прозрачная аналитика',
    text: 'Видно, кто тренируется регулярно, кто отстаёт и кому стоит написать первым.',
  },
];

const QUOTES = [
  {
    text: '«Раньше я вела расписание в заметках и постоянно теряла клиентов. Теперь вся неделя видна за секунду».',
    name: 'Анна В.',
    role: 'Персональный тренер',
    tone: 'sage' as const,
  },
  {
    text: '«Шаблоны программ экономят мне часа три в неделю. Клиенты получают план в тот же день».',
    name: 'Мария К.',
    role: 'Тренер по мобильности',
    tone: 'peach' as const,
  },
  {
    text: '«Клиенты сами отмечают упражнения — не нужно переспрашивать, что сделано, а что нет».',
    name: 'Полина Р.',
    role: 'Тренер студии FitSpace',
    tone: 'sky' as const,
  },
];

export function TrainersPage() {
  return (
    <>
      <PageHero
        eyebrow="Для тренеров"
        title="Клиенты, планы и прогресс — в одном кабинете"
        text="FitSpace берёт на себя расписание и напоминания, а вы тратите время на тренировки и людей, а не на таблицы и переписки."
        actions={
          <>
            <Link to="/dashboard/trainer" className={buttonClass('primary', 'lg')}>
              Открыть кабинет
              <Icon name="arrowRight" size={17} />
            </Link>
            <Link to="/pricing" className={buttonClass('outline', 'lg')}>
              Тарифы
            </Link>
          </>
        }
        visual={
          <div className="photo-panel photo-panel--trainer">
            <Photo
              src={PHOTOS.trainer}
              alt="Тренер FitSpace занимается с клиентом"
              position="50% 28%"
            />
            <span className="photo-panel__badge">
              <Badge tone="sage">Кабинет тренера</Badge>
            </span>
            <div className="photo-panel__card">
              <div className="shell__section-head">
                <span className="panel__title">Активных клиентов</span>
                <Badge tone="neutral">4</Badge>
              </div>
              <div className="mini-client-grid">
                <ClientCard name="Анна В." plan={80} note="3 тренировки на неделе" />
                <ClientCard
                  name="Мария К."
                  plan={64}
                  tone="peach"
                  note="2 тренировки на неделе"
                />
              </div>
            </div>
          </div>
        }
      />

      <section className="section--tight">
        <div className="container">
          <div className="feature-grid feature-grid--three">
            {BENEFITS.map((benefit) => (
              <article className="feature-card elevate" key={benefit.title}>
                <span className={`icon-tile icon-tile--${benefit.tone}`}>
                  <Icon name={benefit.icon} size={22} />
                </span>
                <h2 className="feature-card__title">{benefit.title}</h2>
                <p className="feature-card__text">{benefit.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="split">
            <div className="split__copy">
              <span className="eyebrow">Расписание</span>
              <h2 className="h2">Календарь, который ведёт себя сам</h2>
              <p className="lead">
                Тренировки, переносы и напоминания собраны в одну неделю. Клиенты
                видят свои занятия, а вы — загрузку и свободные окна.
              </p>
              <ul className="split__list">
                <li className="split__list-item">
                  <span className="split__check">
                    <Icon name="check" size={12} strokeWidth={2.6} />
                  </span>
                  Групповые и персональные занятия в одном календаре
                </li>
                <li className="split__list-item">
                  <span className="split__check">
                    <Icon name="check" size={12} strokeWidth={2.6} />
                  </span>
                  Напоминания за два часа до тренировки
                </li>
                <li className="split__list-item">
                  <span className="split__check">
                    <Icon name="check" size={12} strokeWidth={2.6} />
                  </span>
                  Перенос в один клик — клиент получает уведомление
                </li>
              </ul>
              <div className="row" style={{ gap: 12, flexWrap: 'wrap', marginTop: 4 }}>
                <Link to="/dashboard/trainer" className={buttonClass('primary')}>
                  Попробовать в кабинете
                  <Icon name="arrowRight" size={16} />
                </Link>
              </div>
            </div>

            <div className="split__visual">
              <div className="visual-panel">
                <LeafBranch className="visual-panel__leaf" />
                <div className="panel" style={{ position: 'relative', zIndex: 1 }}>
                  <div className="panel__head">
                    <div>
                      <span className="panel__title">Календарь тренировок</span>
                      <span className="panel__hint">7–13 декабря</span>
                    </div>
                    <div className="panel__tools">
                      <span className="panel__tool" aria-hidden="true">
                        <Icon name="chevronLeft" size={14} />
                      </span>
                      <span className="panel__tool" aria-hidden="true">
                        <Icon name="chevronRight" size={14} />
                      </span>
                    </div>
                  </div>
                  <ScheduleCalendar
                    events={TRAINER_EVENTS}
                    todayIndex={3}
                    showLegend={false}
                  />
                </div>
                <div className="visual-panel__floating">
                  <div className="mini-card">
                    <span className="mini-card__label">Загрузка недели</span>
                    <span className="mini-card__value">18 ч</span>
                    <div className="progress" style={{ marginTop: 8 }}>
                      <div className="progress__fill" style={{ width: '72%' }} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Отзывы"
            title="Тренеры, которые уже перестали вести таблицы"
          />
          <div className="quote-grid">
            {QUOTES.map((quote) => (
              <article className="quote-card" key={quote.name}>
                <p className="quote-card__text">{quote.text}</p>
                <div className="quote-card__author">
                  <Avatar name={quote.name} tone={quote.tone} size="sm" />
                  <div>
                    <div className="quote-card__name">{quote.name}</div>
                    <div className="quote-card__role">{quote.role}</div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-band">
            <LeafBranch className="cta-band__leaf" />
            <div style={{ position: 'relative', zIndex: 1 }}>
              <h2 className="cta-band__title">Первый клиент — уже сегодня</h2>
              <p className="cta-band__text">
                Откройте кабинет с демо-клиентами и расписанием. Настройка займёт
                меньше времени, чем один разговор в мессенджере.
              </p>
            </div>
            <div className="cta-band__actions" style={{ position: 'relative', zIndex: 1 }}>
              <Link to="/login" className={buttonClass('primary', 'lg')}>
                Создать кабинет
              </Link>
              <Link to="/dashboard/trainer" className={buttonClass('outline', 'lg')}>
                Демо-кабинет
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
