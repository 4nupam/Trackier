import { useId, useState, type KeyboardEvent } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Layers,
  ShieldCheck,
  Wallet,
  Workflow,
  type LucideIcon,
} from 'lucide-react';
import { datastore } from '@/lib/datastore';
import { useDemoModal } from '@/app/providers/demoContext';
import { SectionContainer } from '@/components/layout/SectionContainer';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Reveal } from '@/components/animations/Reveal';
import { FeatureVisualPanel } from './FeatureVisualPanel';
import type { FeatureIconName } from '@/types/datastore';

const iconMap: Record<FeatureIconName, LucideIcon> = {
  layers: Layers,
  'bar-chart-3': BarChart3,
  wallet: Wallet,
  workflow: Workflow,
  'shield-check': ShieldCheck,
};

export function PlatformFeatures() {
  const { eyebrow, heading, description, items } = datastore.features;
  const baseId = useId();
  const [selectedId, setSelectedId] = useState<string>(items[0]?.id ?? 'campaign-management');
  const { openDemoModal } = useDemoModal();

  const activeFeature = items.find((item) => item.id === selectedId) ?? items[0];
  if (!activeFeature) return null;
  const ActiveIcon = iconMap[activeFeature.icon];

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number): void => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      const next = items[(index + 1) % items.length];
      if (next) setSelectedId(next.id);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      const prev = items[(index - 1 + items.length) % items.length];
      if (prev) setSelectedId(prev.id);
    }
  };

  return (
    <SectionContainer id="platform" surface="white">
      <Reveal>
        <SectionHeader eyebrow={eyebrow} heading={heading} description={description} />
      </Reveal>

      {/* Interactive Feature Selector Tabs (Desktop & Tablet) */}
      <Reveal delay={0.08} className="mt-10">
        <div
          role="tablist"
          aria-label="Trackier Platform Capabilities"
          className="flex gap-2 overflow-x-auto pb-2 sm:flex-wrap sm:justify-center sm:overflow-visible sm:pb-0"
        >
          {items.map((feature, index) => {
            const Icon = iconMap[feature.icon];
            const isSelected = feature.id === activeFeature.id;
            return (
              <button
                key={feature.id}
                id={`${baseId}-tab-${feature.id}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`${baseId}-panel`}
                tabIndex={isSelected ? 0 : -1}
                onKeyDown={(e) => handleTabKeyDown(e, index)}
                onClick={() => setSelectedId(feature.id)}
                className={[
                  'inline-flex shrink-0 items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-all cursor-pointer',
                  isSelected
                    ? 'border-[#2563EB] bg-[#2563EB] text-white shadow-sm shadow-blue-600/20'
                    : 'border-slate-200 bg-white text-[#475569] hover:border-[#2563EB]/40 hover:text-[#142D59]',
                ].join(' ')}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                <span>{feature.title}</span>
              </button>
            );
          })}
        </div>
      </Reveal>

      {/* Active Feature Showcase Panel */}
      <motion.div
        id={`${baseId}-panel`}
        role="tabpanel"
        aria-labelledby={`${baseId}-tab-${activeFeature.id}`}
        key={activeFeature.id}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28, ease: 'easeOut' }}
        className="mt-8"
      >
        <Card className="overflow-hidden p-6 sm:p-8 lg:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#DBEAFE] text-[#2563EB]">
                <ActiveIcon className="h-5 w-5" aria-hidden="true" />
              </div>

              <h3 className="mt-4 text-2xl font-bold text-[#0F172A] sm:text-3xl">
                {activeFeature.title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-[#475569]">
                {activeFeature.summary}
              </p>

              <ul className="mt-6 space-y-3.5">
                {activeFeature.capabilities.map((cap) => (
                  <li key={cap.title} className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#14B8A6]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-sm font-semibold text-[#0F172A]">{cap.title}</p>
                      <p className="text-sm text-[#475569]">{cap.description}</p>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <Button
                  type="button"
                  variant="secondary"
                  size="md"
                  onClick={() => openDemoModal(activeFeature.title)}
                >
                  See {activeFeature.shortLabel} in Action
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <span className="font-mono text-xs text-[#475569]">
                  {activeFeature.previewMetric.label}:{' '}
                  <strong className="text-[#142D59]">{activeFeature.previewMetric.value}</strong>
                </span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <FeatureVisualPanel feature={activeFeature} />
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Complete 5-Card Summary Grid */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {items.map((item) => {
          const Icon = iconMap[item.icon];
          const isCurrent = item.id === activeFeature.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedId(item.id)}
              className={[
                'group flex flex-col items-start rounded-2xl border p-4 text-left transition-all cursor-pointer',
                isCurrent
                  ? 'border-[#2563EB]/60 bg-[#F8FAFC] shadow-sm'
                  : 'border-slate-200/85 bg-white hover:-translate-y-0.5 hover:border-[#2563EB]/40',
              ].join(' ')}
            >
              <div
                className={[
                  'flex h-9 w-9 items-center justify-center rounded-lg transition-colors',
                  isCurrent
                    ? 'bg-[#2563EB] text-white'
                    : 'bg-[#DBEAFE] text-[#2563EB] group-hover:bg-[#2563EB] group-hover:text-white',
                ].join(' ')}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
              </div>
              <p className="mt-3 font-display text-sm font-bold text-[#0F172A]">{item.title}</p>
              <p className="mt-1 font-mono text-[11px] text-[#475569]">
                {item.previewMetric.status}
              </p>
            </button>
          );
        })}
      </div>
    </SectionContainer>
  );
}
