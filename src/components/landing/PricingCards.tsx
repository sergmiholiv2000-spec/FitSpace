import { Link } from 'react-router-dom';
import { Badge } from '../ui/Badge';
import { Icon } from '../ui/Icon';
import { buttonClass } from '../ui/Button';
import { cx } from '../../lib/cx';

export type Plan = {
  name: string;
  price: string;
  period: string;
  text: string;
  features: string[];
  cta: string;
  to: string;
  featured?: boolean;
};

export const PLANS: Plan[] = [
  {
    name: 'Старт',
    price: '0 ₽',
    period: 'навсегда',
    text: 'Для тех, кто тренируется сам и хочет видеть прогресс.',
    features: [
      'Дневник тренировок',
      'Календарь и напоминания',
      'Одна активная программа',
      'Графики веса и активности',
    ],
    cta: 'Начать бесплатно',
    to: '/login',
  },
  {
    name: 'Тренер',
    price: '990 ₽',
    period: 'в месяц',
    text: 'Для частных тренеров, которые ведут клиентов онлайн.',
    features: [
      'До 30 активных клиентов',
      'Программы и шаблоны',
      'Чат с клиентами',
      'Аналитика по каждому клиенту',
      'Напоминания о занятиях',
    ],
    cta: 'Попробовать 14 дней',
    to: '/login',
    featured: true,
  },
  {
    name: 'Студия',
    price: '2 490 ₽',
    period: 'в месяц',
    text: 'Для студий и команд тренеров с общей базой клиентов.',
    features: [
      'Неограниченно клиентов',
      'Несколько тренеров',
      'Роли и доступы',
      'Экспорт отчётов',
      'Приоритетная поддержка',
    ],
    cta: 'Связаться с нами',
    to: '/login',
  },
];

export function PricingCards({ className }: { className?: string }) {
  return (
    <div className={cx('price-grid', className)}>
      {PLANS.map((plan) => (
        <article
          key={plan.name}
          className={cx('price-card', plan.featured && 'price-card--featured')}
        >
          {plan.featured && (
            <span className="price-card__flag">
              <Badge tone="peach">Выбор тренеров</Badge>
            </span>
          )}
          <div className="price-card__name">{plan.name}</div>
          <div className="price-card__price">
            {plan.price}
            <span className="price-card__period">/ {plan.period}</span>
          </div>
          <p className="price-card__text">{plan.text}</p>
          <ul className="price-card__list">
            {plan.features.map((feature) => (
              <li key={feature}>
                <Icon name="check" size={14} strokeWidth={2.2} />
                {feature}
              </li>
            ))}
          </ul>
          <Link
            to={plan.to}
            className={buttonClass(plan.featured ? 'primary' : 'outline', 'md', 'btn--block')}
          >
            {plan.cta}
          </Link>
        </article>
      ))}
    </div>
  );
}
