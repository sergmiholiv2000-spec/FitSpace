import { Link } from 'react-router-dom';
import { PageHero } from '../components/landing/PageHero';
import { SectionHeading } from '../components/ui/SectionHeading';
import { buttonClass } from '../components/ui/Button';
import { Icon } from '../components/ui/Icon';
import { Badge } from '../components/ui/Badge';
import { ActivityChart } from '../components/widgets/ActivityChart';
import { WeightChart } from '../components/widgets/WeightChart';
import { ChatPanel } from '../components/widgets/ChatPanel';
import { LeafBranch } from '../components/ui/Photo';

const FEATURES = [
  {
    icon: 'clipboard' as const,
    tone: 'sage',
    title: 'Программы тренировок',
    text: 'Собирайте планы из упражнений, подходов и повторений. Готовые шаблоны экономят время тренера.',
  },
  {
    icon: 'calendar' as const,
    tone: 'peach',
    title: 'Календарь и расписание',
    text: 'Вся неделя перед глазами: занятия, переносы и напоминания, которые не дают пропустить.',
  },
  {
    icon: 'check' as const,
    tone: 'sky',
    title: 'Дневник и отметки',
    text: 'Клиент отмечает выполненные упражнения — тренер сразу видит, как идёт план.',
  },
  {
    icon: 'chart' as const,
    tone: 'sand',
    title: 'Графики прогресса',
    text: 'Вес, объёмы и активность на понятных графиках. Динамику видно без таблиц и формул.',
  },
  {
    icon: 'message' as const,
    tone: 'sage',
    title: 'Чат и обратная связь',
    text: 'Сообщения привязаны к клиенту, поэтому история и рекомендации всегда под рукой.',
  },
  {
    icon: 'shield' as const,
    tone: 'peach',
    title: 'Данные и доступы',
    text: 'Роли тренера и клиента, приватность данных и экспорт отчётов для студий.',
  },
];

export function FeaturesPage() {
  return (
    <>
      <PageHero
        eyebrow="Возможности"
        title="Один инструмент вместо пяти"
        text="FitSpace соединяет дневник тренировок, расписание, аналитику и общение. Тренер ведёт клиентов, клиент видит свой прогресс — и никто не путается."
        actions={
          <>
            <Link to="/dashboard/trainer" className={buttonClass('primary', 'lg')}>
              Посмотреть кабинет
              <Icon name="arrowRight" size={17} />
            </Link>
            <Link to="/pricing" className={buttonClass('outline', 'lg')}>
              Тарифы
            </Link>
          </>
        }
      />

      <section className="section--tight">
        <div className="container">
          <div className="feature-grid feature-grid--three">
            {FEATURES.map((feature) => (
              <article className="feature-card elevate" key={feature.title}>
                <span className={`icon-tile icon-tile--${feature.tone}`}>
                  <Icon name={feature.icon} size={22} />
                </span>
                <h2 className="feature-card__title">{feature.title}</h2>
                <p className="feature-card__text">{feature.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="split">
            <div className="split__copy">
              <span className="eyebrow">Аналитика</span>
              <h2 className="h2">Прогресс, который видно</h2>
              <p className="lead">
                FitSpace собирает данные каждой тренировки в два понятных графика:
                активность за неделю, а также вес и объёмы за месяц. Без экспорта в
                таблицы.
              </p>
              <ul className="split__list">
                <li className="split__list-item">
                  <span className="split__check">
                    <Icon name="check" size={12} strokeWidth={2.6} />
                  </span>
                  Средняя активность и лучший день недели
                </li>
                <li className="split__list-item">
                  <span className="split__check">
                    <Icon name="check" size={12} strokeWidth={2.6} />
                  </span>
                  Вес, объёмы и динамика за месяц
                </li>
                <li className="split__list-item">
                  <span className="split__check">
                    <Icon name="check" size={12} strokeWidth={2.6} />
                  </span>
                  Выполнение плана по каждому клиенту
                </li>
              </ul>
            </div>

            <div className="split__visual">
              <div className="visual-panel visual-panel--sky">
                <LeafBranch className="visual-panel__leaf" />
                <div className="panel" style={{ position: 'relative', zIndex: 1 }}>
                  <div className="panel__head">
                    <div>
                      <span className="panel__title">Активность за неделю</span>
                      <span className="panel__hint">312 минут</span>
                    </div>
                    <Badge>+18%</Badge>
                  </div>
                  <ActivityChart height={110} />
                </div>
                <div
                  className="panel"
                  style={{ marginTop: 14, position: 'relative', zIndex: 1 }}
                >
                  <div className="panel__head">
                    <div>
                      <span className="panel__title">Вес и объёмы</span>
                      <span className="panel__hint">за месяц</span>
                    </div>
                  </div>
                  <WeightChart />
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
              <span className="eyebrow">Общение</span>
              <h2 className="h2">Общение без хаоса мессенджеров</h2>
              <p className="lead">
                Вопросы, рекомендации и правки программы остаются в карточке клиента.
                Ничего не теряется между чатами и голосовыми сообщениями.
              </p>
              <div className="pill-row">
                <span className="chip">Быстрые ответы</span>
                <span className="chip">История по клиенту</span>
                <span className="chip">Уведомления о новых сообщениях</span>
              </div>
              <div className="row" style={{ gap: 12, flexWrap: 'wrap', marginTop: 4 }}>
                <Link to="/trainers" className={buttonClass('primary')}>
                  Для тренеров
                  <Icon name="arrowRight" size={16} />
                </Link>
                <Link to="/clients" className={buttonClass('ghost')}>
                  Для клиентов
                </Link>
              </div>
            </div>

            <div className="split__visual">
              <div className="visual-panel">
                <div className="panel" style={{ position: 'relative', zIndex: 1 }}>
                  <ChatPanel />
                </div>
                <div className="visual-panel__floating">
                  <Badge tone="sage">Ответ за 2 минуты</Badge>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Ещё"
            title="Мелочи, которые держат привычку"
            text="Напоминания, мягкие статусы и понятная цель на неделю — то, из чего складывается регулярность."
          />
          <div className="steps">
            <article className="step">
              <span className="step__num">01</span>
              <h3 className="step__title">Напоминания</h3>
              <p className="step__text">
                Уведомление приходит за два часа до тренировки и мягко предлагает
                перенести, если планы изменились.
              </p>
            </article>
            <article className="step">
              <span className="step__num">02</span>
              <h3 className="step__title">Цель на неделю</h3>
              <p className="step__text">
                Вместо «тренируйтесь больше» — конкретное число занятий и вода,
                которую реально выпить.
              </p>
            </article>
            <article className="step">
              <span className="step__num">03</span>
              <h3 className="step__title">Бережные статусы</h3>
              <p className="step__text">
                Если клиент пропал, тренер видит это сразу и может написать первым.
                Без оценки и давления.
              </p>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
