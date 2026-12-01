import { useState } from 'react';
import { Pause, Play, Star } from 'lucide-react';
import { datastore } from '@/lib/datastore';

export function TrustedBy() {
  const { eyebrow, heading, brands } = datastore.clients;
  const { companyStats, reviewRatings } = datastore.statistics;
  const [isPaused, setIsPaused] = useState(false);

  const marqueeItems = [...brands, ...brands];

  return (
    <section
      aria-label="Trusted enterprise customers and ratings"
      className="border-y border-slate-200/80 bg-[#F8FAFC] py-12 sm:py-14"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Row: Heading + Pause Control */}
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] font-semibold tracking-wider text-[#2563EB] uppercase">
              {eyebrow}
            </p>
            <h2 className="mt-1.5 text-lg font-bold text-[#0F172A] sm:text-xl">{heading}</h2>
          </div>

          <button
            type="button"
            onClick={() => setIsPaused((prev) => !prev)}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-[#475569] transition-colors hover:border-[#2563EB]/40 hover:text-[#142D59]"
          >
            {isPaused ? (
              <>
                <Play className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                Play brand strip
              </>
            ) : (
              <>
                <Pause className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                Pause brand strip
              </>
            )}
          </button>
        </div>

        {/* Accessible Marquee Strip */}
        <div className="relative mt-7 overflow-hidden rounded-2xl border border-slate-200/80 bg-white py-5">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-white to-transparent sm:w-20"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-white to-transparent sm:w-20"
          />

          <ul
            className="marquee-track items-center gap-6 px-4"
            data-paused={isPaused ? 'true' : 'false'}
          >
            {marqueeItems.map((brand, index) => (
              <li
                key={`${brand.id}-${String(index)}`}
                aria-hidden={index >= brands.length}
                className="flex shrink-0 items-center gap-3 rounded-xl border border-slate-100 bg-[#F8FAFC] px-4 py-2.5"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#142D59] font-display text-xs font-bold text-white">
                  {brand.name.slice(0, 2).toUpperCase()}
                </span>
                <div>
                  <p className="font-display text-sm font-bold text-[#0F172A]">{brand.name}</p>
                  <p className="font-mono text-[10px] text-[#475569]">{brand.category}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Verified Scale Metrics & Review Ratings */}
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-6">
          {companyStats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-slate-200/80 bg-white px-4 py-3.5 lg:col-span-1"
            >
              <p className="font-display text-2xl font-extrabold text-[#142D59] tabular-nums">
                {stat.value}
              </p>
              <p className="text-xs font-semibold text-[#0F172A]">{stat.label}</p>
              <p className="mt-0.5 text-[11px] text-[#475569]">{stat.detail}</p>
            </div>
          ))}

          {reviewRatings.map((rating) => (
            <div
              key={rating.platform}
              className="flex items-center justify-between rounded-xl border border-slate-200/80 bg-white px-4 py-3.5 lg:col-span-1"
            >
              <div>
                <p className="text-xs font-semibold text-[#475569]">{rating.platform}</p>
                <p className="mt-0.5 font-display text-xl font-extrabold text-[#0F172A] tabular-nums">
                  {rating.score}
                  <span className="text-sm font-semibold text-slate-400">/{rating.scale}</span>
                </p>
                <p className="text-[11px] text-[#2563EB]">{rating.badge}</p>
              </div>
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#DBEAFE] text-[#2563EB]">
                <Star className="h-4 w-4 fill-[#2563EB]" aria-hidden="true" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
