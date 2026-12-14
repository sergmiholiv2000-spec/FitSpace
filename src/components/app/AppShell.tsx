import { useState } from 'react';
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Logo } from '../ui/Logo';
import { Avatar } from '../ui/Avatar';
import type { AvatarTone } from '../ui/Avatar';
import { Icon } from '../ui/Icon';
import type { IconName } from '../ui/Icon';
import { cx } from '../../lib/cx';

export type AppNavItem = {
  id: string;
  label: string;
  icon: IconName;
  count?: number;
};

export type AppShellProps = {
  title: string;
  subtitle?: string;
  role: string;
  userName: string;
  avatarTone?: AvatarTone;
  nav: AppNavItem[];
  activeId?: string;
  topActions?: ReactNode;
  children: ReactNode;
};

export function AppShell({
  title,
  subtitle,
  role,
  userName,
  avatarTone = 'sage',
  nav,
  activeId,
  topActions,
  children,
}: AppShellProps) {
  const [active, setActive] = useState(activeId ?? nav[0]?.id ?? '');

  const select = (id: string) => {
    setActive(id);
    const target = document.getElementById(id);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="app-page">
      <div className="shell">
        <aside className="shell__sidebar">
          <div className="shell__brand">
            <Link to="/" aria-label="FitSpace — на главную">
              <Logo />
            </Link>
          </div>

          <nav className="shell__nav" aria-label="Разделы кабинета">
            <span className="shell__nav-label">Кабинет</span>
            {nav.map((item) => {
              const isActive = active === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={cx('nav-item', isActive && 'is-active')}
                  aria-current={isActive ? 'true' : undefined}
                  onClick={() => select(item.id)}
                >
                  <span className="nav-item__icon">
                    <Icon name={item.icon} size={16} />
                  </span>
                  {item.label}
                  {item.count !== undefined && (
                    <span className="nav-item__count">{item.count}</span>
                  )}
                </button>
              );
            })}
          </nav>

          <div className="shell__side-foot">
            <div className="side-user">
              <Avatar name={userName} tone={avatarTone} size="sm" />
              <div style={{ minWidth: 0 }}>
                <div className="side-user__name">{userName}</div>
                <div className="side-user__role">{role}</div>
              </div>
            </div>
            <Link to="/" className="nav-item" style={{ padding: '6px 10px' }}>
              <span className="nav-item__icon">
                <Icon name="logout" size={15} />
              </span>
              Выйти
            </Link>
          </div>
        </aside>

        <div className="shell__main">
          <header className="shell__topbar">
            <div>
              <h1 className="shell__title">{title}</h1>
              {subtitle && <div className="shell__subtitle">{subtitle}</div>}
            </div>
            <div className="shell__top-actions">
              {topActions}
              <button type="button" className="icon-btn" aria-label="Уведомления">
                <Icon name="bell" size={17} />
                <span className="icon-btn__dot" />
              </button>
              <Avatar name={userName} tone={avatarTone} size="sm" />
            </div>
          </header>

          <div className="shell__content">{children}</div>
        </div>
      </div>
    </div>
  );
}
