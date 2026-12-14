import { Link } from 'react-router-dom';
import { Logo } from '../ui/Logo';
import { Icon } from '../ui/Icon';

const COLUMNS = [
  {
    title: 'Продукт',
    links: [
      { label: 'Возможности', to: '/features' },
      { label: 'Для тренеров', to: '/trainers' },
      { label: 'Для клиентов', to: '/clients' },
      { label: 'Тарифы', to: '/pricing' },
    ],
  },
  {
    title: 'Компания',
    links: [
      { label: 'О нас', to: '/' },
      { label: 'Блог', to: '/' },
      { label: 'Вакансии', to: '/' },
      { label: 'Контакты', to: '/login' },
    ],
  },
  {
    title: 'Поддержка',
    links: [
      { label: 'Помощь', to: '/' },
      { label: 'Вход в кабинет', to: '/login' },
      { label: 'Кабинет тренера', to: '/dashboard/trainer' },
      { label: 'Дневник клиента', to: '/dashboard/client' },
    ],
  },
];

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__about">
            <Link to="/" aria-label="FitSpace — на главную">
              <Logo />
            </Link>
            <p className="footer__text">
              Платформа для учёта тренировок: программы, расписание и прогресс в одном
              спокойном пространстве.
            </p>
            <div className="footer__social">
              <a href="mailto:hello@fitspace.ru" aria-label="Написать на почту">
                <Icon name="send" size={16} />
              </a>
              <a href="tel:+78005553535" aria-label="Позвонить в FitSpace">
                <Icon name="message" size={16} />
              </a>
              <a href="mailto:hello@fitspace.ru" aria-label="Поддержка FitSpace">
                <Icon name="heart" size={16} />
              </a>
            </div>
          </div>

          {COLUMNS.map((column) => (
            <div key={column.title}>
              <div className="footer__col-title">{column.title}</div>
              <ul className="footer__list">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link className="footer__link" to={link.to}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="footer__bottom">
          <span>© FitSpace, 2026. Твой фитнес, твой темп.</span>
          <span>Сделано с заботой о теле и расписании</span>
        </div>
      </div>
    </footer>
  );
}
