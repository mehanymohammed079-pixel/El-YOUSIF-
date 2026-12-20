import { Download, ExternalLink, Laptop, Smartphone, TabletSmartphone } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  APK_DOWNLOAD_URL,
  IOS_DOWNLOAD_URL,
  WINDOWS_DOWNLOAD_URL,
} from '../data/elYousifData';
import { ADSENSE_DISPLAY_SLOT, AdSenseUnit } from './AdSenseUnit';

export function DownloadsSection() {
  const { strings } = useLanguage();

  const platforms = [
    {
      id: 'android',
      title: strings.downloads.androidTitle,
      format: strings.downloads.androidFormat,
      description: strings.downloads.androidDesc,
      url: APK_DOWNLOAD_URL,
      Icon: Smartphone,
      accentBg: 'bg-[#2F8512]/10 dark:bg-[#2F8512]/20',
      accentText: 'text-[#2F8512] dark:text-[#6ee755]',
      buttonClass: 'bg-[#2F8512] hover:bg-[#23680C] text-white',
    },
    {
      id: 'windows',
      title: strings.downloads.windowsTitle,
      format: strings.downloads.windowsFormat,
      description: strings.downloads.windowsDesc,
      url: WINDOWS_DOWNLOAD_URL,
      Icon: Laptop,
      accentBg: 'bg-[#1D3396]/10 dark:bg-blue-500/20',
      accentText: 'text-[#1D3396] dark:text-blue-400',
      buttonClass: 'bg-[#1D3396] hover:bg-[#14236B] text-white',
    },
    {
      id: 'ios',
      title: strings.downloads.iosTitle,
      format: strings.downloads.iosFormat,
      description: strings.downloads.iosDesc,
      url: IOS_DOWNLOAD_URL,
      Icon: TabletSmartphone,
      accentBg: 'bg-slate-200/80 dark:bg-slate-800',
      accentText: 'text-slate-900 dark:text-slate-100',
      buttonClass:
        'bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:hover:bg-white text-white dark:text-slate-900',
    },
  ];

  return (
    <section
      id="downloads"
      className="py-12 lg:py-16 bg-white dark:bg-slate-950 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10">
          <p className="text-sm font-semibold text-[#2F8512] dark:text-[#6ee755] mb-2">
            {strings.downloads.kicker}
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight mb-3">
            {strings.downloads.title}
          </h1>
          <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            {strings.downloads.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {platforms.map(({ id, title, format, description, url, Icon, accentBg, accentText, buttonClass }) => (
            <article
              key={id}
              className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 flex flex-col justify-between gap-6 transition-colors hover:border-[#1D3396]/50 dark:hover:border-blue-500/50"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <div className={`w-12 h-12 rounded-xl ${accentBg} flex items-center justify-center shrink-0`}>
                    <Icon className={`w-6 h-6 ${accentText}`} aria-hidden="true" />
                  </div>
                  <span className="font-mono text-xs font-semibold text-slate-500 dark:text-slate-400">
                    {format}
                  </span>
                </div>

                <div>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                    {title}
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {description}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-200 dark:border-slate-800">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                    {strings.downloads.directLinkLabel}
                  </div>
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    dir="ltr"
                    className="block font-mono text-xs text-[#1D3396] dark:text-blue-400 hover:underline break-all"
                  >
                    {url}
                  </a>
                </div>
              </div>

              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 text-sm font-semibold rounded-xl transition-colors ${buttonClass}`}
              >
                <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{strings.downloads.downloadNow}</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-85" aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>

        <AdSenseUnit slot={ADSENSE_DISPLAY_SLOT} format="auto" className="mt-10" />
      </div>
    </section>
  );
}
