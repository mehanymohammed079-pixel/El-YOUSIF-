import { useLanguage } from '../context/LanguageContext';
import { ADSENSE_DISPLAY_SLOT, AdSenseUnit } from './AdSenseUnit';

export function OffersSection() {
  const { strings } = useLanguage();

  return (
    <section
      id="offers"
      className="py-14 lg:py-20 bg-white dark:bg-slate-950 min-h-[62vh] transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="border border-dashed border-slate-200 dark:border-slate-800 rounded-xl py-16 px-6 text-center bg-slate-50/40 dark:bg-slate-900/40">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
            {strings.offers.title}
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">{strings.offers.empty}</p>
        </div>

        <AdSenseUnit slot={ADSENSE_DISPLAY_SLOT} format="auto" className="mt-8" />
      </div>
    </section>
  );
}
