import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Logo } from '../ui/Logo';
import { Icon } from '../ui/Icon';
import { buttonClass } from '../ui/Button';
import { cx } from '../../lib/cx';

const NAV_ITEMS = [
  { to: '/', label: 'Главная', end: true },
  { to: '/trainers', label: 'Для тренеров' },
  { to: '/clients', label: 'Для клиентов' },
  { to: '/features', label: 'Возможности' },
  { to: '/pricing', label: 'Тарифы' },
];

const linkClass = ({ isActive }: { isActive: boolean }) =>
  cx('main-nav__link', isActive && 'is-active');

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  return (
    <header className={cx('site-header', scrolled && 'is-scrolled')}>
      <div className="container">
        <div className="header__bar">
          <Link to="/" aria-label="FitSpace — на главную">
            <Logo />
          </Link>

          <nav className="main-nav" aria-label="Основная навигация">
            {NAV_ITEMS.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.end} className={linkClass}>
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="header__actions">
            <Link to="/login" className={buttonClass('outline', 'sm')}>
              Войти
            </Link>
            <button
              type="button"
              className="header__burger"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
              onClick={() => setOpen((value) => !value)}
            >
              <Icon name={open ? 'close' : 'menu'} size={20} />
            </button>
          </div>
        </div>

        <div id="mobile-nav" className={cx('mobile-nav', open && 'is-open')}>
          <nav className="mobile-nav__inner" aria-label="Мобильная навигация">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  cx('mobile-nav__link', isActive && 'is-active')
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Link to="/login" className={buttonClass('outline', 'sm')}>
              Войти
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
