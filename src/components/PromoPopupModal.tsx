import { X } from 'lucide-react';
import { useEffect, useState } from 'react';

const PROMO_IMAGE_PATH = '/assets/aistudio/1797620937307_c423c819.jpg';
const PROMO_SHOWN_SESSION_KEY = 'el_yousif_promo_shown';
const SHOW_DELAY_MS = 10_000;
const AUTO_CLOSE_SECONDS = 15;

export function PromoPopupModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(AUTO_CLOSE_SECONDS);
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(PROMO_SHOWN_SESSION_KEY) === '1') {
        return;
      }
    } catch {
      // Ignore storage access errors in restricted environments
    }

    const showTimerId = window.setTimeout(() => {
      try {
        window.sessionStorage.setItem(PROMO_SHOWN_SESSION_KEY, '1');
      } catch {
        // Ignore storage access errors in restricted environments
      }
      setSecondsLeft(AUTO_CLOSE_SECONDS);
      setIsOpen(true);
    }, SHOW_DELAY_MS);

    return () => window.clearTimeout(showTimerId);
  }, []);

  useEffect(() => {
    if (!isOpen) {
      setIsVisible(false);
      return;
    }

    const frameId = window.requestAnimationFrame(() => {
      setIsVisible(true);
    });

    return () => window.cancelAnimationFrame(frameId);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    if (secondsLeft <= 0) {
      setIsOpen(false);
      return;
    }

    const countdownId = window.setTimeout(() => {
      setSecondsLeft((prev) => prev - 1);
    }, 1000);

    return () => window.clearTimeout(countdownId);
  }, [isOpen, secondsLeft]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  if (!isOpen || imageFailed) {
    return null;
  }

  return (
    <div
      dir="ltr"
      role="dialog"
      aria-modal="true"
      aria-label="Promotional announcement"
      data-no-swipe="true"
      onClick={() => setIsOpen(false)}
      className={`fixed inset-0 z-50 bg-black/75 backdrop-blur-[2px] flex items-center justify-center p-4 transition-opacity duration-300 ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className={`relative w-full max-w-[380px] sm:max-w-[440px] rounded-2xl overflow-hidden bg-white shadow-2xl ring-1 ring-white/25 transition-all duration-300 ${
          isVisible ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
        }`}
      >
        <div
          aria-live="polite"
          aria-label={`Closes automatically in ${secondsLeft} seconds`}
          className="absolute top-2.5 left-2.5 z-10 w-8 h-8 rounded-full bg-slate-900/80 text-white border border-white/25 backdrop-blur-sm shadow-md flex items-center justify-center text-xs font-bold tabular-nums select-none"
        >
          {secondsLeft}
        </div>

        <button
          type="button"
          onClick={() => setIsOpen(false)}
          aria-label="Close"
          className="absolute top-2.5 right-2.5 z-10 w-8 h-8 rounded-full bg-slate-900/80 hover:bg-slate-900 text-white border border-white/25 backdrop-blur-sm shadow-md flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>

        <img
          src={PROMO_IMAGE_PATH}
          alt="M Developer — We Build Your Website From Zero · Web, App & APK Development — Contact 01099747704 or 01041755243"
          onError={() => setImageFailed(true)}
          className="w-full h-auto max-h-[82vh] object-contain block select-none"
        />
      </div>
    </div>
  );
}
