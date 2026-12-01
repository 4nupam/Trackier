import { useEffect, useId, useRef, useState, type SyntheticEvent } from 'react';
import { CheckCircle2, ExternalLink, X } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { datastore } from '@/lib/datastore';

interface DemoModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTopic?: string;
}

export function DemoModal({ isOpen, onClose, initialTopic = '' }: DemoModalProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const titleId = useId();
  const nameId = useId();
  const emailId = useId();
  const companyId = useId();
  const focusId = useId();
  const emailHintId = useId();

  const [fullName, setFullName] = useState('');
  const [workEmail, setWorkEmail] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [focusArea, setFocusArea] = useState(initialTopic || 'Partner Marketing Platform');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialTopic) {
      setFocusArea(initialTopic);
    }
  }, [initialTopic]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      setSubmitted(false);
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  const handleBackdropClick = (event: React.MouseEvent<HTMLDialogElement>): void => {
    if (event.target === dialogRef.current) {
      onClose();
    }
  };

  const handleSubmit = (event: SyntheticEvent<HTMLFormElement>): void => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={handleBackdropClick}
      className="demo-dialog m-auto w-[calc(100%-2rem)] max-w-lg rounded-2xl border border-slate-200 bg-white p-0 text-[#0F172A] shadow-2xl"
    >
      <div className="flex items-start justify-between border-b border-slate-100 px-6 py-5">
        <div>
          <p className="font-mono text-[11px] font-semibold tracking-wider text-[#2563EB] uppercase">
            Live Platform Walkthrough
          </p>
          <h2 id={titleId} className="mt-1 text-xl font-bold text-[#0F172A]">
            Book a Personalized Trackier Demo
          </h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close demo request modal"
          className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <div className="px-6 py-6">
        {submitted ? (
          <div role="status" aria-live="polite" className="space-y-4 py-2 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-teal-50 text-[#14B8A6]">
              <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
            </div>
            <h3 className="text-lg font-bold text-[#0F172A]">Demo Request Prepared</h3>
            <p className="text-sm leading-relaxed text-[#475569]">
              Thank you, <span className="font-semibold text-[#0F172A]">{fullName}</span>. This
              interactive preview captures your inquiry for{' '}
              <span className="font-semibold text-[#0F172A]">{focusArea}</span>. To complete live
              scheduling with Trackier&apos;s team, proceed to Trackier&apos;s official demo portal or
              email{' '}
              <a
                href={`mailto:${datastore.company.supportEmail}`}
                className="font-medium text-[#2563EB] underline underline-offset-2"
              >
                {datastore.company.supportEmail}
              </a>
              .
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <Button
                href="https://trackier.com/request-demo/"
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
              >
                Open Official Demo Portal
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button type="button" variant="outline" onClick={onClose}>
                Back to Page
              </Button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor={nameId} className="mb-1.5 block text-sm font-medium text-[#0F172A]">
                Full Name <span aria-hidden="true" className="text-[#2563EB]">*</span>
              </label>
              <input
                id={nameId}
                name="fullName"
                type="text"
                required
                autoComplete="name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Priya Sharma"
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#0F172A] transition-colors focus:border-[#2563EB] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor={emailId} className="mb-1.5 block text-sm font-medium text-[#0F172A]">
                Work Email <span aria-hidden="true" className="text-[#2563EB]">*</span>
              </label>
              <span id={emailHintId} className="mb-1.5 block text-xs text-slate-500">
                Use your company domain email so we can route you to the right regional team.
              </span>
              <input
                id={emailId}
                name="workEmail"
                type="email"
                required
                autoComplete="email"
                autoCapitalize="none"
                autoCorrect="off"
                spellCheck={false}
                aria-describedby={emailHintId}
                value={workEmail}
                onChange={(e) => setWorkEmail(e.target.value)}
                placeholder="priya@company.com"
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#0F172A] transition-colors focus:border-[#2563EB] focus:outline-none"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor={companyId} className="mb-1.5 block text-sm font-medium text-[#0F172A]">
                  Company <span aria-hidden="true" className="text-[#2563EB]">*</span>
                </label>
                <input
                  id={companyId}
                  name="company"
                  type="text"
                  required
                  autoComplete="organization"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="Acme Commerce"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#0F172A] transition-colors focus:border-[#2563EB] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor={focusId} className="mb-1.5 block text-sm font-medium text-[#0F172A]">
                  Primary Focus
                </label>
                <select
                  id={focusId}
                  name="focusArea"
                  value={focusArea}
                  onChange={(e) => setFocusArea(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] transition-colors focus:border-[#2563EB] focus:outline-none"
                >
                  <option value="Partner Marketing Platform">Partner Marketing Platform</option>
                  <option value="Affiliate Tracking & Analytics">Affiliate Tracking &amp; Analytics</option>
                  <option value="Automated Payouts & Invoicing">Automated Payouts &amp; Invoicing</option>
                  <option value="AI Fraud Prevention">AI Fraud Prevention</option>
                  <option value="Trackier MCP (AI Integration)">Trackier MCP (AI Integration)</option>
                </select>
              </div>
            </div>

            <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
              <a
                href="https://trackier.com/request-demo/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-[#475569] hover:text-[#2563EB]"
              >
                Prefer trackier.com/request-demo?
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <Button type="submit" variant="primary" size="md">
                Request Live Demo
              </Button>
            </div>
          </form>
        )}
      </div>
    </dialog>
  );
}
