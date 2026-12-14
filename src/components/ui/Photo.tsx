import { useState } from 'react';
import type { ReactNode } from 'react';
import { cx } from '../../lib/cx';

export type PhotoTone = 'sage' | 'peach' | 'sky';

export type PhotoProps = {
  src: string;
  alt: string;
  tone?: PhotoTone;
  className?: string;
  position?: string;
  /** Decorative botanical branch drawn behind the photo. */
  leaf?: boolean;
  children?: ReactNode;
};

/**
 * Duotone photo block: the image is desaturated and multiplied over a pastel
 * panel, so any photo lands inside the FitSpace palette. If the image cannot be
 * loaded the gradient panel stays as an intentional placeholder.
 */
export function Photo({
  src,
  alt,
  tone = 'sage',
  className,
  position,
  leaf = false,
  children,
}: PhotoProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={cx('photo', tone !== 'sage' && `photo--${tone}`, className)}>
      {!failed && (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setFailed(true)}
          style={position ? { objectPosition: position } : undefined}
        />
      )}
      <div className="photo__grain" />
      {leaf && <LeafBranch className="photo__leaf" />}
      {children}
    </div>
  );
}

export function LeafBranch({ className }: { className?: string }) {
  return (
    <svg
      className={cx('leaf-branch', className)}
      viewBox="0 0 100 132"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M52 130c0-28-2-54-16-82"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M52 110c-13 4-22-3-23-16 13-2 22 5 23 16Z"
        fill="currentColor"
        fillOpacity="0.35"
      />
      <path
        d="M50 96c11 2 18-5 19-16-11-2-18 5-19 16Z"
        fill="currentColor"
        fillOpacity="0.28"
      />
      <path
        d="M46 82c-11 2-18-5-18-16 11-2 18 5 18 16Z"
        fill="currentColor"
        fillOpacity="0.4"
      />
      <path
        d="M43 67c10 2 16-4 17-14-10-2-16 4-17 14Z"
        fill="currentColor"
        fillOpacity="0.3"
      />
      <path
        d="M38 52c-9 1-14-5-14-13 9-1 14 5 14 13Z"
        fill="currentColor"
        fillOpacity="0.4"
      />
      <path
        d="M34 39c8 1 12-4 12-11-8-1-12 4-12 11Z"
        fill="currentColor"
        fillOpacity="0.28"
      />
    </svg>
  );
}
