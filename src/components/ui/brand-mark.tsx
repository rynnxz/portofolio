import React from 'react';
import { cn } from '@/lib/utils';

interface BrandMarkProps {
  size?: number;
  className?: string;
}

export function BrandMark({ size = 36, className }: BrandMarkProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      width={size}
      height={size}
      fill="none"
      aria-hidden="true"
      className={cn('shrink-0 select-none', className)}
    >
      {/* Chamfered machined plate silhouette */}
      <path
        d="M10 3 H54 L61 10 V54 L54 61 H10 L3 54 V10 Z"
        fill="var(--bg-surface, #1F1F1D)"
        stroke="var(--accent-primary, #B08A48)"
        strokeWidth="2.2"
      />
      {/* Inner engraved hairline border */}
      <path
        d="M13 7 H51 L57 13 V51 L51 57 H13 L7 51 V13 Z"
        stroke="var(--accent-primary, #B08A48)"
        strokeOpacity="0.35"
        strokeWidth="1"
      />
      {/* Precision top and bottom calibration marks */}
      <line
        x1="32"
        y1="3"
        x2="32"
        y2="9"
        stroke="var(--accent-primary, #B08A48)"
        strokeWidth="1.5"
      />
      <line
        x1="32"
        y1="55"
        x2="32"
        y2="61"
        stroke="var(--accent-primary, #B08A48)"
        strokeWidth="1.5"
      />
      {/* Monogram A */}
      <path
        d="M12.5 46 L22 18 L31.5 46"
        stroke="var(--text-primary, #E8E0D0)"
        strokeWidth="3.4"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <line
        x1="16.2"
        y1="36.5"
        x2="27.8"
        y2="36.5"
        stroke="var(--accent-primary, #B08A48)"
        strokeWidth="2.6"
        strokeLinecap="square"
      />
      {/* Monogram R */}
      <path
        d="M35.5 46 V18 H44.2 C48.8 18 51.5 20.8 51.5 25.3 C51.5 29.8 48.8 32.6 44.2 32.6 H35.5"
        stroke="var(--text-primary, #E8E0D0)"
        strokeWidth="3.4"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <path
        d="M42.8 32.6 L51.5 46"
        stroke="var(--accent-primary, #B08A48)"
        strokeWidth="3.4"
        strokeLinecap="square"
      />
    </svg>
  );
}
