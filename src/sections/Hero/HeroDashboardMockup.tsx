import { useId, useState, type KeyboardEvent } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, ShieldCheck, Wallet } from 'lucide-react';
import { datastore } from '@/lib/datastore';
import type { HeroTimeframe } from '@/types/datastore';

export function HeroDashboardMockup() {
  const { dashboardPreview } = datastore.hero;
  const baseId = useId();
  const [activeId, setActiveId] = useState<string>(dashboardPreview.timeframes[1]?.id ?? '30d');

  const activeFrame: HeroTimeframe | undefined =
    dashboardPreview.timeframes.find((frame) => frame.id === activeId) ??
    dashboardPreview.timeframes[0];

  if (!activeFrame) return null;

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number): void => {
    const frames = dashboardPreview.timeframes;
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      const next = frames[(index + 1) % frames.length];
      if (next) setActiveId(next.id);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      const prev = frames[(index - 1 + frames.length) % frames.length];
      if (prev) setActiveId(prev.id);
    }
  };

  return (
    <div className="relative mx-auto w-full max-w-2xl lg:max-w-none">
      {/* Main Enterprise Console Frame */}
      <div className="relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_24px_60px_-20px_rgba(20,45,89,0.22)]">
        {/* Console Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 bg-[#F8FAFC] px-4 py-3 sm:px-5">
          <div className="flex items-center gap-2.5">
            <span className="flex h-2.5 w-2.5 rounded-full bg-[#14B8A6] pulse-dot" aria-hidden="true" />
            <span className="text-xs font-semibold text-[#142D59] sm:text-sm">
              {dashboardPreview.workspaceName}
            </span>
            <span className="hidden rounded-md bg-[#DBEAFE] px-2 py-0.5 font-mono text-[10px] font-medium text-[#142D59] sm:inline-block">
              {dashboardPreview.statusLabel}
            </span>
          </div>

          <div
            role="tablist"
            aria-label="Dashboard timeframe"
            className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5"
          >
            {dashboardPreview.timeframes.map((frame, index) => {
              const selected = frame.id === activeFrame.id;
              return (
                <button
                  key={frame.id}
                  id={`${baseId}-tab-${frame.id}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={`${baseId}-panel`}
                  tabIndex={selected ? 0 : -1}
                  onKeyDown={(e) => handleTabKeyDown(e, index)}
                  onClick={() => setActiveId(frame.id)}
                  className={[
                    'rounded-md px-2.5 py-1 font-mono text-xs font-medium transition-colors cursor-pointer',
                    selected
                      ? 'bg-[#2563EB] text-white shadow-xs'
                      : 'text-slate-600 hover:text-[#142D59]',
                  ].join(' ')}
                >
                  {frame.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* KPI Grid */}
        <div
          id={`${baseId}-panel`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${activeFrame.id}`}
          className="grid grid-cols-2 gap-3 p-4 sm:grid-cols-4 sm:gap-3.5 sm:p-5"
        >
          {activeFrame.kpis.map((kpi) => (
            <div
              key={kpi.label}
              className="rounded-xl border border-slate-100 bg-[#F8FAFC]/80 p-3 transition-colors hover:border-[#2563EB]/25"
            >
              <p className="text-[11px] font-medium text-[#475569]">{kpi.label}</p>
              <p className="mt-1 font-display text-lg font-bold text-[#0F172A] tabular-nums sm:text-xl">
                {kpi.value}
              </p>
              <p
                className={`mt-1 inline-flex items-center gap-0.5 font-mono text-[11px] font-medium ${
                  kpi.trend === 'shield' ? 'text-teal-700' : 'text-[#2563EB]'
                }`}
              >
                {kpi.trend === 'up' ? (
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                ) : (
                  <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                )}
                {kpi.delta}
              </p>
            </div>
          ))}
        </div>

        {/* Chart + Partner Performance Row */}
        <div className="grid gap-4 border-t border-slate-100 px-4 pb-5 pt-4 sm:grid-cols-12 sm:px-5">
          {/* Performance Velocity Chart */}
          <div className="rounded-xl border border-slate-100 bg-white p-3.5 sm:col-span-7">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold text-[#142D59]">Attribution &amp; Conversion Velocity</p>
              <span className="font-mono text-[10px] text-slate-500">S2S + Coupon</span>
            </div>

            <div className="mt-4 flex h-32 items-end gap-2 sm:gap-2.5" aria-hidden="true">
              {activeFrame.chartPoints.map((value, idx) => (
                <div key={activeFrame.chartLabels[idx] ?? idx} className="flex flex-1 flex-col items-center gap-1.5">
                  <div className="relative flex h-24 w-full items-end overflow-hidden rounded-t-md bg-slate-100/80">
                    <motion.div
                      key={`${activeFrame.id}-${String(idx)}`}
                      initial={{ scaleY: 0.25, opacity: 0.6 }}
                      animate={{ scaleY: 1, opacity: 1 }}
                      transition={{ duration: 0.45, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
                      style={{
                        height: `${String(value)}%`,
                        transformOrigin: 'bottom',
                      }}
                      className="w-full rounded-t-md bg-gradient-to-t from-[#2563EB] to-[#60A5FA]"
                    />
                  </div>
                  <span className="font-mono text-[10px] text-slate-500">
                    {activeFrame.chartLabels[idx]}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Partner Leaderboard */}
          <div className="rounded-xl border border-slate-100 bg-[#F8FAFC]/70 p-3.5 sm:col-span-5">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold text-[#142D59]">Top Partner Channels</p>
              <span className="font-mono text-[10px] text-teal-700">Verified</span>
            </div>
            <ul className="mt-3 space-y-2.5">
              {dashboardPreview.topPartners.map((partner) => (
                <li
                  key={partner.name}
                  className="flex items-center justify-between gap-2 rounded-lg border border-slate-100 bg-white px-2.5 py-2"
                >
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-[#0F172A]">{partner.name}</p>
                    <p className="truncate text-[10px] text-[#475569]">{partner.channel}</p>
                  </div>
                  <div className="shrink-0 text-right">
                    <p className="font-mono text-xs font-semibold text-[#142D59] tabular-nums">
                      {partner.payout}
                    </p>
                    <p className="font-mono text-[10px] text-teal-700 tabular-nums">CVR {partner.cvr}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Floating UI Elements (Desktop & Tablet) */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.35 }}
        className="mt-3 grid grid-cols-2 gap-3 sm:mt-0 sm:block"
      >
        <div className="rounded-xl border border-slate-200/90 bg-white/95 p-3 shadow-lg backdrop-blur-sm sm:absolute sm:-left-6 sm:bottom-8 sm:w-56">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#DBEAFE] text-[#2563EB]">
              <Wallet className="h-4 w-4" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold text-[#0F172A]">
                {dashboardPreview.floatingBadges.payoutStatus.title}
              </p>
              <p className="truncate text-[11px] text-[#475569]">
                {dashboardPreview.floatingBadges.payoutStatus.subtitle}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-teal-200/80 bg-white/95 p-3 shadow-lg backdrop-blur-sm sm:absolute sm:-right-4 sm:-top-5 sm:w-52">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-[#14B8A6]">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold text-[#0F172A]">
                {dashboardPreview.floatingBadges.fraudShield.title}
              </p>
              <p className="truncate font-mono text-[11px] text-teal-700">
                {dashboardPreview.floatingBadges.fraudShield.metric}
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
