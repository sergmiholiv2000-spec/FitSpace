import { Link } from 'react-router-dom';
import { ActivityChart } from '../components/widgets/ActivityChart';
import { AgendaWidget } from '../components/widgets/AgendaWidget';
import { MonthCalendar } from '../components/widgets/MonthCalendar';
import { ScheduleCalendar, TRAINER_EVENTS } from '../components/widgets/ScheduleCalendar';
import { ClientCard } from '../components/widgets/ClientCard';
import { WorkoutChecklist } from '../components/widgets/WorkoutChecklist';
import { WaterTracker } from '../components/widgets/WaterTracker';
import { Badge } from '../components/ui/Badge';
import { Icon } from '../components/ui/Icon';
import { Photo, LeafBranch } from '../components/ui/Photo';
import { SectionHeading } from '../components/ui/SectionHeading';
import { buttonClass } from '../components/ui/Button';
import { PricingCards } from '../components/landing/PricingCards';
import { PHOTOS } from '../data/mock';

const STATS = [
  { value: '2 400+', label: 'тренеров на платформе' },
  { value: '36 000+', label: 'клиентов тренируются' },
  { value: '4,9', label: 'средняя оценка в сторах' },
  { value: '92%', label: 'доходят до своей цели' },
];

const FEATURES = [
  {
    icon: 'users' as const,
    tone: 'sage',
    title: 'Тренировки под контролем',
    text: 'Программы, подходы и заметки тренера — в одном дневнике, который не потеряется.',
  },
  {
    icon: 'calendar' as const,
    tone: 'peach',
    title: 'Календарь и напоминания',
    text: 'Расписание занятий, переносы и мягкие напоминания помогают не пропускать.',
  },
  {
    icon: 'chart' as const,
    tone: 'sky',
    title: 'Прогресс в цифрах',
    text: 'Вес, объёмы и активность на одном графике. Видно, что действительно работает.',
  },
  {
    icon: 'message' as const,
    tone: 'sand',
    title: 'Связь без расстояний',
    text: 'Чат с тренером, быстрые вопросы и обратная связь сразу после тренировки.',
  },
];

const TRAINER_POINTS = [
  'Все клиенты и их планы на одном экране',
  'Готовые шаблоны программ и расписаний',
  'Автоматические напоминания клиентам',
  'Аналитика выполнения плана по каждому',
];

const CLIENT_POINTS = [
  'Дневник тренировок и отметки о выполнении',
  'Графики веса и объёмов без таблиц',
  'Вода, сон и активность в одном месте',
  'Прямая связь с тренером в один тап',
];

const STEPS = [
  {
    num: '01',
    title: 'Выберите роль',
    text: 'Тренер получает кабинет с клиентами, клиент — личный дневник.',
  },
  {
    num: '02',
    title: 'Соберите план',
    text: 'Добавьте программу и расписание — FitSpace подскажет, что дальше.',
  },
  {
    num: '03',
    title: 'Держите темп',
    text: 'Отмечайте тренировки, следите за прогрессом и не теряйте мотивацию.',
  },
];

export function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="container">
          <div className="hero__grid">
            <div className="hero__copy">
              <span className="eyebrow">Умная платформа для фитнеса</span>
              <h1 className="hero__title">
                FitSpace — Твой фитнес,{' '}
                <span className="hero__title-accent">
                  твой темп
                  <svg
                    className="hero__underline"
                    viewBox="0 0 200 12"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M2 9C40 3 92 1 198 6"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h1>
              <p className="hero__lead">
                Умная платформа для учёта тренировок. Идеально для тренеров и тех, кто
                тренируется.
              </p>
              <div className="hero__actions">
                <Link to="/dashboard/trainer" className={buttonClass('primary', 'lg')}>
                  Я тренер
                  <Icon name="arrowRight" size={18} />
                </Link>
                <Link to="/dashboard/client" className={buttonClass('outline', 'lg')}>
                  Я тренируюсь
                </Link>
              </div>
              <div className="hero__meta">
                <span className="hero__meta-item">
                  <Icon name="check" size={14} strokeWidth={2.4} />
                  14 дней бесплатно
                </span>
                <span className="hero__meta-item">
                  <Icon name="shield" size={14} />
                  Без привязки карты
                </span>
                <span className="hero__meta-item">
                  <Icon name="star" size={14} />
                  4,9 у пользователей
                </span>
              </div>
            </div>

            <div className="hero-collage">
              <Photo
                className="hero-collage__photo"
                src={PHOTOS.hero}
                alt="Клиентка FitSpace на тренировке с ноутбуком"
                position="50% 30%"
                leaf
              />
              <LeafBranch className="hero-collage__leaf-a" />
              <LeafBranch className="hero-collage__leaf-b" />

              <div className="float-card float-card--activity">
                <div className="widget">
                  <div className="widget__head">
                    <div>
                      <div className="widget__title">График активности</div>
                      <div className="widget__sub">эта неделя</div>
                    </div>
                    <span className="badge">+18%</span>
                  </div>
                  <ActivityChart height={62} />
                </div>
              </div>

              <div className="float-card float-card--agenda">
                <AgendaWidget />
              </div>

              <div className="float-card float-card--month">
                <div className="widget">
                  <div className="widget__head">
                    <div>
                      <div className="widget__title">Календарь занятий</div>
                      <div className="widget__sub">декабрь</div>
                    </div>
                    <span className="widget__link" aria-hidden="true">
                      <Icon name="chevronRight" size={12} />
                    </span>
                  </div>
                  <MonthCalendar startOffset={1} days={30} />
                </div>
              </div>

              <span className="hero-collage__heart" aria-hidden="true">
                <Icon name="heart" size={21} fill="currentColor" strokeWidth={1.2} />
              </span>
              <span className="hero-collage__date" aria-hidden="true">
                <Icon name="calendar" size={22} />
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="container" aria-label="FitSpace в цифрах">
        <div className="stats">
          {STATS.map((stat) => (
            <div className="stats__item" key={stat.label}>
              <span className="stats__value">{stat.value}</span>
              <span className="stats__label">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section" id="features">
        <div className="container">
          <SectionHeading
            eyebrow="Возможности"
            title="Всё для тренировок — в одном спокойном месте"
            text="FitSpace убирает таблицы, переписки и вечную путаницу с расписанием. Остаётся главное: тренировки и прогресс."
            link={{ to: '/features', label: 'Все возможности' }}
          />
          <div className="feature-grid">
            {FEATURES.map((feature) => (
              <article className="feature-card elevate" key={feature.title}>
                <span className={`icon-tile icon-tile--${feature.tone}`}>
                  <Icon name={feature.icon} size={22} />
                </span>
                <h3 className="feature-card__title">{feature.title}</h3>
                <p className="feature-card__text">{feature.text}</p>
                <span className="feature-card__foot">
                  Подробнее
                  <Icon name="arrowRight" size={14} />
                </span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="trainers">
        <div className="container">
          <div className="split">
            <div className="split__copy">
              <span className="eyebrow">Для тренеров</span>
              <h2 className="h2">Кабинет, в котором клиенты не теряются</h2>
              <p className="lead">
                Программы, расписание и прогресс каждого клиента собраны на одном
                экране. Меньше рутины — больше внимания людям.
              </p>
              <ul className="split__list">
                {TRAINER_POINTS.map((point) => (
                  <li className="split__list-item" key={point}>
                    <span className="split__check">
                      <Icon name="check" size={12} strokeWidth={2.6} />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
              <div className="row" style={{ gap: 12, flexWrap: 'wrap', marginTop: 6 }}>
                <Link to="/dashboard/trainer" className={buttonClass('primary')}>
                  Открыть кабинет
                  <Icon name="arrowRight" size={16} />
                </Link>
                <Link to="/trainers" className={buttonClass('ghost')}>
                  Подробнее
                </Link>
              </div>
            </div>

            <div className="split__visual">
              <div className="visual-panel">
                <LeafBranch className="visual-panel__leaf" />
                <div className="panel" style={{ marginBottom: 14, position: 'relative', zIndex: 1 }}>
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
                <div className="panel" style={{ position: 'relative', zIndex: 1 }}>
                  <div className="shell__section-head">
                    <span className="panel__title">Календарь тренировок</span>
                    <span className="panel__hint">эта неделя</span>
                  </div>
                  <ScheduleCalendar
                    events={TRAINER_EVENTS.slice(0, 6)}
                    startHour={10}
                    hours={6}
                    showLegend={false}
                  />
                </div>
                <div className="visual-panel__floating">
                  <div className="mini-card">
                    <span className="mini-card__label">План недели</span>
                    <span className="mini-card__value">87%</span>
                    <div className="progress" style={{ marginTop: 8 }}>
                      <div className="progress__fill" style={{ width: '87%' }} />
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
          <div className="split split--reverse">
            <div className="split__copy">
              <span className="eyebrow">Для клиентов</span>
              <h2 className="h2">Дневник, который помогает не сдаваться</h2>
              <p className="lead">
                Отмечайте упражнения, следите за водой и весом — без сложных таблиц и
                лишних приложений. Прогресс виден с первого взгляда.
              </p>
              <ul className="split__list">
                {CLIENT_POINTS.map((point) => (
                  <li className="split__list-item" key={point}>
                    <span className="split__check">
                      <Icon name="check" size={12} strokeWidth={2.6} />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
              <div className="row" style={{ gap: 12, flexWrap: 'wrap', marginTop: 6 }}>
                <Link to="/dashboard/client" className={buttonClass('primary')}>
                  Открыть дневник
                  <Icon name="arrowRight" size={16} />
                </Link>
                <Link to="/clients" className={buttonClass('ghost')}>
                  Подробнее
                </Link>
              </div>
            </div>

            <div className="split__visual">
              <div className="visual-panel visual-panel--peach">
                <LeafBranch className="visual-panel__leaf" />
                <div
                  className="panel"
                  style={{ marginBottom: 14, position: 'relative', zIndex: 1 }}
                >
                  <div className="shell__section-head">
                    <span className="panel__title">Тренировка на сегодня</span>
                    <Badge tone="peach">5 упражнений</Badge>
                  </div>
                  <WorkoutChecklist />
                </div>
                <div className="panel" style={{ position: 'relative', zIndex: 1 }}>
                  <div className="shell__section-head">
                    <span className="panel__title">Трекер воды</span>
                    <span className="panel__hint">цель 2 л</span>
                  </div>
                  <WaterTracker />
                </div>
                <div className="visual-panel__floating">
                  <div className="mini-card">
                    <span className="mini-card__label">Активность</span>
                    <ActivityChart height={40} showLabels={false} tone="peach" />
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
            eyebrow="Как это работает"
            title="Три шага до спокойного прогресса"
            text="Без обучения, настройки и созвонов: открываете — и сразу тренируетесь."
          />
          <div className="steps">
            {STEPS.map((step) => (
              <article className="step" key={step.num}>
                <span className="step__num">{step.num}</span>
                <h3 className="step__title">{step.title}</h3>
                <p className="step__text">{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="pricing">
        <div className="container">
          <SectionHeading
            eyebrow="Тарифы"
            title="Прозрачно, без сюрпризов"
            text="Начните бесплатно. Платите только тогда, когда платформа уже приносит результат."
            link={{ to: '/pricing', label: 'Сравнить тарифы' }}
          />
          <PricingCards />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-band">
            <LeafBranch className="cta-band__leaf" />
            <div style={{ position: 'relative', zIndex: 1 }}>
              <h2 className="cta-band__title">Твой фитнес начинается с одного дня</h2>
              <p className="cta-band__text">
                Откройте кабинет тренера или дневник клиента — они уже наполнены
                демо-данными, чтобы всё попробовать без настройки.
              </p>
            </div>
            <div className="cta-band__actions" style={{ position: 'relative', zIndex: 1 }}>
              <Link to="/dashboard/trainer" className={buttonClass('primary', 'lg')}>
                Кабинет тренера
              </Link>
              <Link to="/dashboard/client" className={buttonClass('outline', 'lg')}>
                Дневник клиента
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
