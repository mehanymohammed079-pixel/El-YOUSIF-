import { MessageCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { CLIENT_SECTORS, WHATSAPP_NUMBER_LOCAL, buildWhatsAppUrl } from '../data/elYousifData';
import { ADSENSE_DISPLAY_SLOT, AdSenseUnit } from './AdSenseUnit';

export function ClientsSection() {
  const { strings } = useLanguage();

  const referenceInquiryUrl = buildWhatsAppUrl(
    'Hello El Yousif, I would like to discuss a power protection solution for our facility.'
  );

  return (
    <section
      id="clients"
      className="py-12 lg:py-16 bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-7">
          <div>
            <p className="text-sm font-semibold text-[#1D3396] dark:text-blue-400 mb-2">
              {strings.clients.kicker}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
              {strings.clients.title}
            </h2>
            <p className="text-slate-600 dark:text-slate-300 mt-2 max-w-2xl">
              {strings.clients.subtitle}
            </p>
          </div>

          <a
            href={referenceInquiryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#2F8512] dark:text-[#6ee755] bg-slate-50 dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>
              {strings.clients.discussFacility} ({WHATSAPP_NUMBER_LOCAL})
            </span>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {CLIENT_SECTORS.map((group) => (
            <div
              key={group.id}
              className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 flex flex-col justify-between"
            >
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-3">
                  {group.sector}
                </h3>
                <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300 pb-4 border-b border-slate-200 dark:border-slate-800 mb-4">
                  {group.clients.map((client) => (
                    <li key={client}>{client}</li>
                  ))}
                </ul>
              </div>

              <div className="text-xs text-slate-500 dark:text-slate-400 flex flex-wrap items-center justify-between gap-2">
                <span>{strings.clients.deployedSystems}</span>
                <span className="font-medium text-[#1D3396] dark:text-blue-400">
                  {group.systemsDeployed}
                </span>
              </div>
            </div>
          ))}
        </div>

        <AdSenseUnit slot={ADSENSE_DISPLAY_SLOT} format="auto" className="mt-8" />
      </div>
    </section>
  );
}
