import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2, PlayCircle } from 'lucide-react';
import { datastore } from '@/lib/datastore';
import { useDemoModal } from '@/app/providers/demoContext';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { HeroDashboardMockup } from './HeroDashboardMockup';

export function Hero() {
  const { eyebrow, heading, description, primaryCta, secondaryCta, highlights } = datastore.hero;
  const { openDemoModal } = useDemoModal();

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-b from-[#F8FAFC] via-white to-white pb-16 pt-10 sm:pb-24 sm:pt-14 lg:pb-28 lg:pt-20"
    >
      {/* Subtle architectural grid accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(37,99,235,0.09),transparent)]"
      />

      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column — Value Proposition */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-start lg:col-span-5"
          >
            <Badge variant="blue">{eyebrow}</Badge>

            <h1
              id="main-heading"
              tabIndex={-1}
              className="mt-5 text-4xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]"
            >
              {heading}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#475569] sm:text-lg">
              {description}
            </p>

            <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
              <Button
                type="button"
                variant="primary"
                size="lg"
                onClick={() => openDemoModal('Partner Marketing Platform')}
              >
                {primaryCta.label}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button href={secondaryCta.href} variant="outline" size="lg">
                <PlayCircle className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                {secondaryCta.label}
              </Button>
            </div>

            <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2.5 border-t border-slate-200/80 pt-6">
              {highlights.map((item) => (
                <li key={item} className="inline-flex items-center gap-2 text-sm font-medium text-[#142D59]">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#14B8A6]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Right Column — SaaS Analytics Console */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <HeroDashboardMockup />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
