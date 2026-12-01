import { useState } from 'react';
import { motion } from 'motion/react';
import { Bot, CheckCircle2, Copy, Check, ExternalLink, Terminal } from 'lucide-react';
import { datastore } from '@/lib/datastore';
import { useDemoModal } from '@/app/providers/demoContext';
import { SectionContainer } from '@/components/layout/SectionContainer';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Reveal } from '@/components/animations/Reveal';

export function AIIntegration() {
  const { eyebrow, heading, description, learnMoreHref, learnMoreLabel, clients, pillars, samplePrompts } =
    datastore.integrations;
  const [selectedPromptId, setSelectedPromptId] = useState(samplePrompts[0]?.id ?? 'reporting');
  const [copied, setCopied] = useState(false);
  const { openDemoModal } = useDemoModal();

  const activePrompt =
    samplePrompts.find((item) => item.id === selectedPromptId) ?? samplePrompts[0];

  if (!activePrompt) return null;

  const handleCopyPrompt = (): void => {
    if ('clipboard' in navigator) {
      void navigator.clipboard.writeText(activePrompt.prompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <SectionContainer id="ai-integration" surface="white">
      <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Column — Trackier MCP Overview */}
        <Reveal className="lg:col-span-5">
          <Badge variant="blue">{eyebrow}</Badge>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
            {heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#475569]">{description}</p>

          {/* Supported AI Clients */}
          <div className="mt-6 flex flex-wrap gap-2.5">
            {clients.map((client) => (
              <div
                key={client.name}
                className="flex items-center gap-2 rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2"
              >
                <Bot className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                <div>
                  <p className="text-xs font-bold text-[#0F172A]">{client.name}</p>
                  <p className="font-mono text-[10px] text-[#475569]">{client.badge}</p>
                </div>
              </div>
            ))}
          </div>

          <ul className="mt-7 space-y-4">
            {pillars.map((pillar) => (
              <li key={pillar.title} className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#14B8A6]" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-[#0F172A]">{pillar.title}</p>
                  <p className="text-sm text-[#475569]">{pillar.description}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button
              type="button"
              variant="primary"
              onClick={() => openDemoModal('Trackier MCP (AI Integration)')}
            >
              Book a Trackier MCP Demo
            </Button>
            <Button
              href={learnMoreHref}
              target="_blank"
              rel="noopener noreferrer"
              variant="outline"
            >
              {learnMoreLabel}
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </Reveal>

        {/* Right Column — Conversational MCP Console */}
        <Reveal delay={0.1} className="lg:col-span-7">
          <div className="overflow-hidden rounded-2xl border border-slate-800 bg-[#0F172A] text-white shadow-[0_24px_60px_-20px_rgba(15,23,42,0.45)]">
            {/* Terminal Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-[#142D59]/60 px-4 py-3.5 sm:px-5">
              <div className="flex items-center gap-2">
                <Terminal className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
                <span className="font-mono text-xs font-semibold text-blue-100">
                  Trackier MCP Live Bridge
                </span>
              </div>
              <span className="rounded-full bg-[#14B8A6]/15 px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#14B8A6] border border-[#14B8A6]/30">
                Read-First · Open MCP
              </span>
            </div>

            {/* Prompt Selector Tabs */}
            <div className="flex flex-wrap gap-2 border-b border-slate-800 px-4 py-3 sm:px-5">
              {samplePrompts.map((item) => {
                const selected = item.id === activePrompt.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedPromptId(item.id)}
                    className={[
                      'rounded-lg px-3 py-1.5 font-mono text-xs transition-colors cursor-pointer',
                      selected
                        ? 'bg-[#2563EB] text-white'
                        : 'bg-slate-800/80 text-slate-300 hover:bg-slate-800 hover:text-white',
                    ].join(' ')}
                  >
                    {item.category}
                  </button>
                );
              })}
            </div>

            {/* Conversation View */}
            <motion.div
              key={activePrompt.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22 }}
              className="space-y-4 p-4 sm:p-6"
            >
              {/* User Query Bubble */}
              <div className="rounded-xl border border-slate-700/80 bg-slate-900/90 p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-semibold text-[#60A5FA] uppercase">
                    Prompt
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyPrompt}
                    className="inline-flex items-center gap-1 rounded-md border border-slate-700 px-2 py-1 font-mono text-[11px] text-slate-300 transition-colors hover:border-slate-500 hover:text-white cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3 w-3 text-[#14B8A6]" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" aria-hidden="true" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
                <p className="mt-1.5 text-sm font-medium text-white sm:text-base">
                  &ldquo;{activePrompt.prompt}&rdquo;
                </p>
              </div>

              {/* MCP Tool Execution */}
              <div className="flex items-center gap-2 font-mono text-xs text-slate-400">
                <span className="h-2 w-2 rounded-full bg-[#14B8A6]" aria-hidden="true" />
                <span>Calling</span>
                <code className="rounded bg-slate-800 px-2 py-0.5 text-[#60A5FA]">
                  {activePrompt.toolCall}
                </code>
              </div>

              {/* AI Response Summary + Data Table */}
              <div className="rounded-xl border border-blue-500/20 bg-[#142D59]/35 p-4">
                <p className="text-sm leading-relaxed text-blue-100">{activePrompt.assistantSummary}</p>

                <div className="mt-4 overflow-x-auto">
                  <table className="w-full border-collapse text-left text-xs">
                    <caption className="sr-only">
                      Sample Trackier MCP response for {activePrompt.category}
                    </caption>
                    <thead>
                      <tr className="border-b border-slate-700/80 font-mono text-[11px] text-slate-400">
                        <th scope="col" className="pb-2 pr-3 font-medium">
                          Entity
                        </th>
                        <th scope="col" className="pb-2 pr-3 font-medium">
                          Volume
                        </th>
                        <th scope="col" className="pb-2 pr-3 font-medium">
                          Status / Conv
                        </th>
                        <th scope="col" className="pb-2 text-right font-medium">
                          Outcome
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/80">
                      {activePrompt.rows.map((row) => (
                        <tr key={row.entity}>
                          <td className="py-2.5 pr-3 font-medium text-white">{row.entity}</td>
                          <td className="py-2.5 pr-3 font-mono text-slate-300 tabular-nums">
                            {row.clicks}
                          </td>
                          <td className="py-2.5 pr-3 font-mono text-slate-300 tabular-nums">
                            {row.conversions}
                          </td>
                          <td className="py-2.5 text-right font-mono font-semibold text-[#14B8A6] tabular-nums">
                            {row.profit}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.div>
          </div>
        </Reveal>
      </div>
    </SectionContainer>
  );
}
