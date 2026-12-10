import type { CSSProperties } from 'react';
import { Snowflake, Sparkles } from 'lucide-react';

const SNOWFLAKES = [
  { left: '6%', size: 11, duration: '9.5s', delay: '0s', opacity: 0.28 },
  { left: '15%', size: 9, duration: '11.5s', delay: '1.8s', opacity: 0.2 },
  { left: '24%', size: 13, duration: '8.8s', delay: '3.2s', opacity: 0.25 },
  { left: '34%', size: 10, duration: '12s', delay: '0.7s', opacity: 0.18 },
  { left: '46%', size: 12, duration: '10.2s', delay: '2.4s', opacity: 0.24 },
  { left: '58%', size: 9, duration: '11s', delay: '4.1s', opacity: 0.2 },
  { left: '68%', size: 14, duration: '9.2s', delay: '1.1s', opacity: 0.28 },
  { left: '79%', size: 11, duration: '10.6s', delay: '2.9s', opacity: 0.22 },
  { left: '89%', size: 12, duration: '8.9s', delay: '0.4s', opacity: 0.26 },
  { left: '95%', size: 10, duration: '11.8s', delay: '3.7s', opacity: 0.18 },
];

export function DecemberSnowfall({ density = 'normal' }: { density?: 'subtle' | 'normal' }) {
  const flakes = density === 'subtle' ? SNOWFLAKES.slice(0, 6) : SNOWFLAKES;

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      {flakes.map((flake, idx) => (
        <span
          key={idx}
          className="animate-snowfall absolute -top-6 text-white"
          style={
            {
              left: flake.left,
              opacity: flake.opacity,
              '--snow-duration': flake.duration,
              '--snow-delay': flake.delay,
            } as CSSProperties
          }
        >
          <Snowflake style={{ width: flake.size, height: flake.size }} />
        </span>
      ))}
    </div>
  );
}

export function DecemberHolidayPill({
  label = 'December Holiday Express · Customs Cleared Before Dec 24',
  tone = 'gold',
}: {
  label?: string;
  tone?: 'gold' | 'crimson' | 'emerald' | 'magenta';
}) {
  const toneClass =
    tone === 'crimson'
      ? 'bg-[#991B1B] text-white border-[#FCA5A5]/30'
      : tone === 'emerald'
      ? 'bg-[#047857] text-white border-[#6EE7B7]/30'
      : tone === 'magenta'
      ? 'bg-[#D1007C] text-white border-[#F9A8D4]/40'
      : 'bg-[#FDE68A] text-[#064E3B] border-[#F59E0B]/40';

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold tracking-tight border ${toneClass}`}
    >
      <Sparkles className="w-3 h-3 shrink-0 animate-pulse-soft" aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}
