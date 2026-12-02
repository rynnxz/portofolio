import React from 'react';

export function MechanicalBlueprintFallback() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 flex items-center justify-center overflow-hidden opacity-30"
    >
      <svg
        viewBox="0 0 800 800"
        width="800"
        height="800"
        className="h-[70vmin] w-[70vmin] max-w-full"
        fill="none"
      >
        <circle
          cx="400"
          cy="400"
          r="330"
          stroke="var(--border-machined, #77766F)"
          strokeWidth="1.2"
          strokeDasharray="6 8"
        />
        <circle
          cx="400"
          cy="400"
          r="225"
          stroke="var(--accent-primary, #B08A48)"
          strokeOpacity="0.65"
          strokeWidth="1.5"
        />
        <circle
          cx="400"
          cy="400"
          r="118"
          stroke="var(--accent-copper, #75452E)"
          strokeOpacity="0.65"
          strokeWidth="1.8"
        />
        <circle
          cx="400"
          cy="400"
          r="26"
          fill="var(--accent-primary, #B08A48)"
          fillOpacity="0.18"
          stroke="var(--accent-primary, #B08A48)"
          strokeWidth="1.5"
        />
        <line
          x1="70"
          y1="400"
          x2="730"
          y2="400"
          stroke="var(--border-machined, #77766F)"
          strokeOpacity="0.3"
        />
        <line
          x1="400"
          y1="70"
          x2="400"
          y2="730"
          stroke="var(--border-machined, #77766F)"
          strokeOpacity="0.3"
        />
      </svg>
    </div>
  );
}
