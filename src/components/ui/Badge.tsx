import type { ReactNode } from 'react';
import { cx } from '../../lib/cx';

export type BadgeTone = 'sage' | 'peach' | 'sky' | 'neutral' | 'outline';

export type BadgeProps = {
  tone?: BadgeTone;
  children: ReactNode;
  className?: string;
};

export function Badge({ tone = 'sage', children, className }: BadgeProps) {
  return (
    <span className={cx('badge', tone !== 'sage' && `badge--${tone}`, className)}>{children}</span>
  );
}
