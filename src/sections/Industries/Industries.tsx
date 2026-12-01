import {
  ArrowUpRight,
  Cloud,
  Landmark,
  Plane,
  Radio,
  ShoppingBag,
  TrendingUp,
  type LucideIcon,
} from 'lucide-react';
import { datastore } from '@/lib/datastore';
import { SectionContainer } from '@/components/layout/SectionContainer';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Reveal } from '@/components/animations/Reveal';
import type { IndustryIconName } from '@/types/datastore';

const industryIcons: Record<IndustryIconName, LucideIcon> = {
  'shopping-bag': ShoppingBag,
  'trending-up': TrendingUp,
  landmark: Landmark,
  plane: Plane,
  radio: Radio,
  cloud: Cloud,
};

export function Industries() {
  const { eyebrow, heading, description, items } = datastore.industries;

  return (
    <SectionContainer id="industries" surface="white">
      <Reveal>
        <SectionHeader eyebrow={eyebrow} heading={heading} description={description} />
      </Reveal>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((industry, index) => {
          const Icon = industryIcons[industry.icon];
          return (
            <Reveal key={industry.id} delay={index * 0.05}>
              <Card interactive className="flex h-full flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#DBEAFE] text-[#2563EB]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="rounded-full bg-[#F8FAFC] px-3 py-1 font-mono text-[11px] font-medium text-[#142D59] border border-slate-200/80">
                      {industry.highlight}
                    </span>
                  </div>

                  <h3 className="mt-5 text-xl font-bold text-[#0F172A]">{industry.name}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                    {industry.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-slate-100 pt-4">
                  <a
                    href={industry.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] transition-colors hover:text-[#142D59]"
                  >
                    Explore {industry.name} Solutions
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </Card>
            </Reveal>
          );
        })}
      </div>
    </SectionContainer>
  );
}
