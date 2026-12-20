import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Facebook,
  MessageCircle,
  Star,
  Zap,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import {
  FACEBOOK_URL,
  GOOGLE_MAPS_REVIEW_URL,
  HERO_SLIDESHOW_IMAGES,
  HOME_COMPANY_PARAGRAPHS,
  HOME_STRATEGY_INTRO,
  HOME_STRATEGY_POLICIES,
  WHATSAPP_BASE_URL,
  WHATSAPP_NUMBER_LOCAL,
} from '../data/elYousifData';
import { ADSENSE_DISPLAY_SLOT, AdSenseUnit } from './AdSenseUnit';
import type { PageId } from './Navbar';
import { PWAInstallButton } from './PWAInstallButton';

interface HeroSectionProps {
  onNavigate: (page: PageId) => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const { strings } = useLanguage();
  const [activeSlide, setActiveSlide] = useState(0);
  const [failedSlides, setFailedSlides] = useState<Record<number, boolean>>({});
  const totalSlides = HERO_SLIDESHOW_IMAGES.length;

  useEffect(() => {
    const timerId = window.setTimeout(() => {
      setActiveSlide((prev) => (prev + 1) % totalSlides);
    }, 3000);
    return () => window.clearTimeout(timerId);
  }, [activeSlide, totalSlides]);

  const handlePrevSlide = () => {
    setActiveSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const handleNextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % totalSlides);
  };

  const trustMetrics = [
    { value: '1990', label: '11,500 m² Industrial Production Facility' },
    { value: '3 Years', label: strings.hero.metricWarrantyLabel },
    { value: '600 VA – 3000 kVA', label: strings.hero.metricRangeLabel },
    { value: WHATSAPP_NUMBER_LOCAL, label: strings.hero.metricWhatsAppLabel },
  ];

  const quickPages: Array<{ id: PageId; title: string; summary: string }> = [
    {
      id: 'about',
      title: strings.nav.about,
      summary: strings.about.warrantySubtitle,
    },
    {
      id: 'products',
      title: strings.nav.products,
      summary: strings.products.subtitle,
    },
    {
      id: 'offers',
      title: strings.offers.title,
      summary: strings.offers.empty,
    },
    {
      id: 'maintenance',
      title: strings.nav.maintenance,
      summary: strings.maintenance.subtitle,
    },
    {
      id: 'clients',
      title: strings.nav.clients,
      summary: strings.clients.subtitle,
    },
    {
      id: 'contacts',
      title: strings.nav.contacts,
      summary: strings.contacts.subtitle,
    },
  ];

  return (
    <section id="home" className="bg-white dark:bg-slate-950 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-sm font-semibold text-[#2F8512] dark:text-[#6ee755] mb-2.5">
              {strings.hero.kicker}
            </p>
            <h1 className="text-[clamp(2rem,3.5vw,3rem)] font-bold leading-[1.15] tracking-tight text-slate-900 dark:text-white mb-4 max-w-xl">
              El Yousif Technology and Advanced Energy
            </h1>
            <p
              dir="ltr"
              className="text-base text-slate-600 dark:text-slate-300 leading-relaxed mb-6 max-w-2xl"
            >
              {HOME_COMPANY_PARAGRAPHS[0]}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('products')}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-semibold text-white bg-[#1D3396] hover:bg-[#14236B] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1D3396]"
              >
                <span>{strings.hero.exploreProducts}</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>

              <a
                href={WHATSAPP_BASE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-semibold text-[#2F8512] dark:text-[#6ee755] bg-slate-50 dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#2F8512]"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  {strings.nav.whatsapp} {WHATSAPP_NUMBER_LOCAL}
                </span>
              </a>

              <a
                href={FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 text-sm font-semibold text-[#1D3396] dark:text-blue-300 bg-slate-50 dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <Facebook className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{strings.hero.facebookPage}</span>
              </a>

              <PWAInstallButton onClick={() => onNavigate('downloads')} />
            </div>
          </div>

          <div className="lg:col-span-5 flex" data-no-swipe="true">
            <div className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:p-5 flex flex-col justify-between">
              <div
                dir="ltr"
                className="relative w-full h-[380px] sm:h-[440px] lg:h-[460px] rounded-xl bg-white border border-slate-100 dark:border-slate-800 overflow-hidden"
              >
                {HERO_SLIDESHOW_IMAGES.map((slide, index) => {
                  const isActive = index === activeSlide;
                  const isPrevious = (activeSlide - 1 + totalSlides) % totalSlides === index;
                  const slideTransformClass = isActive
                    ? 'opacity-100 translate-x-0 scale-100 z-10'
                    : isPrevious
                      ? 'opacity-0 -translate-x-6 scale-[0.98] z-0 pointer-events-none'
                      : 'opacity-0 translate-x-6 scale-[0.98] z-0 pointer-events-none';

                  return (
                    <div
                      key={slide.src}
                      aria-hidden={!isActive}
                      className={`absolute inset-0 flex items-center justify-center p-1.5 transition-all duration-700 ease-in-out ${slideTransformClass}`}
                    >
                      {!failedSlides[index] ? (
                        <img
                          src={slide.src}
                          alt={slide.alt}
                          loading={index < 2 ? 'eager' : 'lazy'}
                          decoding="async"
                          onError={() =>
                            setFailedSlides((prev) => ({
                              ...prev,
                              [index]: true,
                            }))
                          }
                          className="w-full h-full object-contain rounded-lg select-none"
                        />
                      ) : (
                        <div className="w-full h-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg flex flex-col items-center justify-center text-center p-6">
                          <Zap className="w-9 h-9 text-[#2F8512] dark:text-[#6ee755] mb-2.5" aria-hidden="true" />
                          <span className="font-[family-name:var(--font-display)] text-xl font-bold text-[#1D3396] dark:text-blue-400">
                            El Yousif
                          </span>
                          <span className="text-xs text-[#2F8512] dark:text-[#6ee755] mt-1">
                            {strings.footer.tagline}
                          </span>
                        </div>
                      )}
                    </div>
                  );
                })}

                <button
                  type="button"
                  onClick={handlePrevSlide}
                  aria-label="Previous image"
                  className="absolute left-2 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-white/90 hover:bg-white text-slate-800 border border-slate-200 shadow-sm flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={handleNextSlide}
                  aria-label="Next image"
                  className="absolute right-2 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-white/90 hover:bg-white text-slate-800 border border-slate-200 shadow-sm flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <div className="pt-3.5 mt-3 border-t border-slate-200 dark:border-slate-800 flex flex-col items-center gap-2.5">
                <div dir="ltr" className="flex items-center justify-center gap-1.5" role="tablist" aria-label="Showcase slides">
                  {HERO_SLIDESHOW_IMAGES.map((slide, index) => {
                    const isActive = index === activeSlide;
                    return (
                      <button
                        key={slide.src}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-label={`Slide ${index + 1}`}
                        onClick={() => setActiveSlide(index)}
                        className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                          isActive
                            ? 'w-5 bg-[#1D3396] dark:bg-blue-400'
                            : 'w-1.5 bg-slate-300 dark:bg-slate-600 hover:bg-slate-400 dark:hover:bg-slate-500'
                        }`}
                      />
                    );
                  })}
                </div>
                <span className="text-xs text-slate-500 dark:text-slate-400 text-center">
                  {strings.hero.hqLocation}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div
          dir="ltr"
          className="mt-9 bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 space-y-4"
        >
          <div className="space-y-3 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
            {HOME_COMPANY_PARAGRAPHS.slice(1).map((paragraph) => (
              <p key={paragraph.slice(0, 32)}>{paragraph}</p>
            ))}
          </div>

          <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
            <p className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white mb-3">
              {HOME_STRATEGY_INTRO}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {HOME_STRATEGY_POLICIES.map((policy) => (
                <div
                  key={policy}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 flex items-start gap-2.5"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-[#2F8512] dark:text-[#6ee755] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span className="text-sm font-medium text-slate-800 dark:text-slate-200">
                    {policy}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <AdSenseUnit slot={ADSENSE_DISPLAY_SLOT} format="auto" className="mt-9" />

        <div className="mt-9 pt-6 border-t border-slate-200 dark:border-slate-800 grid grid-cols-2 lg:grid-cols-4 gap-5">
          {trustMetrics.map((metric) => (
            <div key={metric.label} className="flex flex-col gap-0.5">
              <span className="font-mono text-lg sm:text-xl font-semibold text-slate-900 dark:text-white tabular-nums">
                {metric.value}
              </span>
              <span className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                {metric.label}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-9 pt-7 border-t border-slate-200 dark:border-slate-800">
          <div className="mb-8 bg-amber-50/70 dark:bg-amber-950/25 border border-amber-200 dark:border-amber-800/70 rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start sm:items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-amber-100 dark:bg-amber-900/60 flex items-center justify-center shrink-0">
                <Star
                  className="w-5 h-5 fill-amber-500 text-amber-500"
                  aria-hidden="true"
                />
              </div>
              <div>
                <h2 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                  {strings.hero.rateHq}
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-0.5">
                  {strings.hero.ratePrompt}
                </p>
              </div>
            </div>

            <a
              href={GOOGLE_MAPS_REVIEW_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[42px] px-5 py-2 text-sm font-bold text-amber-900 dark:text-amber-100 bg-amber-400/90 hover:bg-amber-400 dark:bg-amber-600 dark:hover:bg-amber-500 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <Star className="w-4 h-4 fill-current shrink-0" aria-hidden="true" />
              <span>{strings.nav.rate}</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>
          </div>

          <AdSenseUnit slot={ADSENSE_DISPLAY_SLOT} format="auto" className="mb-8" />

          <p className="text-sm font-semibold text-[#1D3396] dark:text-blue-400 mb-4">
            {strings.hero.browseSections}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {quickPages.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className="text-start bg-slate-50 dark:bg-slate-900 hover:bg-white dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 hover:border-[#1D3396] dark:hover:border-blue-400 rounded-xl p-4 flex flex-col justify-between transition-colors cursor-pointer group"
              >
                <div>
                  <h2 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-[#1D3396] dark:group-hover:text-blue-400 mb-1">
                    {item.title}
                  </h2>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-2">
                    {item.summary}
                  </p>
                </div>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#1D3396] dark:text-blue-400">
                  <span>{strings.hero.openPage}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
