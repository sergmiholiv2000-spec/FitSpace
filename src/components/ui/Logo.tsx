import { cx } from '../../lib/cx';

export function Logo({ light = false, className }: { light?: boolean; className?: string }) {
  return (
    <span className={cx('logo', light && 'logo--light', className)}>
      Fit<span className="logo__space">Space</span>
    </span>
  );
}
