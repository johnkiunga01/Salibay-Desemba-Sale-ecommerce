import { useCallback, useEffect, useMemo, useState } from 'react';
import { INITIAL_CUSTOMER_ORDERS, PRODUCTS } from './data/marketplaceData';
import type {
  CartItem,
  CategoryId,
  CustomerOrderRecord,
  PageRouteId,
  ParsedRoute,
  Product,
  SearchMode,
  SortOption,
  StoreOrigin,
  UtilityModalType,
} from './types/marketplace';
import {
  calculateCartTotals,
  filterProducts,
  formatKES,
  parseAppRoute,
  sortProducts,
} from './utils/marketplace';
import { SiteHeader } from './components/SiteHeader';
import { MegaMenu } from './components/MegaMenu';
import { CartDrawer } from './components/CartDrawer';
import { UtilityModals } from './components/UtilityModals';
import { MobileBottomNav } from './components/MobileBottomNav';
import { Footer } from './components/Footer';
import { useRevealOnScroll } from './hooks/useRevealOnScroll';
import { HomePage } from './components/pages/HomePage';
import { CatalogPage } from './components/pages/CatalogPage';
import { GlobalHubsPage } from './components/pages/GlobalHubsPage';
import { DecemberDealsPage } from './components/pages/DecemberDealsPage';
import { AssistedPurchasePage } from './components/pages/AssistedPurchasePage';
import { TrackAndPartnersPage } from './components/pages/TrackAndPartnersPage';
import { ProductPage } from './components/pages/ProductPage';
import { ListCollectionsPage } from './components/pages/ListCollectionsPage';
import { CollectionPage } from './components/pages/CollectionPage';
import { CartPage } from './components/pages/CartPage';
import { CheckoutPage } from './components/pages/CheckoutPage';
import { SearchPage } from './components/pages/SearchPage';
import { AccountPage } from './components/pages/AccountPage';
import { JournalPage } from './components/pages/JournalPage';
import { NotFoundPage, PoliciesPage } from './components/pages/PoliciesAndNotFoundPages';

export default function App() {
  const [route, setRoute] = useState<ParsedRoute>(() =>
    parseAppRoute(typeof window !== 'undefined' ? window.location.hash : '')
  );
  const activePage = route.page;
  useRevealOnScroll(`${route.page}/${route.param ?? ''}`);

  const [activeStore, setActiveStore] = useState<StoreOrigin>('ALL');
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchMode, setSearchMode] = useState<SearchMode>('catalog');
  const [maxPriceKES, setMaxPriceKES] = useState<number | null>(null);
  const [nextDayOnly, setNextDayOnly] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [assistedUrlDraft, setAssistedUrlDraft] = useState<string | undefined>(undefined);

  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [promoCode, setPromoCode] = useState('');
  const [giftNote, setGiftNote] = useState('');
  const [selectedZoneId, setSelectedZoneId] = useState('nairobi');
  const [customerOrders, setCustomerOrders] = useState<CustomerOrderRecord[]>(
    INITIAL_CUSTOMER_ORDERS
  );

  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [activeModal, setActiveModal] = useState<UtilityModalType>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    const onHashChange = () => {
      const next = parseAppRoute(window.location.hash);
      setRoute(next);
      window.scrollTo({ top: 0 });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateTo = useCallback((page: PageRouteId, param?: string) => {
    const cleanParam = param?.trim() ? param.trim() : undefined;
    setRoute({ page, param: cleanParam });
    const nextHash =
      page === 'home'
        ? '#/'
        : cleanParam
        ? `#/${page}/${cleanParam}`
        : `#/${page}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    window.scrollTo({ top: 0 });
  }, []);

  const filteredAndSortedProducts = useMemo(() => {
    const filtered = filterProducts(PRODUCTS, {
      store: activeStore,
      category: activeCategory,
      query: searchMode === 'catalog' ? searchQuery : '',
      maxPriceKES,
      nextDayOnly,
    });
    return sortProducts(filtered, sortBy);
  }, [activeStore, activeCategory, searchMode, searchQuery, maxPriceKES, nextDayOnly, sortBy]);

  const cartTotals = useMemo(() => calculateCartTotals(cartItems), [cartItems]);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2600);
  }, []);

  const upsertCartItem = useCallback(
    (product: Product, quantityToAdd: number, variantLabel?: string, silentToast?: boolean) => {
      const lineId = variantLabel ? `${product.id}__${variantLabel}` : product.id;
      setCartItems((prev) => {
        const existing = prev.find((i) => i.id === lineId);
        if (existing) {
          return prev.map((i) =>
            i.id === lineId ? { ...i, quantity: i.quantity + quantityToAdd } : i
          );
        }
        return [
          ...prev,
          {
            id: lineId,
            productId: product.id,
            variantLabel,
            title: product.title,
            storeLabel: product.storeLabel,
            flag: product.flag,
            origin: product.origin,
            priceKES: product.priceKES,
            originalPriceKES: product.originalPriceKES,
            deliverySla: product.deliverySla,
            quantity: Math.max(1, quantityToAdd),
            imageUrl: product.imageUrl,
            visualKind: product.visualKind,
          },
        ];
      });
      if (!silentToast) {
        showToast(`Added "${product.title}" (${formatKES(product.priceKES * quantityToAdd)})`);
      }
    },
    [showToast]
  );

  const handleAddToCart = useCallback(
    (product: Product) => {
      upsertCartItem(product, 1, undefined, false);
    },
    [upsertCartItem]
  );

  const handleAddToCartWithOptions = useCallback(
    (product: Product, quantity: number, variantLabel?: string) => {
      upsertCartItem(product, quantity, variantLabel, false);
    },
    [upsertCartItem]
  );

  const handleBuyNow = useCallback(
    (product: Product, quantity: number, variantLabel?: string) => {
      upsertCartItem(product, quantity, variantLabel, true);
      setCartOpen(false);
      navigateTo('checkout');
    },
    [upsertCartItem, navigateTo]
  );

  const handleAddQuotedItem = useCallback(
    (quotedItem: CartItem) => {
      setCartItems((prev) => {
        const existing = prev.find((i) => i.id === quotedItem.id);
        if (existing) {
          return prev.map((i) =>
            i.id === quotedItem.id ? { ...i, quantity: i.quantity + 1 } : i
          );
        }
        return [...prev, quotedItem];
      });
      showToast(`Added "${quotedItem.title}" (${formatKES(quotedItem.priceKES)})`);
    },
    [showToast]
  );

  const handleUpdateQty = useCallback((id: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const handleRemoveItem = useCallback((id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const handleClearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  const handleCompleteCheckoutOrder = useCallback((order: CustomerOrderRecord) => {
    setCustomerOrders((prev) => [order, ...prev]);
    setCartItems([]);
  }, []);

  const handleResetFilters = useCallback(() => {
    setActiveStore('ALL');
    setActiveCategory('all');
    setSearchQuery('');
    setMaxPriceKES(null);
    setNextDayOnly(false);
    setSortBy('featured');
  }, []);

  const handleResetAndGoHome = useCallback(() => {
    handleResetFilters();
    navigateTo('home');
  }, [handleResetFilters, navigateTo]);

  const handleTriggerPasteLink = useCallback(
    (url?: string) => {
      if (url && url.trim()) {
        setAssistedUrlDraft(url.trim());
      }
      navigateTo('assisted-purchase');
    },
    [navigateTo]
  );

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0F172A]">
      <SiteHeader
        activePage={activePage}
        activeStore={activeStore}
        searchQuery={searchQuery}
        searchMode={searchMode}
        cartCount={cartTotals.totalCount}
        cartSubtotalKES={cartTotals.subtotalKES}
        onNavigate={navigateTo}
        onSelectStore={setActiveStore}
        onQueryChange={setSearchQuery}
        onModeChange={setSearchMode}
        onResetAndGoHome={handleResetAndGoHome}
        onOpenMegaMenu={() => setMegaMenuOpen(true)}
        onOpenCart={() => setCartOpen(true)}
        onOpenModal={setActiveModal}
        onTriggerPasteLink={handleTriggerPasteLink}
      />

      <main className="flex-1">
        {activePage === 'home' && (
          <HomePage
            products={filteredAndSortedProducts}
            activeStore={activeStore}
            activeCategory={activeCategory}
            maxPriceKES={maxPriceKES}
            nextDayOnly={nextDayOnly}
            searchQuery={searchQuery}
            sortBy={sortBy}
            onSelectStore={setActiveStore}
            onSelectCategory={setActiveCategory}
            onToggleMaxPrice={setMaxPriceKES}
            onToggleNextDay={setNextDayOnly}
            onSortChange={setSortBy}
            onResetFilters={handleResetFilters}
            onAddToCart={handleAddToCart}
            onNavigate={navigateTo}
          />
        )}

        {activePage === 'catalog' && (
          <CatalogPage
            products={filteredAndSortedProducts}
            activeStore={activeStore}
            activeCategory={activeCategory}
            maxPriceKES={maxPriceKES}
            nextDayOnly={nextDayOnly}
            searchQuery={searchQuery}
            sortBy={sortBy}
            onSelectStore={setActiveStore}
            onSelectCategory={setActiveCategory}
            onToggleMaxPrice={setMaxPriceKES}
            onToggleNextDay={setNextDayOnly}
            onSortChange={setSortBy}
            onResetFilters={handleResetFilters}
            onAddToCart={handleAddToCart}
            onNavigate={navigateTo}
          />
        )}

        {activePage === 'collections' && <ListCollectionsPage onNavigate={navigateTo} />}

        {activePage === 'collection' && (
          <CollectionPage
            collectionSlug={route.param ?? 'all'}
            onAddToCart={handleAddToCart}
            onNavigate={navigateTo}
          />
        )}

        {activePage === 'product' && (
          <ProductPage
            productId={route.param ?? 'sb-01'}
            onAddToCartWithOptions={handleAddToCartWithOptions}
            onBuyNow={handleBuyNow}
            onAddToCartQuick={handleAddToCart}
            onNavigate={navigateTo}
          />
        )}

        {activePage === 'cart' && (
          <CartPage
            items={cartItems}
            promoCode={promoCode}
            giftNote={giftNote}
            selectedZoneId={selectedZoneId}
            onUpdateQty={handleUpdateQty}
            onRemoveItem={handleRemoveItem}
            onPromoCodeChange={setPromoCode}
            onGiftNoteChange={setGiftNote}
            onSelectZone={setSelectedZoneId}
            onNavigate={navigateTo}
          />
        )}

        {activePage === 'checkout' && (
          <CheckoutPage
            items={cartItems}
            promoCode={promoCode}
            giftNote={giftNote}
            selectedZoneId={selectedZoneId}
            onPromoCodeChange={setPromoCode}
            onSelectZone={setSelectedZoneId}
            onCompleteOrder={handleCompleteCheckoutOrder}
            onNavigate={navigateTo}
          />
        )}

        {activePage === 'search' && (
          <SearchPage
            query={searchQuery}
            onQueryChange={setSearchQuery}
            onAddToCart={handleAddToCart}
            onNavigate={navigateTo}
          />
        )}

        {activePage === 'account' && (
          <AccountPage orders={customerOrders} onNavigate={navigateTo} />
        )}

        {activePage === 'journal' && (
          <JournalPage articleSlug={route.param} onNavigate={navigateTo} />
        )}

        {activePage === 'policies' && <PoliciesPage onNavigate={navigateTo} />}

        {activePage === 'not-found' && (
          <NotFoundPage requestedPath={route.param} onNavigate={navigateTo} />
        )}

        {activePage === 'hubs' && (
          <GlobalHubsPage onSelectStore={setActiveStore} onNavigate={navigateTo} />
        )}

        {activePage === 'december-deals' && (
          <DecemberDealsPage
            onAddToCart={handleAddToCart}
            onAddQuotedItem={handleAddQuotedItem}
            onSelectCategory={setActiveCategory}
            onNavigateToCatalog={() => navigateTo('catalog')}
            onNavigate={navigateTo}
          />
        )}

        {activePage === 'assisted-purchase' && (
          <AssistedPurchasePage
            initialUrl={assistedUrlDraft}
            onAddQuotedItem={handleAddQuotedItem}
          />
        )}

        {activePage === 'track' && <TrackAndPartnersPage />}
      </main>

      <Footer
        onNavigate={navigateTo}
        onSelectStore={setActiveStore}
        onOpenModal={setActiveModal}
      />

      <MobileBottomNav
        activePage={activePage}
        cartCount={cartTotals.totalCount}
        onNavigate={navigateTo}
        onOpenCategories={() => setMegaMenuOpen(true)}
        onOpenCart={() => setCartOpen(true)}
      />

      <MegaMenu
        isOpen={megaMenuOpen}
        onClose={() => setMegaMenuOpen(false)}
        activeCategory={activeCategory}
        onSelectCategory={(cat) => {
          setActiveCategory(cat);
          navigateTo('collection', cat);
        }}
        onSelectStore={(store) => {
          setActiveStore(store);
          navigateTo('catalog');
        }}
      />

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        onNavigate={navigateTo}
      />

      <UtilityModals
        activeModal={activeModal}
        onClose={() => setActiveModal(null)}
        onAddQuotedItem={handleAddQuotedItem}
      />

      {toastMessage && !cartOpen && activePage !== 'checkout' && activePage !== 'cart' && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-18 md:bottom-6 right-4 z-30 bg-[#0F172A] text-white border border-white/15 rounded-[14px] px-5 py-3.5 shadow-xl flex items-center gap-3 text-sm max-w-sm"
        >
          <span className="truncate">{toastMessage}</span>
          <button
            type="button"
            onClick={() => {
              setToastMessage(null);
              setCartOpen(true);
            }}
            className="px-4 py-1.5 rounded-full bg-[#D1007C] hover:bg-[#B30068] text-white text-xs font-semibold shrink-0 cursor-pointer"
          >
            View Bag
          </button>
        </div>
      )}
    </div>
  );
}
