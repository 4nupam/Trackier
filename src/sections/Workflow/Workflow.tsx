import { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Crosshair,
  Landmark,
  LineChart,
  Megaphone,
  Users,
  type LucideIcon,
} from 'lucide-react';
import { datastore } from '@/lib/datastore';
import { SectionContainer } from '@/components/layout/SectionContainer';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Reveal } from '@/components/animations/Reveal';
import type { WorkflowIconName } from '@/types/datastore';

const workflowIcons: Record<WorkflowIconName, LucideIcon> = {
  'building-2': Building2,
  megaphone: Megaphone,
  users: Users,
  crosshair: Crosshair,
  'check-circle-2': CheckCircle2,
  'line-chart': LineChart,
  landmark: Landmark,
};

export function WorkflowSection() {
  const { eyebrow, heading, description, stages } = datastore.workflow;
  const [activeIndex, setActiveIndex] = useState(0);
  const currentStage = stages[activeIndex] ?? stages[0];
  if (!currentStage) return null;
  const CurrentIcon = workflowIcons[currentStage.icon];

  return (
    <SectionContainer id="workflow" surface="subtle">
      <Reveal>
        <SectionHeader eyebrow={eyebrow} heading={heading} description={description} />
      </Reveal>

      {/* 7-Stage Pipeline Nodes */}
      <Reveal delay={0.1} className="mt-12">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-7">
          {stages.map((stage, idx) => {
            const Icon = workflowIcons[stage.icon];
            const active = idx === activeIndex;
            return (
              <div key={stage.id} className="relative flex items-stretch">
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-current={active ? 'step' : undefined}
                  className={[
                    'flex w-full flex-col items-start rounded-2xl border p-4 text-left transition-all cursor-pointer',
                    active
                      ? 'border-[#2563EB] bg-[#142D59] text-white shadow-lg shadow-blue-950/15'
                      : 'border-slate-200 bg-white text-[#0F172A] hover:border-[#2563EB]/45 hover:-translate-y-0.5',
                  ].join(' ')}
                >
                  <div className="flex w-full items-center justify-between">
                    <span
                      className={`font-mono text-[11px] font-semibold ${
                        active ? 'text-[#60A5FA]' : 'text-[#2563EB]'
                      }`}
                    >
                      {stage.step}
                    </span>
                    <div
                      className={`flex h-8 w-8 items-center justify-center rounded-lg ${
                        active ? 'bg-[#2563EB] text-white' : 'bg-[#DBEAFE] text-[#142D59]'
                      }`}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                  </div>
                  <p className="mt-3 font-display text-sm font-bold">{stage.label}</p>
                  <p
                    className={`mt-1 truncate font-mono text-[10px] ${
                      active ? 'text-blue-200' : 'text-slate-500'
                    }`}
                  >
                    {stage.technicalTag}
                  </p>
                </button>

                {idx < stages.length - 1 ? (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-2.5 top-1/2 z-10 hidden -translate-y-1/2 rounded-full border border-slate-200 bg-white p-0.5 text-[#2563EB] lg:flex"
                  >
                    <ArrowRight className="h-3 w-3" />
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </Reveal>

      {/* Active Stage Inspection Card */}
      <motion.div
        key={currentStage.id}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="mt-6 rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm sm:p-7"
      >
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#142D59] text-white">
              <CurrentIcon className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-mono text-xs font-semibold text-[#2563EB]">
                  STAGE {currentStage.step}
                </span>
                <span className="rounded-md bg-[#F8FAFC] px-2 py-0.5 font-mono text-[11px] text-[#475569] border border-slate-200">
                  {currentStage.technicalTag}
                </span>
              </div>
              <h3 className="mt-1 text-xl font-bold text-[#0F172A]">{currentStage.label}</h3>
              <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[#475569] sm:text-base">
                {currentStage.summary}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveIndex((prev) => (prev > 0 ? prev - 1 : stages.length - 1))}
              className="rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold text-[#0F172A] transition-colors hover:bg-slate-50 cursor-pointer"
            >
              Previous
            </button>
            <button
              type="button"
              onClick={() => setActiveIndex((prev) => (prev < stages.length - 1 ? prev + 1 : 0))}
              className="rounded-xl bg-[#2563EB] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8] cursor-pointer"
            >
              Next Stage
            </button>
          </div>
        </div>
      </motion.div>
    </SectionContainer>
  );
}
