import { MessageCircle, Phone } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  MAINTENANCE_PHONES,
  MAINTENANCE_STAGES,
  WHATSAPP_NUMBER_LOCAL,
  buildWhatsAppUrl,
} from '../data/elYousifData';
import { ADSENSE_DISPLAY_SLOT, AdSenseUnit } from './AdSenseUnit';

export function MaintenanceSection() {
  const { strings } = useLanguage();

  const maintenanceWhatsAppUrl = buildWhatsAppUrl(
    'Hello El Yousif Maintenance Team, I would like to schedule a site inspection or maintenance service.'
  );

  return (
    <section
      id="maintenance"
      className="py-12 lg:py-16 bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-7">
          <div>
            <p className="text-sm font-semibold text-[#2F8512] dark:text-[#6ee755] mb-2">
              {strings.maintenance.kicker}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
              {strings.maintenance.title}
            </h2>
            <p className="text-slate-600 dark:text-slate-300 mt-2 max-w-2xl">
              {strings.maintenance.subtitle}
            </p>
          </div>

          <a
            href={maintenanceWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#2F8512] hover:bg-[#23680C] rounded-lg transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{strings.maintenance.bookWhatsApp}</span>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-7">
          {MAINTENANCE_STAGES.map((stage) => (
            <article
              key={stage.step}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400 mb-3">
                  <span className="font-mono font-semibold text-[#1D3396] dark:text-blue-400 tabular-nums">
                    {strings.maintenance.stageWord} {stage.step}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{stage.subtitle}</span>
                </div>

                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                  {stage.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed pb-4 border-b border-slate-100 dark:border-slate-800 mb-4">
                  {stage.description}
                </p>
              </div>

              <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
                {stage.deliverables.map((point) => (
                  <li key={point} className="leading-relaxed">
                    {point}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <AdSenseUnit slot={ADSENSE_DISPLAY_SLOT} format="auto" className="mb-7" />

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              {strings.maintenance.linesTitle}
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
              {strings.maintenance.linesSubtitle} (
              <span className="font-mono">{WHATSAPP_NUMBER_LOCAL}</span>)
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {MAINTENANCE_PHONES.map((phone) => (
              <a
                key={phone.display}
                href={phone.href}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-mono font-semibold text-[#1D3396] dark:text-blue-400 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 rounded-lg transition-colors whitespace-nowrap tabular-nums"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{phone.display}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
