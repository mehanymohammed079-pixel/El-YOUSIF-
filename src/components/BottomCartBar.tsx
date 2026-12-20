import {
  ChevronDown,
  ChevronUp,
  MessageCircle,
  Minus,
  Phone,
  Plus,
  ShoppingBag,
  Trash2,
} from 'lucide-react';
import { useMemo } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { PRODUCTS, WHATSAPP_NUMBER_LOCAL, buildWhatsAppUrl } from '../data/elYousifData';

const MAX_QTY = 100000;

interface BottomCartBarProps {
  cartQuantities: Record<string, number>;
  isOpen: boolean;
  onToggleOpen: () => void;
  onClose: () => void;
  onIncrementProduct: (id: string) => void;
  onDecrementProduct: (id: string) => void;
  onSetProductQuantity: (id: string, qty: number) => void;
  onRemoveProducts: (ids: string[]) => void;
  onClearCart: () => void;
}

export function BottomCartBar({
  cartQuantities,
  isOpen,
  onToggleOpen,
  onClose,
  onIncrementProduct,
  onDecrementProduct,
  onSetProductQuantity,
  onRemoveProducts,
  onClearCart,
}: BottomCartBarProps) {
  const { strings } = useLanguage();

  const selectedEntries = useMemo(
    () =>
      PRODUCTS.filter((p) => (cartQuantities[p.id] ?? 0) > 0).map((product) => ({
        product,
        qty: cartQuantities[product.id],
      })),
    [cartQuantities]
  );

  const totalUnits = useMemo(
    () => selectedEntries.reduce((sum, item) => sum + item.qty, 0),
    [selectedEntries]
  );

  const cartWhatsAppUrl = useMemo(() => {
    if (selectedEntries.length === 0) return '';
    const list = selectedEntries
      .map(
        ({ product, qty }, idx) =>
          `${idx + 1}. ${product.name} (${product.capacityRange}) × ${qty.toLocaleString()}`
      )
      .join('\n');
    return buildWhatsAppUrl(
      `Hello El Yousif, please share technical details and quotation for the following products:\n${list}`
    );
  }, [selectedEntries]);

  if (selectedEntries.length === 0) {
    return null;
  }

  return (
    <div
      data-no-swipe="true"
      className="fixed bottom-0 inset-x-0 z-40 pointer-events-none"
    >
      {isOpen ? (
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="pointer-events-auto mr-16 sm:mr-24 bg-white dark:bg-slate-900 border border-b-0 border-slate-200 dark:border-slate-700 rounded-t-2xl shadow-2xl pt-4 pb-3 px-3.5 sm:px-5 max-h-[52vh] overflow-y-auto">
            <div className="flex items-center justify-between gap-3 mb-3">
              <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                {strings.bottomCart.drawerTitle} ({selectedEntries.length})
              </h3>
              <button
                type="button"
                onClick={() => {
                  onClearCart();
                  onClose();
                }}
                className="text-xs sm:text-sm font-medium text-red-600 dark:text-red-400 hover:underline cursor-pointer px-2 py-1"
              >
                {strings.products.clearCart}
              </button>
            </div>

            <div className="space-y-2.5">
              {selectedEntries.map(({ product, qty }) => (
                <div
                  key={product.id}
                  className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5"
                >
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-bold text-slate-900 dark:text-white truncate">
                      {product.name}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                      {product.capacityRange} · × {qty.toLocaleString()}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <div className="inline-flex items-center bg-slate-900 dark:bg-slate-950 text-white rounded-lg border border-slate-700">
                      <button
                        type="button"
                        onClick={() => onDecrementProduct(product.id)}
                        aria-label={`Decrease ${product.name} quantity`}
                        className="p-2 hover:bg-slate-800 rounded-s-lg cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                      <input
                        type="number"
                        inputMode="numeric"
                        min={1}
                        max={MAX_QTY}
                        value={qty}
                        onChange={(e) => {
                          const val = parseInt(e.target.value, 10);
                          if (!Number.isNaN(val) && val >= 1) {
                            onSetProductQuantity(product.id, Math.min(MAX_QTY, val));
                          }
                        }}
                        aria-label={`${product.name} quantity`}
                        className="w-16 bg-transparent text-center font-mono text-xs font-bold text-white tabular-nums focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                      />
                      <button
                        type="button"
                        disabled={qty >= MAX_QTY}
                        onClick={() => onIncrementProduct(product.id)}
                        aria-label={`Increase ${product.name} quantity`}
                        className="p-2 hover:bg-slate-800 disabled:opacity-40 rounded-e-lg cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => onRemoveProducts([product.id])}
                      aria-label={`Remove ${product.name}`}
                      className="p-2 text-slate-500 dark:text-slate-400 hover:text-red-600 dark:hover:text-red-400 rounded-lg transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-3 pt-3 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
              <a
                href="tel:+201000084124"
                className="inline-flex items-center gap-1.5 font-mono font-semibold text-[#1D3396] dark:text-blue-400 hover:underline tabular-nums"
              >
                <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{WHATSAPP_NUMBER_LOCAL}</span>
              </a>

              <a
                href={cartWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-[#2F8512] dark:text-[#6ee755] hover:underline"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  {strings.products.sendCartWhatsApp} ({WHATSAPP_NUMBER_LOCAL})
                </span>
              </a>
            </div>
          </div>
        </div>
      ) : null}

      <div className="pointer-events-auto bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-t-2 border-[#2F8512] dark:border-[#6ee755] shadow-[0_-8px_24px_rgba(15,23,42,0.1)] dark:shadow-[0_-8px_24px_rgba(0,0,0,0.45)] transition-colors">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 min-h-16 py-2 flex items-center justify-between gap-2 sm:gap-3">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#1D3396]/10 dark:bg-blue-500/20 text-[#1D3396] dark:text-blue-400 flex items-center justify-center shrink-0 relative">
              <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
              <span className="absolute -top-1.5 -end-1.5 min-w-[20px] h-5 px-1 rounded-full bg-[#2F8512] text-white font-mono text-[11px] font-bold flex items-center justify-center tabular-nums">
                {selectedEntries.length}
              </span>
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white truncate">
                {strings.bottomCart.selectedLabel}:{' '}
                <span className="font-mono text-[#1D3396] dark:text-blue-400 tabular-nums">
                  {selectedEntries.length}
                </span>{' '}
                <span className="font-medium text-slate-500 dark:text-slate-400 font-mono tabular-nums">
                  ({totalUnits.toLocaleString()} {strings.bottomCart.unitsLabel})
                </span>
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-300 truncate">
                {selectedEntries
                  .map(({ product, qty }) => `${product.name} × ${qty.toLocaleString()}`)
                  .join(' · ')}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={onToggleOpen}
              aria-expanded={isOpen}
              className="inline-flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#1D3396] dark:text-blue-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 rounded-xl transition-colors whitespace-nowrap cursor-pointer min-h-[40px]"
            >
              <span>{isOpen ? strings.bottomCart.hideCart : strings.bottomCart.viewCart}</span>
              {isOpen ? (
                <ChevronDown className="w-4 h-4 shrink-0" aria-hidden="true" />
              ) : (
                <ChevronUp className="w-4 h-4 shrink-0" aria-hidden="true" />
              )}
            </button>

            <a
              href={cartWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3.5 py-2 text-xs sm:text-sm font-semibold text-white bg-[#2F8512] hover:bg-[#23680C] rounded-xl transition-colors whitespace-nowrap min-h-[40px]"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="font-mono tabular-nums">{WHATSAPP_NUMBER_LOCAL}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
