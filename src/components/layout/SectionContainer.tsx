import type { ReactNode } from 'react';

interface SectionContainerProps {
  id?: string;
  children: ReactNode;
  className?: string;
  surface?: 'white' | 'subtle' | 'navy';
  offscreen?: boolean;
}

const surfaceClasses: Record<NonNullable<SectionContainerProps['surface']>, string> = {
  white: 'bg-white text-[#0F172A]',
  subtle: 'bg-[#F8FAFC] text-[#0F172A] border-y border-slate-200/70',
  navy: 'bg-[#142D59] text-white',
};

export function SectionContainer({
  id,
  children,
  className = '',
  surface = 'white',
  offscreen = true,
}: SectionContainerProps) {
  return (
    <section
      id={id}
      className={[
        'relative py-16 sm:py-20 lg:py-24',
        surfaceClasses[surface],
        offscreen ? 'offscreen-section' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">{children}</div>
    </section>
  );
}
