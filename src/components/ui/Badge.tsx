import type { ReactNode } from 'react';

interface BadgeProps {
  children: ReactNode;
  variant?: 'blue' | 'teal' | 'navy' | 'neutral';
  className?: string;
}

const badgeVariants: Record<NonNullable<BadgeProps['variant']>, string> = {
  blue: 'bg-[#DBEAFE] text-[#142D59] border-[#BFDBFE]',
  teal: 'bg-teal-50 text-teal-800 border-teal-200',
  navy: 'bg-[#142D59] text-white border-[#1E3A6E]',
  neutral: 'bg-slate-100 text-slate-700 border-slate-200',
};

export function Badge({ children, variant = 'blue', className = '' }: BadgeProps) {
  return (
    <span
      className={`enterprise-pill inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] font-medium tracking-wider uppercase ${badgeVariants[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
