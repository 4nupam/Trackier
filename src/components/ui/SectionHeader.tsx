import { Badge } from '@/components/ui/Badge';

interface SectionHeaderProps {
  eyebrow: string;
  heading: string;
  description?: string;
  align?: 'left' | 'center';
  dark?: boolean;
}

export function SectionHeader({
  eyebrow,
  heading,
  description,
  align = 'center',
  dark = false,
}: SectionHeaderProps) {
  const alignClass = align === 'center' ? 'mx-auto text-center items-center' : 'text-left items-start';

  return (
    <div className={`flex max-w-3xl flex-col gap-3.5 ${alignClass}`}>
      <Badge variant={dark ? 'navy' : 'blue'}>{eyebrow}</Badge>
      <h2
        className={`text-3xl font-bold tracking-tight sm:text-4xl lg:text-[2.625rem] lg:leading-[1.15] ${
          dark ? 'text-white' : 'text-[#0F172A]'
        }`}
      >
        {heading}
      </h2>
      {description ? (
        <p className={`text-base leading-relaxed sm:text-lg ${dark ? 'text-blue-100/85' : 'text-[#475569]'}`}>
          {description}
        </p>
      ) : null}
    </div>
  );
}
