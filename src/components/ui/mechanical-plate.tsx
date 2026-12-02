'use client';

import React from 'react';
import { cn } from '@/lib/utils';

interface MechanicalPlateProps extends React.HTMLAttributes<HTMLDivElement> {
  serialCode?: string;
  label?: string;
  variant?: 'default' | 'elevated' | 'brass' | 'copper';
  showBolts?: boolean;
  as?: 'div' | 'article' | 'section' | 'aside';
  staggerIndex?: number;
  enableTilt?: boolean;
}

export function MechanicalPlate({
  serialCode,
  label,
  variant = 'default',
  showBolts = true,
  as: Component = 'div',
  className,
  children,
  ...props
}: MechanicalPlateProps) {
  const variantStyles = {
    default: 'bg-surface/95 border-[var(--border-subtle)] hover:border-[var(--border-machined)]',
    elevated: 'bg-plate/95 border-steel/60 shadow-plate hover:border-gold/70',
    brass: 'bg-surface/95 border-gold/75 shadow-brass hover:border-gold',
    copper: 'bg-surface/95 border-copper/80 hover:border-copper-bright',
  };

  const Tag = Component as React.ElementType;

  return (
    <Tag
      className={cn(
        'group/plate relative rounded-machined border transition-colors duration-200',
        variantStyles[variant],
        className
      )}
      {...props}
    >
      {/* Top machined brass hairline accent */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-gold/80 via-gold/30 to-transparent opacity-70 transition-opacity duration-200 group-hover/plate:opacity-100"
      />

      {/* Corner slotted bolts (identity motif from DESIGN.md) */}
      {showBolts && (
        <>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-2 top-2 flex h-2 w-2 items-center justify-center rounded-full border border-steel/70 bg-background"
          >
            <span className="h-[1px] w-1.5 bg-steel/70" />
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-2 top-2 flex h-2 w-2 items-center justify-center rounded-full border border-steel/70 bg-background"
          >
            <span className="h-[1px] w-1.5 bg-steel/70" />
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-2 left-2 flex h-2 w-2 items-center justify-center rounded-full border border-steel/70 bg-background"
          >
            <span className="h-[1px] w-1.5 bg-steel/70" />
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-2 right-2 flex h-2 w-2 items-center justify-center rounded-full border border-steel/70 bg-background"
          >
            <span className="h-[1px] w-1.5 bg-steel/70" />
          </span>
        </>
      )}

      {(serialCode || label) && (
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] px-4 py-2 font-mono text-[11px] tracking-wider text-muted sm:px-5 sm:py-2.5">
          {serialCode ? (
            <span className="truncate font-medium text-gold">{serialCode}</span>
          ) : (
            <span />
          )}
          {label ? <span className="truncate">{label}</span> : null}
        </div>
      )}

      <div className="relative z-10">{children}</div>
    </Tag>
  );
}
