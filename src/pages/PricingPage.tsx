import { Link } from 'react-router-dom';
import { PageHero } from '../components/landing/PageHero';
import { PricingCards } from '../components/landing/PricingCards';
import { buttonClass } from '../components/ui/Button';
import { Icon } from '../components/ui/Icon';

const COMPARE_ROWS: Array<{
  label: string;
  start: string;
  trainer: string;
  studio: string;
}> = [
  { label: 'Активные клиенты', start: '—', trainer: 'до 30', studio: 'без ограничений' },
  { label: 'Программы тренировок', start: '1', trainer: 'без ограничений', studio: 'без ограничений' },
  { label: 'Дневник и календарь', start: '✓', trainer: '✓', studio: '✓' },
  { label: 'Чат с тренером', start: '—', trainer: '✓', studio: '✓' },
  { label: 'Аналитика прогресса', start: 'базовая', trainer: 'полная', studio: 'полная' },
  { label: 'Экспорт отчётов', start: '—', trainer: '—', studio: '✓' },
  { label: 'Несколько тренеров', start: '—', trainer: '—', studio: '✓' },
  { label: 'Поддержка', start: 'почта', trainer: 'чат', studio: 'приоритет' },
];

const FAQ = [
  {
    q: 'Можно ли попробовать FitSpace бесплатно?',
    a: 'Да. Тариф «Старт» остаётся бесплатным навсегда, а у тарифов для тренеров есть 14 дней полного доступа без привязки карты.',
  },
  {
    q: 'Что будет с данными, если я перестану платить?',
    a: 'Данные сохраняются. Вы сможете вернуться на бесплатный тариф и продолжать вести дневник — клиенты и история тренировок не удаляются.',
  },
  {
    q: 'Можно ли вести нескольких тренеров в одной студии?',
    a: 'Да, в тарифе «Студия» можно добавлять тренеров, распределять роли и выдавать доступы к общей базе клиентов.',
  },
  {
    q: 'Как перенести клиентов из других сервисов?',
    a: 'Поддерживается импорт из CSV и Excel: список клиентов, программы и история тренировок переносятся за несколько минут.',
  },
];

export function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Тарифы"
        title="Платите за результат, а не за функции"
        text="Начните бесплатно и подключите тренерский тариф, когда клиентов станет больше. Все цены — с НДС, без скрытых списаний."
        actions={
          <>
            <Link to="/login" className={buttonClass('primary', 'lg')}>
              Начать бесплатно
              <Icon name="arrowRight" size={17} />
            </Link>
            <a href="#compare" className={buttonClass('outline', 'lg')}>
              Сравнить тарифы
            </a>
          </>
        }
      />

      <section className="section--tight" aria-label="Тарифы FitSpace">
        <div className="container">
          <PricingCards />
        </div>
      </section>

      <section className="section" id="compare">
        <div className="container">
          <div className="section-head">
            <div className="section-head__text">
              <span className="eyebrow">Сравнение</span>
              <h2 className="h2">Что входит в каждый тариф</h2>
            </div>
          </div>

          <div className="compare-wrap">
            <table className="compare">
              <thead>
                <tr>
                  <th scope="col">Возможность</th>
                  <th scope="col">Старт</th>
                  <th scope="col">Тренер</th>
                  <th scope="col">Студия</th>
                </tr>
              </thead>
              <tbody>
                {COMPARE_ROWS.map((row) => (
                  <tr key={row.label}>
                    <th scope="row" style={{ fontWeight: 600 }}>
                      {row.label}
                    </th>
                    <td className={row.start === '—' ? 'compare__no' : 'compare__yes'}>
                      {row.start}
                    </td>
                    <td className={row.trainer === '—' ? 'compare__no' : 'compare__yes'}>
                      {row.trainer}
                    </td>
                    <td className={row.studio === '—' ? 'compare__no' : 'compare__yes'}>
                      {row.studio}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="section-head__text">
              <span className="eyebrow">Вопросы</span>
              <h2 className="h2">Коротко о главном</h2>
            </div>
          </div>
          <div className="faq">
            {FAQ.map((item) => (
              <details className="faq__item" key={item.q}>
                <summary className="faq__q">
                  {item.q}
                  <Icon name="plus" size={17} />
                </summary>
                <p className="faq__a">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
