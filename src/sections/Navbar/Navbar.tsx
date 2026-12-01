import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { datastore } from '@/lib/datastore';
import { useScrollPosition } from '@/hooks/useScrollPosition';
import { useDemoModal } from '@/app/providers/demoContext';
import { TrackierLogo } from '@/components/shared/TrackierLogo';
import { Button } from '@/components/ui/Button';

export function Navbar() {
  const isScrolled = useScrollPosition(20);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { openDemoModal } = useDemoModal();
  const { items, secondaryAction, primaryCta } = datastore.navigation;

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = (): void => {
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={[
        'sticky top-0 z-40 w-full transition-all duration-300',
        isScrolled
          ? 'border-b border-slate-200/85 bg-white/95 py-2.5 shadow-[0_4px_24px_-12px_rgba(15,23,42,0.12)] backdrop-blur-md'
          : 'border-b border-transparent bg-white/85 py-3.5 backdrop-blur-sm',
      ].join(' ')}
    >
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          aria-label="Trackier home"
          className="rounded-lg py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB]"
        >
          <TrackierLogo />
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          <ul className="flex items-center gap-1">
            {items.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  className="rounded-lg px-3.5 py-2 text-sm font-medium text-[#475569] transition-colors hover:bg-slate-100/80 hover:text-[#142D59]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={secondaryAction.href}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg px-3 py-2 text-sm font-medium text-[#475569] transition-colors hover:text-[#142D59]"
          >
            {secondaryAction.label}
          </a>
          <Button
            type="button"
            variant="primary"
            size="sm"
            onClick={() => openDemoModal('Partner Marketing Platform')}
          >
            {primaryCta.label}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>

        <button
          type="button"
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-primary-nav"
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#142D59] transition-colors hover:bg-slate-50 lg:hidden"
        >
          {mobileMenuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      <AnimatePresence>
        {mobileMenuOpen ? (
          <motion.div
            id="mobile-primary-nav"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="border-t border-slate-200/90 bg-white px-4 py-4 shadow-lg lg:hidden"
          >
            <nav aria-label="Mobile Primary">
              <ul className="space-y-1">
                {items.map((item) => (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      onClick={handleNavClick}
                      className="block rounded-xl px-3.5 py-2.5 text-base font-medium text-[#0F172A] transition-colors hover:bg-[#F8FAFC] hover:text-[#2563EB]"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="mt-4 flex flex-col gap-2.5 border-t border-slate-100 pt-4">
              <a
                href={secondaryAction.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center rounded-xl border border-slate-200 px-4 text-sm font-semibold text-[#0F172A]"
              >
                {secondaryAction.label}
              </a>
              <Button
                type="button"
                variant="primary"
                size="md"
                className="w-full"
                onClick={() => {
                  setMobileMenuOpen(false);
                  openDemoModal('Partner Marketing Platform');
                }}
              >
                {primaryCta.label}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
