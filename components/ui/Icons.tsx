// Shared icon set — single source of truth for all UI icons.
// Replaces emoji glyphs (which render inconsistently across OS/keyboards)
// with crisp, theme-colored inline SVGs. Import from here everywhere.

import type { SVGProps } from "react";

export type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function base({ size = 18, ...props }: IconProps) {
  return {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    ...props,
  };
}

export function GlobeIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a13 13 0 0 1 0 18M12 3a13 13 0 0 0 0 18" />
    </svg>
  );
}

export function GlobeAfricaIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="12" cy="12" r="9" />
      <path d="M9 3.5C7.5 6 8.5 8 7 10s-1 4 1 5.5 2 3 1 5" />
      <path d="M14 3.2c1.6 1.3 1 3.3 2.3 4.3 1.6 1.2 2.4 3 1.2 5-1 1.7.2 3-.5 5" />
    </svg>
  );
}

export function ForexIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M7 7h11l-3-3M17 17H6l3 3" />
    </svg>
  );
}

export function RobotIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <rect x="4" y="9" width="16" height="11" rx="2.5" />
      <path d="M12 9V5M9.5 5h5" />
      <circle cx="9" cy="14.5" r="1.3" fill="currentColor" stroke="none" />
      <circle cx="15" cy="14.5" r="1.3" fill="currentColor" stroke="none" />
      <path d="M9 18h6" />
    </svg>
  );
}

export function SearchIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="11" cy="11" r="7" />
      <path d="M21 21l-4.3-4.3" />
    </svg>
  );
}

export function BriefcaseIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <rect x="3" y="8" width="18" height="12" rx="2" />
      <path d="M8 8V6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18" />
    </svg>
  );
}

export function ChartIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M4 20V10M11 20V4M18 20v-7" />
      <path d="M3 20h18" />
    </svg>
  );
}

export function BoltIcon(props: IconProps) {
  return (
    <svg {...base(props)} fill="currentColor" stroke="none">
      <path d="M13 2 4 14h6l-1 8 9-12h-6l1-8z" />
    </svg>
  );
}

export function LockIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <rect x="5" y="11" width="14" height="9" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </svg>
  );
}

export function PinIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 21s7-7.2 7-12a7 7 0 1 0-14 0c0 4.8 7 12 7 12z" />
      <circle cx="12" cy="9" r="2.3" />
    </svg>
  );
}

export function MailIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <rect x="3" y="5" width="18" height="14" rx="2.2" />
      <path d="M4 7l8 6 8-6" />
    </svg>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M5 13l4.5 4.5L19 7" />
    </svg>
  );
}

export function StarIcon(props: IconProps) {
  return (
    <svg {...base(props)} fill="currentColor" stroke="none">
      <path d="M12 2.5l2.9 6 6.6.7-5 4.5 1.4 6.5L12 16.9 6.1 20.2 7.5 13.7l-5-4.5 6.6-.7L12 2.5z" />
    </svg>
  );
}

export function RadarIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <path d="M12 12 18 7" />
    </svg>
  );
}

export function BrainIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M9 4.5a3 3 0 0 0-3 3c-1.2.3-2 1.5-2 2.8 0 1 .5 1.9 1.3 2.4-.5.6-.8 1.4-.8 2.2 0 1.7 1.3 3 3 3.1.2 1 1.1 1.7 2.1 1.7H11V4.8A3 3 0 0 0 9 4.5z" />
      <path d="M15 4.5a3 3 0 0 1 3 3c1.2.3 2 1.5 2 2.8 0 1-.5 1.9-1.3 2.4.5.6.8 1.4.8 2.2 0 1.7-1.3 3-3 3.1-.2 1-1.1 1.7-2.1 1.7H13V4.8a3 3 0 0 1 2-.3z" />
    </svg>
  );
}

export function WarningIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 3.5 21.5 20H2.5L12 3.5z" />
      <path d="M12 10v4M12 17h.01" />
    </svg>
  );
}

export function CoinIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="12" cy="12" r="9" />
      <path d="M9.5 9.5a2.5 2 0 0 1 2.5-1.6c1.4 0 2.5.9 2.5 2s-1.1 1.7-2.5 2-2.5 1-2.5 2.1 1.1 2 2.5 2a2.5 2 0 0 0 2.5-1.6M12 6.5v1.2M12 16.3v1.2" />
    </svg>
  );
}
