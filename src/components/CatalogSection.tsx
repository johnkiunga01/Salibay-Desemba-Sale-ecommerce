import { ArrowUpDown, Filter, RotateCcw } from 'lucide-react';
import { ACTIVE_STORES, CATEGORIES } from '../data/marketplaceData';
import type { CategoryId, Product, SortOption, StoreOrigin } from '../types/marketplace';
import { ProductCard } from './ProductCard';

interface CatalogSectionProps {
  id?: string;
  heading: string;
  subheading: string;
  products: Product[];
  activeStore: StoreOrigin;
  activeCategory: CategoryId;
  maxPriceKES: number | null;
  nextDayOnly: boolean;
  searchQuery: string;
  sortBy?: SortOption;
  showPriceChips?: boolean;
  onSelectStore: (store: StoreOrigin) => void;
  onSelectCategory: (category: CategoryId) => void;
  onToggleMaxPrice: (price: number | null) => void;
  onToggleNextDay: (nextDay: boolean) => void;
  onSortChange?: (sort: SortOption) => void;
  onResetFilters: () => void;
  onAddToCart: (product: Product) => void;
  onOpenProduct?: (productId: string) => void;
}

export function CatalogSection({
  id = 'catalog-grid',
  heading,
  subheading,
  products,
  activeStore,
  activeCategory,
  maxPriceKES,
  nextDayOnly,
  searchQuery,
  sortBy = 'featured',
  showPriceChips = true,
  onSelectStore,
  onSelectCategory,
  onToggleMaxPrice,
  onToggleNextDay,
  onSortChange,
  onResetFilters,
  onAddToCart,
  onOpenProduct,
}: CatalogSectionProps) {
  const hasFilters =
    activeStore !== 'ALL' ||
    activeCategory !== 'all' ||
    maxPriceKES !== null ||
    nextDayOnly ||
    searchQuery.trim() !== '';

  const activeCategoryName =
    activeCategory === 'all'
      ? null
      : CATEGORIES.find((c) => c.id === activeCategory)?.name ?? activeCategory;

  return (
    <section id={id} className="max-w-[1280px] mx-auto px-4 sm:px-8 py-12 reveal-on-scroll">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl sm:text-[32px] font-bold text-[#0F172A] leading-[38px] tracking-[-0.32px]">
            {heading}
          </h2>
          <p className="text-base text-[#475569] mt-1 tracking-[-0.16px]">{subheading}</p>
        </div>

        <div
          className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1"
          role="tablist"
          aria-label="Filter products by store"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeStore === 'ALL'}
            onClick={() => onSelectStore('ALL')}
            className={`px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer ${
              activeStore === 'ALL'
                ? 'bg-[#047857] text-white'
                : 'bg-[#F1F5F9] text-[#0F172A] hover:bg-[#E2E8F0]'
            }`}
          >
            All Stores
          </button>
          {ACTIVE_STORES.map((store) => {
            const selected = activeStore === store.id;
            return (
              <button
                key={store.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => onSelectStore(store.id)}
                className={`px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer ${
                  selected
                    ? 'bg-[#047857] text-white'
                    : 'bg-[#F1F5F9] text-[#0F172A] hover:bg-[#E2E8F0]'
                }`}
              >
                {store.flag} {store.shortName}
              </button>
            );
          })}
        </div>
      </div>

      {showPriceChips && (
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8 pb-4 border-b border-[#E2E8F0]">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#475569] mr-1">
              <Filter className="w-3.5 h-3.5 text-[#047857]" aria-hidden="true" />
              Quick filters:
            </span>
            <button
              type="button"
              onClick={() => onToggleNextDay(!nextDayOnly)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                nextDayOnly
                  ? 'bg-[#064E3B] text-white'
                  : 'bg-[#F1F5F9] text-[#0F172A] hover:bg-[#E2E8F0]'
              }`}
            >
              Next-Day Only (🇰🇪)
            </button>
            <button
              type="button"
              onClick={() => onToggleMaxPrice(maxPriceKES === 5000 ? null : 5000)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                maxPriceKES === 5000
                  ? 'bg-[#047857] text-white'
                  : 'bg-[#F1F5F9] text-[#0F172A] hover:bg-[#E2E8F0]'
              }`}
            >
              Under KES 5,000
            </button>
            <button
              type="button"
              onClick={() => {
                onSelectStore(activeStore === 'US' ? 'ALL' : 'US');
                onSelectCategory('electronics');
              }}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                activeCategory === 'electronics'
                  ? 'bg-[#047857] text-white'
                  : 'bg-[#F1F5F9] text-[#0F172A] hover:bg-[#E2E8F0]'
              }`}
            >
              US/UAE Tech
            </button>
            {activeCategoryName && (
              <span className="text-xs text-[#475569] px-2">
                Department: <strong className="text-[#047857]">{activeCategoryName}</strong>
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs text-[#475569]">
            {onSortChange && (
              <label className="inline-flex items-center gap-1.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-full px-3 py-1">
                <ArrowUpDown className="w-3 h-3 text-[#047857]" aria-hidden="true" />
                <select
                  aria-label="Sort products"
                  value={sortBy}
                  onChange={(e) => onSortChange(e.target.value as SortOption)}
                  className="bg-transparent text-xs font-medium text-[#0F172A] focus:outline-none cursor-pointer"
                >
                  <option value="featured">Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="savings">Biggest December Savings</option>
                  <option value="rating">Top Rated</option>
                </select>
              </label>
            )}

            <span className="tabular-nums font-medium" data-testid="catalog-results-count">
              Showing {products.length} verified items
            </span>
            {hasFilters && (
              <button
                type="button"
                onClick={onResetFilters}
                className="inline-flex items-center gap-1 font-semibold text-[#C40074] hover:underline cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" aria-hidden="true" />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>
      )}

      {products.length === 0 ? (
        <div className="rounded-[16px] bg-[#F8FAFC] border border-[#E2E8F0] p-12 text-center space-y-3">
          <p className="text-lg font-bold text-[#0F172A]">
            No catalog products match your current filter
          </p>
          <p className="text-base text-[#475569] max-w-md mx-auto">
            Try clearing your filters or paste any Amazon, Walmart, SHEIN, or UK URL into Assisted
            Purchase to import it directly in KES.
          </p>
          <button
            type="button"
            onClick={onResetFilters}
            className="px-7 py-3 rounded-full bg-[#D1007C] hover:bg-[#B30068] text-white text-xs font-medium cursor-pointer"
          >
            Show All Products
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
              onOpenProduct={onOpenProduct}
            />
          ))}
        </div>
      )}
    </section>
  );
}
