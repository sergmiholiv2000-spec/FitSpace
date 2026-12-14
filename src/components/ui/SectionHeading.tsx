import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from './Icon';

export type SectionHeadingProps = {
  eyebrow?: string;
  title: ReactNode;
  text?: string;
  link?: { to: string; label: string };
};

export function SectionHeading({ eyebrow, title, text, link }: SectionHeadingProps) {
  return (
    <div className="section-head">
      <div className="section-head__text">
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h2 className="h2">{title}</h2>
        {text && <p className="lead">{text}</p>}
      </div>
      {link && (
        <Link className="section-head__link" to={link.to}>
          {link.label}
          <Icon name="arrowRight" size={16} />
        </Link>
      )}
    </div>
  );
}
