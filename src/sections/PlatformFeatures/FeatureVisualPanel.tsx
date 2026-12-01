import { BarChart3, Check, Layers, ShieldCheck, Wallet, Workflow } from 'lucide-react';
import type { FeatureItem } from '@/types/datastore';

export function FeatureVisualPanel({ feature }: { feature: FeatureItem }) {
  switch (feature.id) {
    case 'campaign-management':
      return (
        <div className="space-y-3 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
          <div className="flex items-center justify-between border-b border-slate-200/80 pb-2.5">
            <div className="flex items-center gap-2">
              <Layers className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
              <span className="text-xs font-semibold text-[#142D59]">Campaign Wizard · Bulk CSV</span>
            </div>
            <span className="rounded bg-[#DBEAFE] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#142D59]">
              Active
            </span>
          </div>
          {[
            { name: 'Global Retail CPA Offer', rules: 'GEO: US, UK, IN · Web + Mobile', status: 'Synced' },
            { name: 'Fintech Account Opening', rules: 'Allowed: Editorial, Comparison', status: 'Synced' },
            { name: 'SaaS Annual Upgrade', rules: 'Tiered Commission · Cap: 500/day', status: 'Ready' },
          ].map((row) => (
            <div
              key={row.name}
              className="flex items-center justify-between rounded-lg border border-slate-200/70 bg-white px-3 py-2.5"
            >
              <div>
                <p className="text-xs font-semibold text-[#0F172A]">{row.name}</p>
                <p className="font-mono text-[10px] text-[#475569]">{row.rules}</p>
              </div>
              <span className="inline-flex items-center gap-1 font-mono text-[10px] font-medium text-teal-700">
                <Check className="h-3 w-3" aria-hidden="true" />
                {row.status}
              </span>
            </div>
          ))}
        </div>
      );

    case 'marketing-analytics':
      return (
        <div className="space-y-3 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
          <div className="flex items-center justify-between border-b border-slate-200/80 pb-2.5">
            <div className="flex items-center gap-2">
              <BarChart3 className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
              <span className="text-xs font-semibold text-[#142D59]">Real-Time Cohort &amp; Coupon View</span>
            </div>
            <span className="font-mono text-[10px] text-[#2563EB]">Live S2S</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[
              { label: 'Cohort Retention', value: '84.2%' },
              { label: 'Global Goal CAP', value: '76 / 100' },
              { label: 'QR & Coupons', value: '1,240' },
            ].map((cell) => (
              <div key={cell.label} className="rounded-lg border border-slate-200/70 bg-white p-2.5">
                <p className="text-[10px] text-[#475569]">{cell.label}</p>
                <p className="mt-0.5 font-display text-sm font-bold text-[#142D59] tabular-nums">
                  {cell.value}
                </p>
              </div>
            ))}
          </div>
          <div className="flex h-16 items-end gap-1.5 rounded-lg border border-slate-200/70 bg-white p-2.5">
            {[35, 52, 48, 68, 62, 82, 78, 94].map((h, i) => (
              <div
                key={i}
                style={{ height: `${String(h)}%` }}
                className="flex-1 rounded-sm bg-gradient-to-t from-[#2563EB] to-[#60A5FA]"
              />
            ))}
          </div>
        </div>
      );

    case 'automated-payouts':
      return (
        <div className="space-y-3 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
          <div className="flex items-center justify-between border-b border-slate-200/80 pb-2.5">
            <div className="flex items-center gap-2">
              <Wallet className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
              <span className="text-xs font-semibold text-[#142D59]">Automated Invoicing &amp; Cost ETL</span>
            </div>
            <span className="rounded bg-teal-50 px-2 py-0.5 font-mono text-[10px] font-semibold text-teal-800">
              Tax Compliant
            </span>
          </div>
          {[
            { tier: 'Tier 1 Publishers (50+ Conv)', model: 'Dynamic CPA Boost', state: 'Invoice Generated' },
            { tier: 'Cost ETL Margin Audit', model: 'Low-ROI Touchpoints Flagged', state: 'Optimized' },
            { tier: 'Delegated Partner Payouts', model: 'Multi-Currency Settlement', state: 'Scheduled' },
          ].map((item) => (
            <div
              key={item.tier}
              className="flex items-center justify-between rounded-lg border border-slate-200/70 bg-white px-3 py-2.5"
            >
              <div>
                <p className="text-xs font-semibold text-[#0F172A]">{item.tier}</p>
                <p className="text-[11px] text-[#475569]">{item.model}</p>
              </div>
              <span className="font-mono text-[10px] font-semibold text-[#2563EB]">{item.state}</span>
            </div>
          ))}
        </div>
      );

    case 'marketing-automation':
      return (
        <div className="space-y-3 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
          <div className="flex items-center justify-between border-b border-slate-200/80 pb-2.5">
            <div className="flex items-center gap-2">
              <Workflow className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
              <span className="text-xs font-semibold text-[#142D59]">Smart Links &amp; Link Checker</span>
            </div>
            <span className="font-mono text-[10px] text-[#475569]">700+ Connectors</span>
          </div>
          <div className="space-y-2 rounded-lg border border-slate-200/70 bg-white p-3 font-mono text-[11px]">
            <div className="flex items-center justify-between text-[#142D59]">
              <span>IF click.device == &quot;iOS&quot;</span>
              <span className="text-teal-700">→ App Deep Link</span>
            </div>
            <div className="flex items-center justify-between text-[#142D59]">
              <span>IF offer.cap &gt;= 100%</span>
              <span className="text-[#2563EB]">→ Fallback Offer</span>
            </div>
            <div className="flex items-center justify-between text-[#142D59]">
              <span>Offer Checker HTTP 200</span>
              <span className="text-teal-700">→ Verified</span>
            </div>
          </div>
        </div>
      );

    default:
      return (
        <div className="space-y-3 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
          <div className="flex items-center justify-between border-b border-slate-200/80 pb-2.5">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-[#14B8A6]" aria-hidden="true" />
              <span className="text-xs font-semibold text-[#142D59]">AI Click-Level Fraud Shield</span>
            </div>
            <span className="rounded bg-teal-50 px-2 py-0.5 font-mono text-[10px] font-semibold text-teal-800">
              Real-Time Guard
            </span>
          </div>
          {[
            { rule: 'Bot & Datacenter Traffic', action: 'Blocked at Click', severity: 'High' },
            { rule: 'Geo-Mismatch Validation', action: 'Auto-Filtered', severity: 'Enforced' },
            { rule: 'Publisher-Specific Cap & Velocity', action: 'Alert + Hold', severity: 'Active' },
          ].map((item) => (
            <div
              key={item.rule}
              className="flex items-center justify-between rounded-lg border border-slate-200/70 bg-white px-3 py-2.5"
            >
              <div>
                <p className="text-xs font-semibold text-[#0F172A]">{item.rule}</p>
                <p className="font-mono text-[10px] text-[#475569]">{item.action}</p>
              </div>
              <span className="rounded bg-[#DBEAFE] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#142D59]">
                {item.severity}
              </span>
            </div>
          ))}
        </div>
      );
  }
}
