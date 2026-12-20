import { Check, Globe, Loader2 } from 'lucide-react';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { WORLD_LANGUAGES } from '../i18n/translations';

export function LanguageSwitcher() {
  const { languageCode, languageLabel, strings, isTranslating, translateError, setLanguage } =
    useLanguage();
  const [open, setOpen] = useState(false);
  const [customLang, setCustomLang] = useState('');
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const handleOutsideClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, [open]);

  const handleSelectLanguage = async (codeOrName: string) => {
    await setLanguage(codeOrName);
    setOpen(false);
  };

  const handleCustomSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const trimmed = customLang.trim();
    if (!trimmed || isTranslating) return;
    await setLanguage(trimmed);
    setCustomLang('');
    setOpen(false);
  };

  return (
    <div ref={containerRef} className="relative shrink-0" data-no-swipe="true">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="true"
        aria-label="Select website language"
        className="inline-flex items-center gap-1 sm:gap-1.5 min-h-[36px] sm:min-h-[42px] px-2 sm:px-3.5 py-1.5 sm:py-2 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D3396] dark:focus-visible:ring-blue-400"
      >
        {isTranslating ? (
          <Loader2
            className="w-4 h-4 animate-spin text-[#1D3396] dark:text-blue-400 shrink-0"
            aria-hidden="true"
          />
        ) : (
          <Globe
            className="w-4 h-4 text-[#1D3396] dark:text-blue-400 shrink-0"
            aria-hidden="true"
          />
        )}
        <span className="max-w-[64px] sm:max-w-[90px] truncate">
          {isTranslating ? strings.languageModal.translating : languageLabel}
        </span>
      </button>

      {open ? (
        <div className="absolute end-0 mt-2 w-72 max-w-[calc(100vw-1.25rem)] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl shadow-xl p-3 z-50">
          <div className="grid grid-cols-2 gap-1 max-h-60 overflow-y-auto pb-2 border-b border-slate-200 dark:border-slate-700">
            {WORLD_LANGUAGES.map((lang) => {
              const isCurrent = languageCode === lang.code;
              return (
                <button
                  key={lang.code}
                  type="button"
                  disabled={isTranslating}
                  onClick={() => void handleSelectLanguage(lang.code)}
                  className={`flex items-center justify-between gap-1.5 px-2.5 py-1.5 text-xs rounded-md transition-colors text-start cursor-pointer disabled:opacity-50 ${
                    isCurrent
                      ? 'bg-[#1D3396] text-white font-semibold'
                      : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <span className="truncate">{lang.nativeName}</span>
                  {isCurrent ? <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" /> : null}
                </button>
              );
            })}
          </div>

          <form onSubmit={(e) => void handleCustomSubmit(e)} className="pt-2.5 space-y-1.5">
            <label
              htmlFor="custom-world-language"
              className="block text-[11px] font-medium text-slate-500 dark:text-slate-400"
            >
              {strings.languageModal.anyLanguageLabel}
            </label>
            <div className="flex items-center gap-1.5">
              <input
                id="custom-world-language"
                type="text"
                value={customLang}
                onChange={(e) => setCustomLang(e.target.value)}
                placeholder={strings.languageModal.anyLanguagePlaceholder}
                disabled={isTranslating}
                className="flex-1 min-w-0 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-md px-2.5 py-1.5 text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:bg-white dark:focus:bg-slate-900 focus:border-[#1D3396] dark:focus:border-blue-400"
              />
              <button
                type="submit"
                disabled={isTranslating || !customLang.trim()}
                className="px-2.5 py-1.5 text-xs font-semibold text-white bg-[#1D3396] hover:bg-[#14236B] disabled:bg-slate-300 dark:disabled:bg-slate-700 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {strings.languageModal.applyBtn}
              </button>
            </div>
            {translateError ? (
              <p role="alert" className="text-[11px] text-red-600 dark:text-red-400">
                {translateError}
              </p>
            ) : null}
          </form>
        </div>
      ) : null}
    </div>
  );
}
