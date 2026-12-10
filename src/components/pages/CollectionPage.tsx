import { useMemo, useState } from 'react';
import { ArrowUpDown, RotateCcw, SlidersHorizontal } from 'lucide-react';
import { ACTIVE_STORES, PRODUCTS, SHOPIFY_COLLECTIONS } from '../../data/marketplaceData';
import type { PageRouteId, Product, SortOption, StoreOrigin } from '../../types/marketplace';
import { filterProductsByCollection, sortProducts } from '../../utils/marketplace';
import { DecemberSnowfall } from '../DecemberDecor';
import { ProductCard } from '../ProductCard';

interface CollectionPageProps {
  collectionSlug: string;
  onAddToCart: (product: Product) => void;
  onNavigate: (page: PageRouteId, param?: string) => void;
}

export function CollectionPage({
  collectionSlug,
  onAddToCart,
  onNavigate,
}: CollectionPageProps) {
  const [storeFilter, setStoreFilter] = useState<StoreOrigin>('ALL');
  const [nextDayOnly, setNextDayOnly] = useState(false);
  const [maxPriceKES, setMaxPriceKES] = useState<number | null>(null);
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const meta =
    SHOPIFY_COLLECTIONS.find((c) => c.slug === collectionSlug) ?? {
      slug: collectionSlug,
      title:
        collectionSlug === 'all'
          ? 'All Marketplace Products'
          : `${collectionSlug.replace(/-/g, ' ')} Collection`,
      kicker: 'Salibay Collection',
      description:
        'Shop local Nairobi next-day inventory and cross-border global imports with customs cleared in KES.',
      itemCountLabel: 'Verified Catalog',
      colorBlockClass: 'bg-[#047857] text-white',
      accentTextClass: 'text-[#6EE7B7]',
      imageUrl: '',
    };

  const baseCollectionProducts = useMemo(
    () => filterProductsByCollection(PRODUCTS, collectionSlug),
    [collectionSlug]
  );

  const visibleProducts = useMemo(() => {
    const filtered = baseCollectionProducts.filter((p) => {
      if (storeFilter !== 'ALL' && p.origin !== storeFilter) return false;
      if (nextDayOnly && !p.isNextDay) return false;
      if (maxPriceKES && p.priceKES > maxPriceKES) return false;
      return true;
    });
    return sortProducts(filtered, sortBy);
  }, [baseCollectionProducts, storeFilter, nextDayOnly, maxPriceKES, sortBy]);

  const hasLocalFilters = storeFilter !== 'ALL' || nextDayOnly || maxPriceKES !== null;

  const resetLocal = () => {
    setStoreFilter('ALL');
    setNextDayOnly(false);
    setMaxPriceKES(null);
    setSortBy('featured');
  };

  return (
    <div className="bg-white pb-16">
      {/* Dynamic Collection Color-Block Banner */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-8 pt-6">
        <div
          className={`relative rounded-[20px] overflow-hidden p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center ${meta.colorBlockClass}`}
        >
          <DecemberSnowfall density="subtle" />
          <div className="lg:col-span-8 relative z-10 space-y-2.5">
            <span className={`text-xs font-semibold uppercase tracking-wider ${meta.accentTextClass}`}>
              {meta.kicker}
            </span>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight capitalize">
              {meta.title}
            </h1>
            <p className="text-sm sm:text-base opacity-90 max-w-2xl">{meta.description}</p>
          </div>
          <div className="lg:col-span-4 relative z-10 flex lg:justify-end">
            <button
              type="button"
              onClick={() => onNavigate('collections')}
              className="px-5 py-2.5 rounded-full bg-white/15 hover:bg-white/25 text-white text-xs font-semibold cursor-pointer"
            >
              Switch Collection
            </button>
          </div>
        </div>
      </section>

      {/* Facet Sidebar + Product Grid */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-8 pt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <aside className="lg:col-span-3 space-y-6">
          <div className="rounded-[16px] bg-[#F8FAFC] border border-[#E2E8F0] p-5 space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-[#E2E8F0]">
              <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0F172A]">
                <SlidersHorizontal className="w-4 h-4 text-[#047857]" aria-hidden="true" />
                Filters
              </span>
              {hasLocalFilters && (
                <button
                  type="button"
                  onClick={resetLocal}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#C40074] hover:underline cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  Clear
                </button>
              )}
            </div>

            <div className="space-y-2">
              <p className="text-xs font-bold text-[#0F172A]">Origin Hub</p>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setStoreFilter('ALL')}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium cursor-pointer ${
                    storeFilter === 'ALL'
                      ? 'bg-[#047857] text-white'
                      : 'bg-white border border-[#E2E8F0] text-[#0F172A]'
                  }`}
                >
                  All
                </button>
                {ACTIVE_STORES.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setStoreFilter(s.id)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium cursor-pointer ${
                      storeFilter === s.id
                        ? 'bg-[#047857] text-white'
                        : 'bg-white border border-[#E2E8F0] text-[#0F172A]'
                    }`}
                  >
                    {s.flag} {s.id}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2 pt-2 border-t border-[#E2E8F0]">
              <p className="text-xs font-bold text-[#0F172A]">Delivery Speed</p>
              <label className="flex items-center gap-2 text-xs text-[#475569] cursor-pointer">
                <input
                  type="checkbox"
                  checked={nextDayOnly}
                  onChange={(e) => setNextDayOnly(e.target.checked)}
                  className="accent-[#047857] w-4 h-4 cursor-pointer"
                />
                <span>🇰🇪 Next-Day Nairobi Only</span>
              </label>
            </div>

            <div className="space-y-2 pt-2 border-t border-[#E2E8F0]">
              <p className="text-xs font-bold text-[#0F172A]">Max Price (KES)</p>
              <div className="flex flex-wrap gap-1.5">
                {[
                  { label: 'Any', val: null },
                  { label: '≤ KES 5,000', val: 5000 },
                  { label: '≤ KES 15,000', val: 15000 },
                  { label: '≤ KES 30,000', val: 30000 },
                ].map((tier) => (
                  <button
                    key={tier.label}
                    type="button"
                    onClick={() => setMaxPriceKES(tier.val)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium cursor-pointer ${
                      maxPriceKES === tier.val
                        ? 'bg-[#064E3B] text-white'
                        : 'bg-white border border-[#E2E8F0] text-[#0F172A]'
                    }`}
                  >
                    {tier.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </aside>

        <div className="lg:col-span-9 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E2E8F0]">
            <p className="text-xs font-semibold text-[#475569] tabular-nums">
              Showing {visibleProducts.length} products in {meta.title}
            </p>
            <label className="inline-flex items-center gap-1.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-full px-3.5 py-1.5">
              <ArrowUpDown className="w-3.5 h-3.5 text-[#047857]" aria-hidden="true" />
              <select
                aria-label="Sort collection products"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="bg-transparent text-xs font-medium text-[#0F172A] focus:outline-none cursor-pointer"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="savings">Biggest Savings</option>
                <option value="rating">Highest Rated</option>
              </select>
            </label>
          </div>

          {visibleProducts.length === 0 ? (
            <div className="rounded-[16px] bg-[#F8FAFC] border border-[#E2E8F0] p-12 text-center space-y-3">
              <p className="text-base font-bold text-[#0F172A]">
                No items match those filters in this collection
              </p>
              <button
                type="button"
                onClick={resetLocal}
                className="px-6 py-2.5 rounded-full bg-[#D1007C] hover:bg-[#B30068] text-white text-xs font-semibold cursor-pointer"
              >
                Reset Collection Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {visibleProducts.map((p) => (
                <ProductCard
                  key={p.id}
                  product={p}
                  onAddToCart={onAddToCart}
                  onOpenProduct={(id) => onNavigate('product', id)}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
