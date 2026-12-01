import { ArrowRight, CheckCircle2, ExternalLink } from 'lucide-react';
import { datastore } from '@/lib/datastore';
import { useDemoModal } from '@/app/providers/demoContext';
import { SectionContainer } from '@/components/layout/SectionContainer';
import { Button } from '@/components/ui/Button';
import { Reveal } from '@/components/animations/Reveal';

export function CTA() {
  const { eyebrow, heading, description, primaryCta, secondaryCta, assurances } = datastore.cta;
  const { openDemoModal } = useDemoModal();

  return (
    <SectionContainer id="contact" surface="white">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl bg-[#142D59] px-6 py-12 text-white shadow-[0_24px_64px_-24px_rgba(20,45,89,0.55)] sm:px-12 sm:py-16 lg:px-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#2563EB]/35 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 left-12 h-64 w-64 rounded-full bg-[#14B8A6]/20 blur-3xl"
          />

          <div className="relative mx-auto max-w-3xl text-center">
            <p className="font-mono text-xs font-semibold tracking-widest text-[#60A5FA] uppercase">
              {eyebrow}
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
              {heading}
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-blue-100/90 sm:text-lg">
              {description}
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button
                type="button"
                variant="primary"
                size="lg"
                onClick={() => openDemoModal('Enterprise Platform Walkthrough')}
              >
                {primaryCta.label}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <a
                href={secondaryCta.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 text-base font-semibold text-white transition-colors hover:bg-white/20"
              >
                {secondaryCta.label}
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 border-t border-white/15 pt-6">
              {assurances.map((item) => (
                <li key={item} className="inline-flex items-center gap-2 text-xs text-blue-100 sm:text-sm">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#14B8A6]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>
    </SectionContainer>
  );
}
