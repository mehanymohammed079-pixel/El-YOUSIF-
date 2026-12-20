import { Download } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface PWAInstallButtonProps {
  onClick?: () => void;
}

export function PWAInstallButton({ onClick }: PWAInstallButtonProps) {
  const { strings } = useLanguage();

  return (
    <a
      href="#downloads"
      onClick={(e) => {
        if (onClick) {
          e.preventDefault();
          onClick();
        }
      }}
      className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-semibold text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1D3396]"
    >
      <Download className="w-4 h-4 text-[#1D3396] dark:text-blue-400 shrink-0" aria-hidden="true" />
      <span>{strings.hero.installApp}</span>
    </a>
  );
}
