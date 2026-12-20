import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

declare global {
  interface Window {
    adsbygoogle?: Array<Record<string, unknown>>;
  }
}

export const ADSENSE_CLIENT_ID = 'ca-pub-3037751975532677';
export const ADSENSE_DISPLAY_SLOT = '9298762639';
export const ADSENSE_MULTIPLEX_SLOT = '8551144403';

export interface AdSenseUnitProps {
  slot: string;
  format?: 'auto' | 'autorelaxed';
  className?: string;
}

/**
 * SPA-safe Google AdSense unit:
 * - Pushes `(window.adsbygoogle = window.adsbygoogle || []).push({})` once per mounted element.
 * - Responsive to container width with zero horizontal overflow.
 * - Displays a concise label ("إعلان" / "Ads") above the unit only while visible.
 * - Automatically collapses/hides itself if unfilled or empty so no blank space remains.
 */
export function AdSenseUnit({
  slot,
  format = 'auto',
  className = '',
}: AdSenseUnitProps) {
  const { languageCode } = useLanguage();
  const insRef = useRef<HTMLModElement | null>(null);
  const pushedRef = useRef(false);
  const [status, setStatus] = useState<'loading' | 'filled' | 'collapsed'>('loading');

  useEffect(() => {
    const ins = insRef.current;
    if (!ins) return;

    const evaluateStatus = () => {
      const adStatus = ins.getAttribute('data-ad-status');
      if (adStatus === 'filled') {
        setStatus('filled');
        return true;
      }
      if (adStatus === 'unfilled') {
        setStatus('collapsed');
        return true;
      }
      return false;
    };

    if (!pushedRef.current && !ins.getAttribute('data-adsbygoogle-status')) {
      pushedRef.current = true;
      try {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      } catch {
        setStatus('collapsed');
        return;
      }
    }

    evaluateStatus();

    const observer = new MutationObserver(() => {
      evaluateStatus();
    });
    observer.observe(ins, {
      attributes: true,
      attributeFilter: ['data-ad-status', 'data-adsbygoogle-status'],
      childList: true,
    });

    // If AdSense never fills (e.g., ad blocker, unapproved domain, or no inventory),
    // collapse the space cleanly so no blank rectangle remains.
    const fallbackTimerId = window.setTimeout(() => {
      if (evaluateStatus()) return;
      const iframe = ins.querySelector('iframe');
      const hasRenderedAd =
        (iframe && iframe.getBoundingClientRect().height > 0) ||
        ins.getBoundingClientRect().height > 20;
      setStatus(hasRenderedAd ? 'filled' : 'collapsed');
    }, 3500);

    return () => {
      observer.disconnect();
      window.clearTimeout(fallbackTimerId);
    };
  }, [slot, format]);

  const label = languageCode === 'ar' ? 'إعلان' : 'Ads';

  if (status === 'collapsed') {
    return null;
  }

  return (
    <div
      data-no-swipe="true"
      className={`w-full max-w-full overflow-hidden ${
        status === 'filled' ? className : 'h-0 overflow-hidden m-0 p-0'
      }`}
    >
      {status === 'filled' ? (
        <p className="text-[11px] font-medium text-slate-400 dark:text-slate-500 text-center mb-1.5 select-none">
          {label}
        </p>
      ) : null}
      <ins
        ref={insRef}
        className="adsbygoogle block w-full max-w-full overflow-hidden"
        data-ad-client={ADSENSE_CLIENT_ID}
        data-ad-slot={slot}
        data-ad-format={format}
        {...(format === 'auto' ? { 'data-full-width-responsive': 'true' } : {})}
      />
    </div>
  );
}
