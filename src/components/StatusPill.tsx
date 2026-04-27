import type { ReactNode } from 'react';

type StatusPillProps = {
  children: ReactNode;
  tone?: 'open' | 'warm' | 'muted' | 'danger';
};

const toneClasses = {
  open: 'bg-emerald-500 text-white shadow-[0_8px_18px_rgba(16,185,129,0.24)]',
  warm: 'bg-transparent text-clay-600',
  muted: 'bg-stone-100 text-stone-600',
  danger: 'bg-stone-950/80 text-white shadow-[0_8px_18px_rgba(28,25,23,0.24)]',
};

export function StatusPill({ children, tone = 'muted' }: StatusPillProps) {
  return (
    <span
      className={`inline-flex h-6 items-center rounded-full px-0 text-[10px] font-semibold tracking-[0.14em] ${toneClasses[tone]}`}
    >
      {children}
    </span>
  );
}
