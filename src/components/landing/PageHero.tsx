import type { ReactNode } from 'react';
import { cx } from '../../lib/cx';

export type PageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  text?: string;
  actions?: ReactNode;
  visual?: ReactNode;
};

export function PageHero({ eyebrow, title, text, actions, visual }: PageHeroProps) {
  return (
    <section className="page-hero">
      <div className={cx('container page-hero__inner', !visual && 'page-hero__inner--plain')}>
        <div className="page-hero__copy">
          <span className="eyebrow">{eyebrow}</span>
          <h1 className="page-hero__title">{title}</h1>
          {text && <p className="lead">{text}</p>}
          {actions && <div className="page-hero__actions">{actions}</div>}
        </div>
        {visual && <div className="page-hero__visual">{visual}</div>}
      </div>
    </section>
  );
}
