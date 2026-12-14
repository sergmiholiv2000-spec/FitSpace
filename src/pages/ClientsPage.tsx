import { Link } from 'react-router-dom';
import { PageHero } from '../components/landing/PageHero';
import { SectionHeading } from '../components/ui/SectionHeading';
import { buttonClass } from '../components/ui/Button';
import { Icon } from '../components/ui/Icon';
import { Badge } from '../components/ui/Badge';
import { Avatar } from '../components/ui/Avatar';
import { Photo, LeafBranch } from '../components/ui/Photo';
import { WorkoutChecklist } from '../components/widgets/WorkoutChecklist';
import { WaterTracker } from '../components/widgets/WaterTracker';
import { WeightChart } from '../components/widgets/WeightChart';
import { PHOTOS } from '../data/mock';

const BENEFITS = [
  {
    icon: 'target' as const,
    tone: 'peach',
    title: 'Всё в одном месте',
    text: 'Тренировка дня, вода, вес и сообщения тренеру — без десяти приложений и заметок.',
  },
  {
    icon: 'chart' as const,
    tone: 'sage',
    title: 'Прогресс без таблиц',
    text: 'Графики сами собирают данные из отметок. Видно, что помогает, а что стоит изменить.',
  },
  {
    icon: 'message' as const,
    tone: 'sky',
    title: 'Тренер рядом',
    text: 'Вопрос по упражнению не ждёт следующей встречи — напишите прямо из дневника.',
  },
];

const QUOTES = [
  {
    text: '«Раньше я забывала, что уже сделала. Теперь просто открываю дневник и отмечаю — и вижу, что неделя закрыта».',
    name: 'Дарья С.',
    role: 'Клиентка FitSpace',
    tone: 'peach' as const,
  },
  {
    text: '«Мне нравится, что тренер видит мои отметки. Чувствуется, что за мной правда следят, а не просто высылают план».',
    name: 'Игорь М.',
    role: 'Клиент FitSpace',
    tone: 'sage' as const,
  },
  {
    text: '«График веса перестал пугать: видно, что изменения медленные, но настоящие. Это держит лучше любой мотивации».',
    name: 'Ольга Т.',
    role: 'Клиентка FitSpace',
    tone: 'sky' as const,
  },
];

export function ClientsPage() {
  return (
    <>
      <PageHero
        eyebrow="Для клиентов"
        title="Дневник, который помогает не сдаваться"
        text="Отмечайте упражнения, следите за водой и весом. FitSpace напоминает о тренировке и показывает прогресс — без таблиц и чувства вины."
        actions={
          <>
            <Link to="/dashboard/client" className={buttonClass('primary', 'lg')}>
              Открыть дневник
              <Icon name="arrowRight" size={17} />
            </Link>
            <Link to="/login" className={buttonClass('outline', 'lg')}>
              Начать бесплатно
            </Link>
          </>
        }
        visual={
          <div className="photo-panel photo-panel--client">
            <Photo
              src={PHOTOS.client}
              alt="Клиентка FitSpace выполняет упражнение"
              position="50% 30%"
              tone="peach"
            />
            <span className="photo-panel__badge">
              <Badge tone="peach">Дневник клиента</Badge>
            </span>
            <div className="photo-panel__card">
              <div className="shell__section-head">
                <span className="panel__title">Тренировка на сегодня</span>
                <Badge tone="peach">5 упражнений</Badge>
              </div>
              <WorkoutChecklist />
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
          <div className="split split--reverse">
            <div className="split__copy">
              <span className="eyebrow">Дневник</span>
              <h2 className="h2">Маленькие отметки, большая разница</h2>
              <p className="lead">
                Каждый выполненный пункт складывается в прогресс, который видно на
                графике. Вода, вес и объёмы — рядом с тренировками, а не в отдельной
                таблице.
              </p>
              <ul className="split__list">
                <li className="split__list-item">
                  <span className="split__check">
                    <Icon name="check" size={12} strokeWidth={2.6} />
                  </span>
                  Отметка упражнений в один тап
                </li>
                <li className="split__list-item">
                  <span className="split__check">
                    <Icon name="check" size={12} strokeWidth={2.6} />
                  </span>
                  Трекер воды и мягкая цель на день
                </li>
                <li className="split__list-item">
                  <span className="split__check">
                    <Icon name="check" size={12} strokeWidth={2.6} />
                  </span>
                  График веса и объёмов за месяц
                </li>
              </ul>
              <div className="row" style={{ gap: 12, flexWrap: 'wrap', marginTop: 4 }}>
                <Link to="/dashboard/client" className={buttonClass('primary')}>
                  Посмотреть свой дневник
                  <Icon name="arrowRight" size={16} />
                </Link>
              </div>
            </div>

            <div className="split__visual">
              <div className="visual-panel visual-panel--peach">
                <LeafBranch className="visual-panel__leaf" />
                <div className="panel" style={{ position: 'relative', zIndex: 1 }}>
                  <div className="panel__head">
                    <span className="panel__title">Вода и вес</span>
                    <Badge tone="sky">цель 2 л</Badge>
                  </div>
                  <WaterTracker />
                  <div style={{ marginTop: 14 }}>
                    <WeightChart />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="Отзывы" title="Как это выглядит со стороны клиента" />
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
              <h2 className="cta-band__title">Одна тренировка — один шаг</h2>
              <p className="cta-band__text">
                Откройте демо-дневник и отметьте первое упражнение. Всё остальное
                произойдёт само.
              </p>
            </div>
            <div className="cta-band__actions" style={{ position: 'relative', zIndex: 1 }}>
              <Link to="/dashboard/client" className={buttonClass('primary', 'lg')}>
                Открыть дневник
              </Link>
              <Link to="/trainers" className={buttonClass('outline', 'lg')}>
                Я тренер
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
