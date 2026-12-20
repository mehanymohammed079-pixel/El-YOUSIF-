import { MessageCircle, Moon, Sun } from 'lucide-react';
import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { LOGO_PATH, WHATSAPP_BASE_URL } from '../data/elYousifData';
import { LanguageSwitcher } from './LanguageSwitcher';

export type PageId =
  | 'home'
  | 'about'
  | 'products'
  | 'offers'
  | 'maintenance'
  | 'clients'
  | 'contacts'
  | 'downloads';

export const NAV_PAGES: Array<{ id: PageId; label: string }> = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Youssef' },
  { id: 'products', label: 'Products' },
  { id: 'offers', label: 'Offers' },
  { id: 'maintenance', label: 'Maintenance' },
  { id: 'clients', label: 'Clients List' },
  { id: 'contacts', label: 'Contacts' },
  { id: 'downloads', label: 'Download' },
];

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

export function Navbar({ activePage, onNavigate }: NavbarProps) {
  const { strings } = useLanguage();
  const { isDark, toggleTheme } = useTheme();
  const [logoError, setLogoError] = useState(false);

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
    <header className="sticky top-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm border-b border-slate-200 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-2.5 sm:px-6 lg:px-8 h-16 lg:h-[72px] flex items-center justify-between gap-2 sm:gap-4">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('home');
          }}
          className="flex items-center gap-2 sm:gap-3 min-w-0 shrink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D3396] dark:focus-visible:ring-blue-400 rounded-lg px-1 sm:px-1.5 py-1"
        >
          {!logoError ? (
            <img
              src={LOGO_PATH}
              alt="El Yousif"
              referrerPolicy="no-referrer"
              onError={() => setLogoError(true)}
              className="h-8 sm:h-9 lg:h-11 w-auto object-contain rounded-md bg-white p-0.5 shrink-0"
            />
          ) : null}
          <span className="font-[family-name:var(--font-display)] text-base sm:text-xl lg:text-[22px] font-bold tracking-tight text-[#1D3396] dark:text-blue-400 whitespace-nowrap truncate">
            El Yousif
          </span>
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-3.5 xl:gap-5 text-sm xl:text-[15px] font-semibold"
        >
          {NAV_PAGES.map((item) => {
            const isActive = activePage === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.id);
                }}
                className={`py-2 px-1 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-[#1D3396] dark:text-blue-400 font-bold border-[#2F8512] dark:border-[#6ee755]'
                    : 'text-slate-600 dark:text-slate-300 border-transparent hover:text-[#1D3396] dark:hover:text-blue-400 hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                {navLabels[item.id]}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-1 sm:gap-2.5 shrink-0" data-no-swipe="true">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            aria-pressed={isDark}
            className="inline-flex items-center justify-center min-w-[36px] sm:min-w-[42px] min-h-[36px] sm:min-h-[42px] p-1.5 sm:p-2.5 text-slate-700 dark:text-amber-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 rounded-lg transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D3396] dark:focus-visible:ring-blue-400"
          >
            {isDark ? (
              <Sun className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
            ) : (
              <Moon className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
            )}
          </button>

          <LanguageSwitcher />

          <a
            href={WHATSAPP_BASE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 sm:gap-2 min-h-[36px] sm:min-h-[42px] px-2.5 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-semibold text-white bg-[#2F8512] hover:bg-[#23680C] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#2F8512]"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{strings.nav.whatsapp}</span>
          </a>
        </div>
      </div>

      <nav
        aria-label="Direct Section Navigation"
        className="lg:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-2 overflow-x-auto"
      >
        <div className="flex items-center gap-4 min-w-max">
          {NAV_PAGES.map((item) => {
            const isActive = activePage === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.id);
                }}
                className={`py-2 px-1.5 text-sm font-semibold border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-[#1D3396] dark:text-blue-400 font-bold border-[#2F8512] dark:border-[#6ee755]'
                    : 'text-slate-600 dark:text-slate-300 border-transparent hover:text-[#1D3396] dark:hover:text-blue-400'
                }`}
              >
                {navLabels[item.id]}
              </a>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
