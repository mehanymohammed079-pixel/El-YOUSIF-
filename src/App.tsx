import { useEffect, useRef, useState, type TouchEvent } from 'react';
import { AboutSection } from './components/AboutSection';
import { ADSENSE_MULTIPLEX_SLOT, AdSenseUnit } from './components/AdSenseUnit';
import { AssistantWidget, type CartAddItem } from './components/AssistantWidget';
import { BottomCartBar } from './components/BottomCartBar';
import { ClientsSection } from './components/ClientsSection';
import { ContactSection } from './components/ContactSection';
import { DownloadsSection } from './components/DownloadsSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { MaintenanceSection } from './components/MaintenanceSection';
import { NAV_PAGES, Navbar, type PageId } from './components/Navbar';
import { OffersSection } from './components/OffersSection';
import { OfflineIndicator } from './components/OfflineIndicator';
import { ProductsSection } from './components/ProductsSection';
import { PromoPopupModal } from './components/PromoPopupModal';
import { PRODUCTS } from './data/elYousifData';

const VALID_PRODUCT_IDS = new Set(PRODUCTS.map((p) => p.id));
const LEGACY_CART_STORAGE_KEY = 'el_yousif_cart_ids';
const CART_QUANTITIES_STORAGE_KEY = 'el_yousif_cart_quantities';
export const MAX_CART_QTY = 100000;

function getPageFromHash(): PageId {
  const hash = window.location.hash.replace('#', '').toLowerCase();
  if (hash === 'warranty') return 'about';
  const match = NAV_PAGES.find((page) => page.id === hash);
  return match ? match.id : 'home';
}

function clampQty(qty: number): number {
  if (!Number.isFinite(qty) || qty < 1) return 1;
  return Math.min(MAX_CART_QTY, Math.floor(qty));
}

function getInitialCartQuantities(): Record<string, number> {
  try {
    const rawQtyMap = window.localStorage.getItem(CART_QUANTITIES_STORAGE_KEY);
    if (rawQtyMap) {
      const parsed = JSON.parse(rawQtyMap);
      if (typeof parsed === 'object' && parsed !== null && !Array.isArray(parsed)) {
        const result: Record<string, number> = {};
        for (const [id, val] of Object.entries(parsed)) {
          const num = Number(val);
          if (VALID_PRODUCT_IDS.has(id) && Number.isFinite(num) && num >= 1) {
            result[id] = clampQty(num);
          }
        }
        return result;
      }
    }

    const legacyRaw = window.localStorage.getItem(LEGACY_CART_STORAGE_KEY);
    if (!legacyRaw) return {};
    const legacyParsed = JSON.parse(legacyRaw);
    if (!Array.isArray(legacyParsed)) return {};
    const migrated: Record<string, number> = {};
    for (const id of legacyParsed) {
      if (typeof id === 'string' && VALID_PRODUCT_IDS.has(id)) {
        migrated[id] = 1;
      }
    }
    return migrated;
  } catch {
    return {};
  }
}

function shouldIgnoreSwipeTarget(target: EventTarget | null): boolean {
  if (!(target instanceof Element)) return false;
  if (target.closest('[data-no-swipe="true"]')) return true;
  if (target.closest('input, textarea, select, option, button, a, label')) return true;

  let node: Element | null = target;
  while (node && node.tagName !== 'MAIN') {
    const style = window.getComputedStyle(node);
    const overflowX = style.overflowX;
    if (
      (overflowX === 'auto' || overflowX === 'scroll') &&
      node.scrollWidth > node.clientWidth + 4
    ) {
      return true;
    }
    node = node.parentElement;
  }
  return false;
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(() => getPageFromHash());
  const [cartQuantities, setCartQuantities] = useState<Record<string, number>>(() =>
    getInitialCartQuantities()
  );
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
  const [isAssistantOpen, setIsAssistantOpen] = useState(false);
  const swipeStartRef = useRef<{ x: number; y: number; time: number; ignored: boolean } | null>(
    null
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_QUANTITIES_STORAGE_KEY, JSON.stringify(cartQuantities));
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [cartQuantities]);

  useEffect(() => {
    const handleHashChange = () => {
      setActivePage(getPageFromHash());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (page: PageId) => {
    setActivePage(page);
    if (window.location.hash !== `#${page}`) {
      window.history.pushState(null, '', `#${page}`);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleSetProductQuantity = (id: string, nextQty: number) => {
    if (!VALID_PRODUCT_IDS.has(id)) return;
    setCartQuantities((prev) => {
      if (!Number.isFinite(nextQty) || nextQty <= 0) {
        if (!(id in prev)) return prev;
        const copy = { ...prev };
        delete copy[id];
        return copy;
      }
      return {
        ...prev,
        [id]: clampQty(nextQty),
      };
    });
  };

  const handleIncrementProduct = (id: string) => {
    if (!VALID_PRODUCT_IDS.has(id)) return;
    setCartQuantities((prev) => {
      const current = prev[id] ?? 0;
      if (current >= MAX_CART_QTY) return prev;
      return {
        ...prev,
        [id]: current + 1,
      };
    });
  };

  const handleDecrementProduct = (id: string) => {
    if (!VALID_PRODUCT_IDS.has(id)) return;
    setCartQuantities((prev) => {
      const current = prev[id] ?? 0;
      if (current <= 1) {
        if (!(id in prev)) return prev;
        const copy = { ...prev };
        delete copy[id];
        return copy;
      }
      return {
        ...prev,
        [id]: current - 1,
      };
    });
  };

  const handleAddCartItems = (items: CartAddItem[]) => {
    if (items.length === 0) return;
    setCartQuantities((prev) => {
      const next = { ...prev };
      for (const item of items) {
        if (VALID_PRODUCT_IDS.has(item.id)) {
          const addedQty = clampQty(item.quantity);
          next[item.id] = Math.min(MAX_CART_QTY, (next[item.id] ?? 0) + addedQty);
        }
      }
      return next;
    });
  };

  const handleRemoveProducts = (ids: string[]) => {
    if (ids.length === 0) return;
    setCartQuantities((prev) => {
      const next = { ...prev };
      for (const id of ids) {
        delete next[id];
      }
      return next;
    });
  };

  const handleClearCart = () => {
    setCartQuantities({});
  };

  const handleTouchStart = (e: TouchEvent<HTMLElement>) => {
    if (e.touches.length !== 1) {
      swipeStartRef.current = null;
      return;
    }
    const touch = e.touches[0];
    const edgeGuardPx = 40;
    const isNearScreenEdge =
      touch.clientX <= edgeGuardPx || touch.clientX >= window.innerWidth - edgeGuardPx;

    swipeStartRef.current = {
      x: touch.clientX,
      y: touch.clientY,
      time: Date.now(),
      ignored: isNearScreenEdge || shouldIgnoreSwipeTarget(e.target),
    };
  };

  const handleTouchEnd = (e: TouchEvent<HTMLElement>) => {
    const start = swipeStartRef.current;
    swipeStartRef.current = null;
    if (!start || start.ignored || e.changedTouches.length !== 1) return;

    const touch = e.changedTouches[0];
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    const elapsed = Date.now() - start.time;

    if (elapsed > 800 || Math.abs(dx) < 65 || Math.abs(dx) <= Math.abs(dy) * 1.4) {
      return;
    }

    const currentIndex = NAV_PAGES.findIndex((p) => p.id === activePage);
    if (currentIndex === -1) return;

    // Swipe right (dx > 0) -> next section; Swipe left (dx < 0) -> previous section
    if (dx > 0 && currentIndex < NAV_PAGES.length - 1) {
      handleNavigate(NAV_PAGES[currentIndex + 1].id);
    } else if (dx < 0 && currentIndex > 0) {
      handleNavigate(NAV_PAGES[currentIndex - 1].id);
    }
  };

  const hasCartItems = Object.values(cartQuantities).some((qty) => qty > 0);

  return (
    <div
      className={`min-h-screen w-full max-w-full overflow-x-clip flex flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors ${
        hasCartItems ? 'pb-20' : ''
      }`}
    >
      <Navbar activePage={activePage} onNavigate={handleNavigate} />
      <main
        className="flex-1 touch-pan-y"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {activePage === 'home' ? <HeroSection onNavigate={handleNavigate} /> : null}
        {activePage === 'about' ? <AboutSection /> : null}
        {activePage === 'products' ? (
          <ProductsSection
            cartQuantities={cartQuantities}
            onIncrementProduct={handleIncrementProduct}
            onDecrementProduct={handleDecrementProduct}
            onSetProductQuantity={handleSetProductQuantity}
            onClearSelection={handleClearCart}
          />
        ) : null}
        {activePage === 'offers' ? <OffersSection /> : null}
        {activePage === 'maintenance' ? <MaintenanceSection /> : null}
        {activePage === 'clients' ? <ClientsSection /> : null}
        {activePage === 'contacts' ? <ContactSection /> : null}
        {activePage === 'downloads' ? <DownloadsSection /> : null}
      </main>
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AdSenseUnit
          key={`multiplex-${activePage}`}
          slot={ADSENSE_MULTIPLEX_SLOT}
          format="autorelaxed"
          className="my-6"
        />
      </div>
      <Footer onNavigate={handleNavigate} />
      <OfflineIndicator hasCartItems={hasCartItems} />
      <BottomCartBar
        cartQuantities={cartQuantities}
        isOpen={isCartDrawerOpen && hasCartItems}
        onToggleOpen={() => {
          setIsCartDrawerOpen((prev) => {
            const next = !prev;
            if (next) setIsAssistantOpen(false);
            return next;
          });
        }}
        onClose={() => setIsCartDrawerOpen(false)}
        onIncrementProduct={handleIncrementProduct}
        onDecrementProduct={handleDecrementProduct}
        onSetProductQuantity={handleSetProductQuantity}
        onRemoveProducts={handleRemoveProducts}
        onClearCart={handleClearCart}
      />
      <AssistantWidget
        cartQuantities={cartQuantities}
        isOpen={isAssistantOpen}
        onToggleOpen={() => {
          setIsAssistantOpen((prev) => {
            const next = !prev;
            if (next) setIsCartDrawerOpen(false);
            return next;
          });
        }}
        onClose={() => setIsAssistantOpen(false)}
        onAddCartItems={handleAddCartItems}
        onRemoveProducts={handleRemoveProducts}
        onClearCart={handleClearCart}
        onNavigate={handleNavigate}
      />
      <PromoPopupModal />
    </div>
  );
}
