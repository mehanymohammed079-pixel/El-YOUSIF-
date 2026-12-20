import { Download, FileText, MessageCircle, Minus, Plus, Search } from 'lucide-react';
import { Fragment, useMemo, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import {
  PRODUCTS,
  PRODUCT_CATEGORIES,
  WHATSAPP_NUMBER_LOCAL,
  buildWhatsAppUrl,
  type ProductCategory,
  type ProductItem,
} from '../data/elYousifData';
import { ADSENSE_DISPLAY_SLOT, AdSenseUnit } from './AdSenseUnit';

const MAX_QTY = 100000;

interface ProductsSectionProps {
  cartQuantities: Record<string, number>;
  onIncrementProduct: (id: string) => void;
  onDecrementProduct: (id: string) => void;
  onSetProductQuantity: (id: string, qty: number) => void;
  onClearSelection: () => void;
}

export function ProductsSection({
  cartQuantities,
  onIncrementProduct,
  onDecrementProduct,
  onSetProductQuantity,
  onClearSelection,
}: ProductsSectionProps) {
  const { strings } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<'all' | ProductCategory>('all');
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [draftInputs, setDraftInputs] = useState<Record<string, string>>({});
  const [activeImageByProduct, setActiveImageByProduct] = useState<Record<string, number>>({});

  const categoryLabels: Record<'all' | ProductCategory, string> = {
    all: strings.products.catAll,
    meta: strings.products.catMeta,
    delta: strings.products.catDelta,
    stabilizer: strings.products.catStabilizer,
    battery: strings.products.catBattery,
    solar: strings.products.catSolar,
  };

  const availableSubcategories = useMemo(() => {
    const pool =
      selectedCategory === 'all'
        ? PRODUCTS
        : PRODUCTS.filter((p) => p.category === selectedCategory);
    return Array.from(new Set(pool.map((p) => p.subcategory)));
  }, [selectedCategory]);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const matchesCategory =
        selectedCategory === 'all' || product.category === selectedCategory;
      if (!matchesCategory) return false;
      const matchesSubcategory =
        selectedSubcategory === 'all' || product.subcategory === selectedSubcategory;
      if (!matchesSubcategory) return false;
      if (!query) return true;
      return (
        product.name.toLowerCase().includes(query) ||
        product.categoryLabel.toLowerCase().includes(query) ||
        product.subcategory.toLowerCase().includes(query) ||
        product.topology.toLowerCase().includes(query) ||
        product.capacityRange.toLowerCase().includes(query) ||
        product.summary.toLowerCase().includes(query) ||
        product.highlights.some((h) => h.toLowerCase().includes(query))
      );
    });
  }, [selectedCategory, selectedSubcategory, searchQuery]);

  const selectedEntries = useMemo(
    () =>
      PRODUCTS.filter((product) => (cartQuantities[product.id] ?? 0) > 0).map((product) => ({
        product,
        qty: cartQuantities[product.id],
      })),
    [cartQuantities]
  );

  const totalUnits = useMemo(
    () => selectedEntries.reduce((sum, entry) => sum + entry.qty, 0),
    [selectedEntries]
  );

  const getProductWhatsAppUrl = (product: ProductItem, qty: number) => {
    const qtyNote = qty > 0 ? ` — Quantity: ${qty.toLocaleString()} unit(s)` : '';
    return buildWhatsAppUrl(
      `Hello El Yousif, I would like specifications and availability details for: [${product.categoryLabel} · ${product.subcategory}] ${product.name} (${product.capacityRange})${qtyNote}.`
    );
  };

  const bundleWhatsAppUrl = useMemo(() => {
    if (selectedEntries.length === 0) return '';
    const list = selectedEntries
      .map(
        ({ product, qty }, idx) =>
          `${idx + 1}. [${product.categoryLabel}] ${product.name} (${product.capacityRange}) × ${qty.toLocaleString()}`
      )
      .join('\n');
    return buildWhatsAppUrl(
      `Hello El Yousif, please share technical details and quotation for the following products:\n${list}`
    );
  }, [selectedEntries]);

  const handleCategoryChange = (cat: 'all' | ProductCategory) => {
    setSelectedCategory(cat);
    setSelectedSubcategory('all');
  };

  const handleQtyInputChange = (id: string, rawValue: string) => {
    const digitsOnly = rawValue.replace(/[^\d]/g, '');
    if (digitsOnly === '') {
      setDraftInputs((prev) => ({ ...prev, [id]: '' }));
      return;
    }
    const parsed = Math.min(MAX_QTY, Math.max(1, parseInt(digitsOnly, 10)));
    setDraftInputs((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
    onSetProductQuantity(id, parsed);
  };

  const handleQtyInputBlur = (id: string) => {
    if (id in draftInputs) {
      setDraftInputs((prev) => {
        const next = { ...prev };
        delete next[id];
        return next;
      });
      if ((cartQuantities[id] ?? 0) < 1) {
        onSetProductQuantity(id, 1);
      }
    }
  };

  return (
    <section
      id="products"
      className="py-12 lg:py-16 bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-6">
          <div>
            <p className="text-sm font-semibold text-[#1D3396] dark:text-blue-400 mb-2">
              {strings.products.kicker}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
              {strings.products.title}
            </h2>
            <p className="text-slate-600 dark:text-slate-300 mt-2 max-w-2xl">
              {strings.products.subtitle} (
              <span className="font-mono">{WHATSAPP_NUMBER_LOCAL}</span>)
            </p>
          </div>
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-3">
          <div
            role="tablist"
            aria-label="Product categories"
            data-no-swipe="true"
            className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg"
          >
            {PRODUCT_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleCategoryChange(category.id)}
                  className={`px-2.5 sm:px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#1D3396] text-white'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-white dark:hover:bg-slate-800'
                  }`}
                >
                  {categoryLabels[category.id]}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-72" data-no-swipe="true">
            <Search
              className="w-4 h-4 text-slate-400 absolute start-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={strings.products.searchPlaceholder}
              aria-label={strings.products.searchPlaceholder}
              className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg ps-10 pe-4 py-2 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:bg-white dark:focus:bg-slate-800 focus:border-[#1D3396] dark:focus:border-blue-400 focus:ring-2 focus:ring-[#1D3396]/15"
            />
          </div>
        </div>

        {availableSubcategories.length > 1 ? (
          <div
            data-no-swipe="true"
            className="flex flex-wrap items-center gap-1.5 mb-6"
            aria-label="Subcategories filter"
          >
            <button
              type="button"
              onClick={() => setSelectedSubcategory('all')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors cursor-pointer ${
                selectedSubcategory === 'all'
                  ? 'bg-[#2F8512] text-white border-[#2F8512]'
                  : 'bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {strings.products.allSubcategories}
            </button>
            {availableSubcategories.map((sub) => {
              const isActive = selectedSubcategory === sub;
              return (
                <button
                  key={sub}
                  type="button"
                  onClick={() => setSelectedSubcategory(sub)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#2F8512] text-white border-[#2F8512]'
                      : 'bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  {sub}
                </button>
              );
            })}
          </div>
        ) : null}

        {filteredProducts.length === 0 ? (
          selectedCategory === 'solar' && !searchQuery.trim() ? (
            <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-8 sm:p-10 text-center">
              <p className="text-xs font-bold uppercase tracking-wider text-[#2F8512] dark:text-[#6ee755] mb-2">
                {strings.products.catSolar}
              </p>
              <p className="text-slate-900 dark:text-white text-lg font-bold mb-2">
                {strings.products.solarEmptyTitle}
              </p>
              <p className="text-sm text-slate-600 dark:text-slate-300 max-w-xl mx-auto mb-6">
                {strings.products.solarEmptySubtitle}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <a
                  href={buildWhatsAppUrl(
                    'Hello El Yousif, I would like information about Solar Energy systems and solutions.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#2F8512] hover:bg-[#23680C] rounded-lg transition-colors"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>
                    {strings.products.whatsappInquiry} ({WHATSAPP_NUMBER_LOCAL})
                  </span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory('all');
                    setSelectedSubcategory('all');
                    setSearchQuery('');
                  }}
                  className="px-4 py-2.5 text-sm font-semibold text-white bg-[#1D3396] hover:bg-[#14236B] rounded-lg transition-colors cursor-pointer"
                >
                  {strings.products.showAll}
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-10 text-center">
              <p className="text-slate-800 dark:text-slate-100 font-medium mb-2">
                {strings.products.noMatchTitle}
              </p>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-5">
                {strings.products.noMatchSubtitle}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('all');
                  setSelectedSubcategory('all');
                  setSearchQuery('');
                }}
                className="px-4 py-2 text-sm font-semibold text-white bg-[#1D3396] hover:bg-[#14236B] rounded-lg transition-colors cursor-pointer"
              >
                {strings.products.showAll}
              </button>
            </div>
          )
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filteredProducts.map((product, index) => {
              const qty = cartQuantities[product.id] ?? 0;
              const isSelected = qty > 0;
              const displayValue = product.id in draftInputs ? draftInputs[product.id] : String(qty);
              const activeImgIdx = activeImageByProduct[product.id] ?? 0;
              const currentImage = product.images[activeImgIdx] ?? product.images[0];
              const showAdAfterPair =
                (index + 1) % 2 === 0 && index < filteredProducts.length - 1;

              return (
                <Fragment key={product.id}>
                <article
                  className={`rounded-xl border overflow-hidden flex flex-col justify-between transition-colors ${
                    isSelected
                      ? 'border-[#2F8512] dark:border-[#6ee755] bg-white dark:bg-slate-900'
                      : 'bg-slate-50 dark:bg-slate-900/70 border-slate-200 dark:border-slate-800'
                  }`}
                >
                  <div>
                    {currentImage ? (
                      <div className="bg-white border-b border-slate-200 dark:border-slate-800 p-4 flex flex-col items-center justify-center">
                        <div className="w-full h-44 flex items-center justify-center">
                          <img
                            src={currentImage}
                            alt={`${product.categoryLabel} ${product.name}`}
                            loading="lazy"
                            className="max-h-40 w-auto object-contain"
                          />
                        </div>
                        {product.images.length > 1 ? (
                          <div
                            data-no-swipe="true"
                            className="mt-2.5 flex items-center justify-center gap-1.5"
                          >
                            {product.images.map((imgUrl, idx) => (
                              <button
                                key={imgUrl}
                                type="button"
                                onClick={() =>
                                  setActiveImageByProduct((prev) => ({
                                    ...prev,
                                    [product.id]: idx,
                                  }))
                                }
                                aria-label={`View image ${idx + 1} for ${product.name}`}
                                className={`w-8 h-8 rounded border p-0.5 bg-white transition-colors cursor-pointer ${
                                  idx === activeImgIdx
                                    ? 'border-[#1D3396] ring-1 ring-[#1D3396]'
                                    : 'border-slate-200 opacity-70 hover:opacity-100'
                                }`}
                              >
                                <img
                                  src={imgUrl}
                                  alt=""
                                  className="w-full h-full object-contain"
                                />
                              </button>
                            ))}
                          </div>
                        ) : null}
                      </div>
                    ) : null}

                    <div className="p-5">
                      <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mb-2">
                        <span className="font-bold text-[#1D3396] dark:text-blue-400">
                          {product.categoryLabel}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{product.subcategory}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono text-slate-700 dark:text-slate-200 tabular-nums">
                          {product.capacityRange}
                        </span>
                      </div>

                      <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">
                        {product.name}
                      </h3>
                      <p className="text-xs font-medium text-[#2F8512] dark:text-[#6ee755] mb-3">
                        {product.topology}
                      </p>

                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed pb-3.5 border-b border-slate-200 dark:border-slate-800 mb-3.5">
                        {product.summary}
                      </p>

                      <ul className="space-y-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 mb-3.5">
                        {product.highlights.map((item) => (
                          <li key={item} className="leading-relaxed">
                            {item}
                          </li>
                        ))}
                      </ul>

                      {product.whatsInBox ? (
                        <p className="text-xs text-slate-500 dark:text-slate-400 mb-3.5">
                          <span className="font-semibold text-slate-700 dark:text-slate-300">
                            {strings.products.whatsInBoxLabel}:
                          </span>{' '}
                          {product.whatsInBox}
                        </p>
                      ) : null}

                      {product.pdfs.length > 0 ? (
                        <div className="space-y-1.5 pt-2 border-t border-slate-200/70 dark:border-slate-800">
                          <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-1">
                            <FileText className="w-3.5 h-3.5 text-[#1D3396] dark:text-blue-400" aria-hidden="true" />
                            <span>{strings.products.downloadCatalog}</span>
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {product.pdfs.map((pdf) => (
                              <a
                                key={pdf.url}
                                href={pdf.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                download
                                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-[#1D3396] dark:text-blue-300 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 rounded-md transition-colors"
                              >
                                <Download className="w-3 h-3 shrink-0" aria-hidden="true" />
                                <span>{pdf.label}</span>
                              </a>
                            ))}
                          </div>
                        </div>
                      ) : null}
                    </div>
                  </div>

                  <div className="px-4 sm:px-5 py-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center gap-2 sm:gap-2.5 bg-white/60 dark:bg-slate-900/50">
                    <a
                      href={getProductWhatsAppUrl(product, qty)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 min-w-[140px] inline-flex items-center justify-center gap-2 min-h-[44px] px-3.5 sm:px-4 py-2.5 text-sm font-semibold text-white bg-[#2F8512] hover:bg-[#23680C] rounded-xl transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{strings.products.whatsappInquiry}</span>
                    </a>

                    {isSelected ? (
                      <div
                        data-no-swipe="true"
                        className="inline-flex items-center min-h-[44px] bg-slate-900 dark:bg-slate-800 text-white rounded-xl border border-slate-900 dark:border-slate-600 shrink-0"
                        aria-label={`${product.name} ${strings.products.qtyLabel}`}
                      >
                        <button
                          type="button"
                          onClick={() => onDecrementProduct(product.id)}
                          aria-label={`Decrease ${product.name} quantity`}
                          className="p-2 sm:p-2.5 hover:bg-slate-800 dark:hover:bg-slate-700 rounded-s-xl transition-colors cursor-pointer touch-manipulation"
                        >
                          <Minus className="w-4 h-4" aria-hidden="true" />
                        </button>

                        <input
                          type="number"
                          inputMode="numeric"
                          min={1}
                          max={MAX_QTY}
                          value={displayValue}
                          onChange={(e) => handleQtyInputChange(product.id, e.target.value)}
                          onBlur={() => handleQtyInputBlur(product.id)}
                          aria-label={`${product.name} ${strings.products.qtyLabel}`}
                          title={strings.products.qtyLabel}
                          className="w-12 sm:w-16 bg-transparent text-center font-mono text-xs sm:text-sm font-bold text-white tabular-nums focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                        />

                        <button
                          type="button"
                          disabled={qty >= MAX_QTY}
                          onClick={() => {
                            setDraftInputs((prev) => {
                              const next = { ...prev };
                              delete next[product.id];
                              return next;
                            });
                            onIncrementProduct(product.id);
                          }}
                          aria-label={`Increase ${product.name} quantity up to 100000`}
                          title={strings.products.qtyLabel}
                          className="p-2.5 hover:bg-slate-800 dark:hover:bg-slate-700 disabled:opacity-40 rounded-e-xl transition-colors cursor-pointer touch-manipulation"
                        >
                          <Plus className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onIncrementProduct(product.id)}
                        aria-label={`Add ${product.name} to inquiry cart`}
                        className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2.5 text-sm font-semibold rounded-xl border bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-100 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <Plus className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>{strings.products.add}</span>
                      </button>
                    )}
                  </div>
                </article>
                {showAdAfterPair ? (
                  <div className="col-span-full">
                    <AdSenseUnit
                      slot={ADSENSE_DISPLAY_SLOT}
                      format="auto"
                      className="my-2"
                    />
                  </div>
                ) : null}
                </Fragment>
              );
            })}
          </div>
        )}

        {selectedEntries.length > 0 ? (
          <div className="mt-8 bg-slate-50 dark:bg-slate-900 border border-[#2F8512] dark:border-[#6ee755] rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-sm font-bold text-slate-900 dark:text-white">
                {strings.products.cartSummaryTitle} ({selectedEntries.length} ·{' '}
                <span className="font-mono tabular-nums">{totalUnits.toLocaleString()}</span>)
              </p>
              <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                {selectedEntries
                  .map(({ product, qty }) => `${product.name} × ${qty.toLocaleString()}`)
                  .join(' · ')}{' '}
                <button
                  type="button"
                  onClick={onClearSelection}
                  className="text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white underline underline-offset-4 ms-2 cursor-pointer"
                >
                  {strings.products.clearCart}
                </button>
              </p>
            </div>

            <a
              href={bundleWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#2F8512] hover:bg-[#23680C] rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>
                {strings.products.sendCartWhatsApp} ({WHATSAPP_NUMBER_LOCAL})
              </span>
            </a>
          </div>
        ) : null}
      </div>
    </section>
  );
}
