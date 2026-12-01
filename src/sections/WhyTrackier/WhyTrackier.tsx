import {
  Activity,
  ArrowUpRight,
  PlugZap,
  ShieldAlert,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Target,
  type LucideIcon,
} from 'lucide-react';
import { datastore } from '@/lib/datastore';
import { SectionContainer } from '@/components/layout/SectionContainer';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Reveal } from '@/components/animations/Reveal';
import type { BenefitIconName } from '@/types/datastore';

const benefitIcons: Record<BenefitIconName, LucideIcon> = {
  target: Target,
  activity: Activity,
  'sliders-horizontal': SlidersHorizontal,
  'shield-alert': ShieldAlert,
  'plug-zap': PlugZap,
  sparkles: Sparkles,
};

export function WhyTrackier() {
  const { eyebrow, heading, description, items, complianceBanner } = datastore.benefits;

  return (
    <SectionContainer id="why-trackier" surface="subtle">
      <Reveal>
        <SectionHeader eyebrow={eyebrow} heading={heading} description={description} />
      </Reveal>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((benefit, index) => {
          const Icon = benefitIcons[benefit.icon];
          return (
            <Reveal key={benefit.id} delay={index * 0.05}>
              <Card className="h-full p-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#142D59] text-white">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-[#0F172A]">{benefit.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                  {benefit.description}
                </p>
              </Card>
            </Reveal>
          );
        })}
      </div>

      {/* Verified Compliance & Security Bar */}
      <Reveal delay={0.15} className="mt-10">
        <div className="flex flex-col items-start justify-between gap-5 rounded-2xl border border-blue-900/15 bg-[#142D59] p-6 text-white sm:flex-row sm:items-center sm:px-8">
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#2563EB] text-white">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-base font-bold sm:text-lg">{complianceBanner.title}</h3>
              <ul className="mt-2 flex flex-wrap gap-2">
                {complianceBanner.badges.map((badge) => (
                  <li
                    key={badge}
                    className="rounded-full border border-white/15 bg-white/10 px-3 py-1 font-mono text-xs text-blue-100"
                  >
                    {badge}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <a
            href={complianceBanner.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-[#142D59] transition-colors hover:bg-[#DBEAFE]"
          >
            Security Overview
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </Reveal>
    </SectionContainer>
  );
}
