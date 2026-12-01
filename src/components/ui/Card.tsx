import type { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  interactive?: boolean;
}

export function Card({ children, className = '', interactive = false }: CardProps) {
  return (
    <div
      className={[
        'enterprise-card rounded-2xl border border-slate-200/90 bg-white shadow-[0_1px_3px_rgba(15,23,42,0.04),0_8px_24px_-12px_rgba(20,45,89,0.08)]',
        interactive
          ? 'transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2563EB]/35 hover:shadow-[0_12px_32px_-12px_rgba(37,99,235,0.16)]'
          : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {children}
    </div>
  );
}
