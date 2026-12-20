import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import {
  BUILTIN_TRANSLATIONS,
  EN_STRINGS,
  WORLD_LANGUAGES,
  type UIStrings,
} from '../i18n/translations';

interface LanguageContextValue {
  languageCode: string;
  languageLabel: string;
  dir: 'ltr' | 'rtl';
  strings: UIStrings;
  isTranslating: boolean;
  translateError: string;
  setLanguage: (codeOrName: string) => Promise<void>;
}

const LANGUAGE_STORAGE_KEY = 'el_yousif_ui_lang';
const TRANSLATION_CACHE_KEY = 'el_yousif_ui_lang_cache_v2';

const RTL_CODES = new Set(['ar', 'ur', 'fa', 'he', 'ps', 'sd', 'ku']);

const LanguageContext = createContext<LanguageContextValue | null>(null);

function loadCachedTranslations(): Record<string, { strings: UIStrings; dir: 'ltr' | 'rtl'; label: string }> {
  try {
    const raw = window.localStorage.getItem(TRANSLATION_CACHE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return typeof parsed === 'object' && parsed !== null ? parsed : {};
  } catch {
    return {};
  }
}

function saveCachedTranslation(
  key: string,
  entry: { strings: UIStrings; dir: 'ltr' | 'rtl'; label: string }
): void {
  try {
    const current = loadCachedTranslations();
    current[key] = entry;
    window.localStorage.setItem(TRANSLATION_CACHE_KEY, JSON.stringify(current));
  } catch {
    // Ignore storage errors
  }
}

function mergeWithEnglishDefaults(partial: Partial<UIStrings>): UIStrings {
  return {
    nav: { ...EN_STRINGS.nav, ...(partial.nav || {}) },
    hero: { ...EN_STRINGS.hero, ...(partial.hero || {}) },
    about: { ...EN_STRINGS.about, ...(partial.about || {}) },
    products: { ...EN_STRINGS.products, ...(partial.products || {}) },
    offers: { ...EN_STRINGS.offers, ...(partial.offers || {}) },
    maintenance: { ...EN_STRINGS.maintenance, ...(partial.maintenance || {}) },
    clients: { ...EN_STRINGS.clients, ...(partial.clients || {}) },
    contacts: { ...EN_STRINGS.contacts, ...(partial.contacts || {}) },
    footer: { ...EN_STRINGS.footer, ...(partial.footer || {}) },
    assistant: { ...EN_STRINGS.assistant, ...(partial.assistant || {}) },
    languageModal: { ...EN_STRINGS.languageModal, ...(partial.languageModal || {}) },
    bottomCart: { ...EN_STRINGS.bottomCart, ...(partial.bottomCart || {}) },
    downloads: { ...EN_STRINGS.downloads, ...(partial.downloads || {}) },
  };
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [languageCode, setLanguageCode] = useState<string>(() => {
    try {
      return window.localStorage.getItem(LANGUAGE_STORAGE_KEY) || 'en';
    } catch {
      return 'en';
    }
  });
  const [languageLabel, setLanguageLabel] = useState<string>(() => {
    const saved = (() => {
      try {
        return window.localStorage.getItem(LANGUAGE_STORAGE_KEY) || 'en';
      } catch {
        return 'en';
      }
    })();
    return WORLD_LANGUAGES.find((l) => l.code === saved)?.nativeName || saved;
  });
  const [dir, setDir] = useState<'ltr' | 'rtl'>(() => {
    const saved = (() => {
      try {
        return window.localStorage.getItem(LANGUAGE_STORAGE_KEY) || 'en';
      } catch {
        return 'en';
      }
    })();
    return WORLD_LANGUAGES.find((l) => l.code === saved)?.dir || (RTL_CODES.has(saved) ? 'rtl' : 'ltr');
  });
  const [strings, setStrings] = useState<UIStrings>(() => {
    const saved = (() => {
      try {
        return window.localStorage.getItem(LANGUAGE_STORAGE_KEY) || 'en';
      } catch {
        return 'en';
      }
    })();
    if (BUILTIN_TRANSLATIONS[saved]) {
      return BUILTIN_TRANSLATIONS[saved];
    }
    const cached = loadCachedTranslations()[saved];
    return cached ? mergeWithEnglishDefaults(cached.strings) : EN_STRINGS;
  });
  const [isTranslating, setIsTranslating] = useState(false);
  const [translateError, setTranslateError] = useState('');

  useEffect(() => {
    document.documentElement.lang = languageCode;
    document.documentElement.dir = dir;
  }, [languageCode, dir]);

  const setLanguage = useCallback(async (codeOrName: string) => {
    const clean = codeOrName.trim();
    if (!clean) return;
    const lower = clean.toLowerCase();
    setTranslateError('');

    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, lower);
    } catch {
      // Ignore
    }

    if (BUILTIN_TRANSLATIONS[lower]) {
      const meta = WORLD_LANGUAGES.find((l) => l.code === lower);
      setLanguageCode(lower);
      setLanguageLabel(meta?.nativeName || clean);
      setDir(meta?.dir || (RTL_CODES.has(lower) ? 'rtl' : 'ltr'));
      setStrings(BUILTIN_TRANSLATIONS[lower]);
      return;
    }

    const cached = loadCachedTranslations()[lower];
    if (cached) {
      setLanguageCode(lower);
      setLanguageLabel(cached.label || clean);
      setDir(cached.dir);
      setStrings(mergeWithEnglishDefaults(cached.strings));
      return;
    }

    const knownLang = WORLD_LANGUAGES.find((l) => l.code === lower);
    const targetName = knownLang ? `${knownLang.label} (${knownLang.nativeName})` : clean;

    setIsTranslating(true);
    try {
      const res = await fetch('/api/translate-ui', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          targetLanguage: targetName,
          sourceStrings: EN_STRINGS,
        }),
      });
      const data = (await res.json()) as {
        strings?: Partial<UIStrings>;
        dir?: 'ltr' | 'rtl';
        displayName?: string;
        error?: string;
      };

      if (!res.ok || !data.strings) {
        throw new Error(data.error || 'Could not translate to that language right now.');
      }

      const merged = mergeWithEnglishDefaults(data.strings);
      const nextDir: 'ltr' | 'rtl' =
        data.dir === 'rtl' || RTL_CODES.has(lower) ? 'rtl' : 'ltr';
      const nextLabel = data.displayName || knownLang?.nativeName || clean;

      saveCachedTranslation(lower, {
        strings: merged,
        dir: nextDir,
        label: nextLabel,
      });

      setLanguageCode(lower);
      setLanguageLabel(nextLabel);
      setDir(nextDir);
      setStrings(merged);
    } catch (err) {
      setTranslateError(err instanceof Error ? err.message : 'Translation failed.');
    } finally {
      setIsTranslating(false);
    }
  }, []);

  return (
    <LanguageContext.Provider
      value={{
        languageCode,
        languageLabel,
        dir,
        strings,
        isTranslating,
        translateError,
        setLanguage,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
