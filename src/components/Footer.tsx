import { Facebook, Star } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  FACEBOOK_URL,
  GOOGLE_MAPS_REVIEW_URL,
  GOOGLE_MAPS_URL,
  WEBSITE_DISPLAY,
  WEBSITE_URL,
  WHATSAPP_BASE_URL,
  WHATSAPP_NUMBER_LOCAL,
} from '../data/elYousifData';
import { NAV_PAGES, type PageId } from './Navbar';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const { strings } = useLanguage();

  const navLabels: Record<PageId, string> = {
    home: strings.nav.home,
    about: strings.nav.about,
    products: strings.nav.products,
    offers: strings.nav.offers,
    maintenance: strings.nav.maintenance,
    clients: strings.nav.clients,
    contacts: strings.nav.contacts,
    downloads: strings.nav.downloads,
  };

  return (
    <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 flex flex-col md:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
        <div className="flex flex-wrap items-center justify-center md:justify-start gap-2.5">
          <span className="font-[family-name:var(--font-display)] font-bold text-[#1D3396] dark:text-blue-400">
            El Yousif
          </span>
          <span aria-hidden="true">·</span>
          <span>{strings.footer.tagline}</span>
          <span aria-hidden="true">·</span>
          <a
            href={WEBSITE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs text-slate-500 dark:text-slate-400 hover:text-[#1D3396] dark:hover:text-blue-400 transition-colors"
          >
            {WEBSITE_DISPLAY}
          </a>
          <span aria-hidden="true">·</span>
          <a
            href={GOOGLE_MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-slate-500 dark:text-slate-400 hover:text-[#1D3396] dark:hover:text-blue-400 transition-colors"
          >
            {strings.footer.hq}
          </a>
          <span aria-hidden="true">·</span>
          <a
            href={FACEBOOK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#1D3396] dark:text-blue-400 hover:underline whitespace-nowrap"
          >
            <Facebook className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{strings.footer.facebook}</span>
          </a>
          <span aria-hidden="true">·</span>
          <a
            href={GOOGLE_MAPS_REVIEW_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-semibold text-amber-700 dark:text-amber-300 hover:underline whitespace-nowrap"
          >
            <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500 shrink-0" aria-hidden="true" />
            <span>{strings.nav.rate}</span>
          </a>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4">
          {NAV_PAGES.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(item.id);
              }}
              className="hover:text-[#1D3396] dark:hover:text-blue-400 transition-colors whitespace-nowrap"
            >
              {navLabels[item.id]}
            </a>
          ))}
          <a
            href="tel:+201000084124"
            className="font-mono font-semibold text-[#1D3396] dark:text-blue-400 hover:underline whitespace-nowrap tabular-nums"
          >
            {strings.contacts.callDirect}: {WHATSAPP_NUMBER_LOCAL}
          </a>
          <a
            href={WHATSAPP_BASE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono font-semibold text-[#2F8512] dark:text-[#6ee755] hover:underline whitespace-nowrap tabular-nums"
          >
            {strings.nav.whatsapp}: {WHATSAPP_NUMBER_LOCAL}
          </a>
        </div>
      </div>
    </footer>
  );
}
