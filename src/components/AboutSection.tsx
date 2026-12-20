import { Award, CheckCircle2, Cpu, ShieldCheck, Zap } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  ABOUT_ELYOUSIF_SECTION,
  ABOUT_UPS_GUIDE_AR,
  WARRANTY_PILLARS,
  WHATSAPP_NUMBER_LOCAL,
  buildWhatsAppUrl,
} from '../data/elYousifData';
import { ADSENSE_DISPLAY_SLOT, AdSenseUnit } from './AdSenseUnit';

export function AboutSection() {
  const { strings } = useLanguage();

  const warrantyInquiryUrl = buildWhatsAppUrl(
    'Hello El Yousif, I would like to inquire about your UPS systems and 3-year warranty terms.'
  );

  return (
    <section
      id="about"
      className="py-12 lg:py-16 bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div
          dir="ltr"
          className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8"
        >
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 pb-6 border-b border-slate-200 dark:border-slate-800">
            <div>
              <p className="text-sm font-semibold text-[#1D3396] dark:text-blue-400 mb-1.5">
                {strings.about.kicker}
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
                {ABOUT_ELYOUSIF_SECTION.heading}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200">
              <span className="inline-flex items-center gap-1.5">
                <Award className="w-4 h-4 text-[#2F8512] dark:text-[#6ee755]" aria-hidden="true" />
                <span>ISO · Gost · Soncap · CE</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Cpu className="w-4 h-4 text-[#1D3396] dark:text-blue-400" aria-hidden="true" />
                <span>R&amp;D DSP &amp; IGBT Rewards 2000 / 2002 / 2005</span>
              </span>
            </div>
          </div>

          <div className="pt-6 space-y-4 text-slate-700 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
            {ABOUT_ELYOUSIF_SECTION.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 32)}>{paragraph}</p>
            ))}
          </div>
        </div>

        <AdSenseUnit slot={ADSENSE_DISPLAY_SLOT} format="auto" />

        <div
          dir="rtl"
          className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 space-y-7"
        >
          <div>
            <p className="text-sm font-semibold text-[#2F8512] dark:text-[#6ee755] mb-1.5 inline-flex items-center gap-1.5">
              <Zap className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>دليل هندسي متكامل</span>
            </p>
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
              {ABOUT_UPS_GUIDE_AR.heading}
            </h3>
            <p className="text-slate-700 dark:text-slate-300 text-sm sm:text-base leading-relaxed mt-3">
              {ABOUT_UPS_GUIDE_AR.outageIntro}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-xl p-5">
              <h4 className="text-base font-bold text-slate-900 dark:text-white mb-3">
                مشاكل استخدام مولد الديزل التقليدي:
              </h4>
              <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {ABOUT_UPS_GUIDE_AR.generatorProblems.map((problem) => (
                  <li key={problem.slice(0, 24)} className="flex items-start gap-2">
                    <span className="text-red-600 dark:text-red-400 font-bold mt-0.5">•</span>
                    <span>{problem}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-xl p-5">
              <h4 className="text-base font-bold text-[#1D3396] dark:text-blue-400 mb-3">
                {ABOUT_UPS_GUIDE_AR.whyUpsHeading}
              </h4>
              <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {ABOUT_UPS_GUIDE_AR.whyUpsPoints.map((point) => (
                  <li key={point} className="flex items-start gap-2">
                    <CheckCircle2
                      className="w-4 h-4 text-[#2F8512] dark:text-[#6ee755] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-2">
            <h4 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
              {ABOUT_UPS_GUIDE_AR.whatIsUpsHeading}
            </h4>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              {ABOUT_UPS_GUIDE_AR.whatIsUpsBody}
            </p>
          </div>

          <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
            <h4 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white mb-4">
              {ABOUT_UPS_GUIDE_AR.componentsHeading}
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {ABOUT_UPS_GUIDE_AR.componentsList.map((comp) => (
                <div
                  key={comp.name}
                  className="bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-xl p-4"
                >
                  <h5 className="text-sm font-bold text-[#1D3396] dark:text-blue-400 mb-1.5">
                    {comp.name}
                  </h5>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {comp.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
            <h4 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white mb-4">
              {ABOUT_UPS_GUIDE_AR.typesHeading}
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {ABOUT_UPS_GUIDE_AR.typesList.map((upsType) => (
                <div
                  key={upsType.name}
                  className="bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-xl p-4"
                >
                  <h5 dir="ltr" className="text-sm font-bold text-slate-900 dark:text-white mb-2 text-start">
                    {upsType.name}
                  </h5>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {upsType.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <AdSenseUnit slot={ADSENSE_DISPLAY_SLOT} format="auto" />

        <div id="warranty" className="pt-2">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-6">
            <div>
              <p className="text-sm font-semibold text-[#2F8512] dark:text-[#6ee755] mb-2 inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{strings.about.warrantyKicker}</span>
              </p>
              <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
                {strings.about.warrantyTitle}
              </h3>
              <p className="text-slate-600 dark:text-slate-300 mt-2 max-w-2xl">
                {strings.about.warrantySubtitle}
              </p>
            </div>

            <a
              href={warrantyInquiryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-[#1D3396] dark:text-blue-400 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto"
            >
              {strings.about.askWarranty} ({WHATSAPP_NUMBER_LOCAL})
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {WARRANTY_PILLARS.map((pillar) => (
              <div
                key={pillar.code}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-xs font-semibold text-[#1D3396] dark:text-blue-400 tabular-nums">
                    {pillar.code}
                  </span>
                  <h4 className="text-base font-bold text-slate-900 dark:text-white mt-2 mb-2.5">
                    {pillar.title}
                  </h4>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
