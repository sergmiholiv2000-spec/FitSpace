import { cx } from '../../lib/cx';

export type ProgressTone = 'sage' | 'peach' | 'sky';

export type ProgressBarProps = {
  value: number;
  tone?: ProgressTone;
  label?: string;
  className?: string;
};

export function ProgressBar({ value, tone = 'sage', label, className }: ProgressBarProps) {
  const clamped = Math.min(100, Math.max(0, Math.round(value)));

  return (
    <div
      className={cx('progress', tone !== 'sage' && `progress--${tone}`, className)}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={clamped}
      aria-label={label}
    >
      <div className="progress__fill" style={{ width: `${clamped}%` }} />
    </div>
  );
}
