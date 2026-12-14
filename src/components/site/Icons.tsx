type IconProps = { className?: string };

const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  viewBox: '0 0 24 24',
  'aria-hidden': true,
};

/** Rakit Works mark: three slanted planks lashed by one diagonal. */
export function LogoMark({ className = 'w-7 h-7', fg = 'rgb(var(--cal-900))', cut = 'rgb(var(--cal-100))' }: IconProps & { fg?: string; cut?: string }) {
  return (
    <svg className={`shrink-0 ${className}`} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M5 6H25L22 10.5H2L5 6Z" fill={fg} />
      <path d="M7.5 13.75H27.5L24.5 18.25H4.5L7.5 13.75Z" fill={fg} />
      <path d="M10 21.5H30L27 26H7L10 21.5Z" fill={fg} />
      <path d="M19.5 3.5L23.5 3.5L12.5 28.5L8.5 28.5L19.5 3.5Z" fill={fg} stroke={cut} strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}

export function MenuIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg className={className} {...stroke} strokeWidth={2}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

export function CloseIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg className={className} {...stroke} strokeWidth={2}>
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

export function BoxIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg className={className} {...stroke}>
      <path d="M3 7h18M5 7v11a2 2 0 002 2h10a2 2 0 002-2V7M9 11h6M9 15h4" />
    </svg>
  );
}

export function QrIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg className={className} {...stroke}>
      <path d="M4 4h5v5H4V4zm11 0h5v5h-5V4zM4 15h5v5H4v-5zm11 4h2v-2h-2v2zm3-4h2v5h-5v-2h3v-3z" />
    </svg>
  );
}

export function LinesIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg className={className} {...stroke}>
      <path d="M4 6h16M4 12h10M4 18h14" />
    </svg>
  );
}

export function TerminalIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg className={className} {...stroke}>
      <path d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  );
}

export function StoreIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg className={className} {...stroke}>
      <path d="M3 9l1.5-4.5h15L21 9M4 9v10a1 1 0 001 1h14a1 1 0 001-1V9M9 20v-6h6v6" />
    </svg>
  );
}

export function ClockIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg className={className} {...stroke}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

export function VideoIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg className={className} {...stroke}>
      <path d="M15 10l4.55-2.28A1 1 0 0121 8.62v6.76a1 1 0 01-1.45.9L15 14M4 8h9a2 2 0 012 2v4a2 2 0 01-2 2H4a2 2 0 01-2-2v-4a2 2 0 012-2z" />
    </svg>
  );
}

export function GlobeIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg className={className} {...stroke} strokeWidth={2}>
      <circle cx="12" cy="12" r="9" />
      <path d="M2 12h20M12 3a14 14 0 010 18M12 3a14 14 0 000 18" />
    </svg>
  );
}

export function CheckIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg className={className} {...stroke} strokeWidth={2.2}>
      <path d="M5 13l4 4L19 7" />
    </svg>
  );
}

export function ChevronIcon({ className = 'w-4 h-4', dir = 'right' }: IconProps & { dir?: 'left' | 'right' }) {
  return (
    <svg className={className} {...stroke} strokeWidth={2}>
      <path d={dir === 'left' ? 'M15 6l-6 6 6 6' : 'M9 6l6 6-6 6'} />
    </svg>
  );
}

export function LinkedInIcon({ className = 'w-3.5 h-3.5' }: IconProps) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}
