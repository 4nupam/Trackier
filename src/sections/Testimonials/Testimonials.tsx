import { Quote } from 'lucide-react';
import { datastore } from '@/lib/datastore';
import { SectionContainer } from '@/components/layout/SectionContainer';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Reveal } from '@/components/animations/Reveal';

export function Testimonials() {
  const { eyebrow, heading, description, items } = datastore.testimonials;

  return (
    <SectionContainer id="testimonials" surface="subtle">
      <Reveal>
        <SectionHeader eyebrow={eyebrow} heading={heading} description={description} />
      </Reveal>

      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {items.map((item, index) => (
          <Reveal key={item.id} delay={index * 0.05}>
            <Card className="flex h-full flex-col justify-between p-6">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#142D59] font-display text-xs font-bold text-white">
                      {item.company.slice(0, 2).toUpperCase()}
                    </span>
                    <div>
                      <p className="font-display text-sm font-bold text-[#0F172A]">{item.company}</p>
                      <p className="font-mono text-[10px] text-[#475569]">{item.industry}</p>
                    </div>
                  </div>
                  <Quote className="h-5 w-5 text-[#60A5FA]" aria-hidden="true" />
                </div>

                <blockquote className="mt-5 text-sm leading-relaxed text-[#0F172A]">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </div>

              <footer className="mt-6 border-t border-slate-100 pt-4">
                <p className="text-sm font-semibold text-[#142D59]">{item.author}</p>
                <p className="text-xs text-[#475569]">
                  {item.role}, {item.company}
                </p>
              </footer>
            </Card>
          </Reveal>
        ))}
      </div>
    </SectionContainer>
  );
}
