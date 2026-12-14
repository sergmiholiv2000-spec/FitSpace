import { cx } from '../../lib/cx';

export type AvatarTone = 'sage' | 'peach' | 'sky' | 'sand';

export type AvatarProps = {
  name: string;
  src?: string;
  tone?: AvatarTone;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
};

export function initialsOf(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

export function Avatar({ name, src, tone = 'sage', size = 'md', className }: AvatarProps) {
  return (
    <span
      className={cx(
        'avatar',
        tone !== 'sage' && `avatar--${tone}`,
        size !== 'md' && `avatar--${size}`,
        className,
      )}
      title={name}
      aria-hidden={src ? undefined : true}
    >
      {src ? <img src={src} alt={name} loading="lazy" /> : initialsOf(name)}
    </span>
  );
}
