import { Mail, MapPin, ShieldCheck } from 'lucide-react';
import { datastore } from '@/lib/datastore';
import { TrackierLogo } from '@/components/shared/TrackierLogo';

export function Footer() {
  const { legalEntity, copyrightYear, description, supportEmail, offices, certifications, socialLinks } =
    datastore.company;
  const { columns, legalLinks } = datastore.footer;

  return (
    <footer className="border-t border-slate-800 bg-[#0B1730] text-slate-300">
      <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Company Info Column */}
          <div className="space-y-5 lg:col-span-4">
            <TrackierLogo inverted />
            <p className="max-w-sm text-sm leading-relaxed text-slate-300/90">{description}</p>

            <div className="space-y-2.5 text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-[#60A5FA]" aria-hidden="true" />
                <a
                  href={`mailto:${supportEmail}`}
                  className="font-medium text-white transition-colors hover:text-[#60A5FA]"
                >
                  {supportEmail}
                </a>
              </div>
              {offices.map((office) => (
                <div key={office.region} className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#60A5FA]" aria-hidden="true" />
                  <p className="leading-relaxed">
                    <span className="font-semibold text-white">{office.region}:</span>{' '}
                    {office.address}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              {socialLinks.map((social) => (
                <a
                  key={social.platform}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-slate-700/90 bg-slate-900/60 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-[#60A5FA] hover:text-white"
                >
                  {social.platform}
                </a>
              ))}
            </div>
          </div>

          {/* Link Directory Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
            {columns.map((column) => (
              <div key={column.title}>
                <h3 className="font-display text-sm font-bold text-white">{column.title}</h3>
                <ul className="mt-4 space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-slate-300/85 transition-colors hover:text-white"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Compliance & Legal Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-slate-800 pt-8 md:flex-row md:items-center">
          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400">
            <span>
              &copy;{copyrightYear} {legalEntity}. All rights reserved.
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-slate-700 bg-slate-900/80 px-2.5 py-0.5 font-mono text-[11px] text-[#14B8A6]">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              {certifications.slice(0, 2).join(' · ')}
            </span>
          </div>

          <nav aria-label="Legal">
            <ul className="flex flex-wrap items-center gap-5 text-xs">
              {legalLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-300 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
