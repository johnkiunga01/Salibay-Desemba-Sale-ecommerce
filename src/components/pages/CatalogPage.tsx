import { Layers, Sparkles } from 'lucide-react';
import { CATEGORIES } from '../../data/marketplaceData';
import type {
  CategoryId,
  PageRouteId,
  Product,
  SortOption,
  StoreOrigin,
} from '../../types/marketplace';
import { CatalogSection } from '../CatalogSection';
import { DecemberSnowfall } from '../DecemberDecor';

interface CatalogPageProps {
  products: Product[];
  activeStore: StoreOrigin;
  activeCategory: CategoryId;
  maxPriceKES: number | null;
  nextDayOnly: boolean;
  searchQuery: string;
  sortBy: SortOption;
  onSelectStore: (store: StoreOrigin) => void;
  onSelectCategory: (cat: CategoryId) => void;
  onToggleMaxPrice: (price: number | null) => void;
  onToggleNextDay: (val: boolean) => void;
  onSortChange: (sort: SortOption) => void;
  onResetFilters: () => void;
  onAddToCart: (product: Product) => void;
  onNavigate: (page: PageRouteId, param?: string) => void;
}

export function CatalogPage({
  products,
  activeStore,
  activeCategory,
  maxPriceKES,
  nextDayOnly,
  searchQuery,
  sortBy,
  onSelectStore,
  onSelectCategory,
  onToggleMaxPrice,
  onToggleNextDay,
  onSortChange,
  onResetFilters,
  onAddToCart,
  onNavigate,
}: CatalogPageProps) {
  return (
    <div className="bg-white">
      {/* Emerald & Pine Color-Block Catalog Header */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-8 pt-6">
        <div className="relative rounded-[20px] overflow-hidden bg-gradient-to-r from-[#047857] to-[#064E3B] text-white p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="salibay-pattern-bg absolute inset-0 pointer-events-none" aria-hidden="true" />
          <DecemberSnowfall density="subtle" />
          <div className="relative z-10 space-y-2 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#FDE68A]">
              <Layers className="w-3.5 h-3.5" aria-hidden="true" />
              500k+ Verified Marketplace Catalog
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Shop by Department &amp; Global Origin
            </h1>
            <p className="text-sm sm:text-base text-white/88">
              Compare local next-day inventory alongside guaranteed landed KES prices from US, UK,
              China 1688, and Dubai warehouses.
            </p>
          </div>

          <div className="relative z-10 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate('assisted-purchase')}
              className="px-6 py-3 rounded-full bg-[#D1007C] hover:bg-[#B30068] text-white text-xs font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Can&apos;t find it? Paste a URL</span>
            </button>
          </div>
        </div>
      </section>

      {/* All 7 Department Selector Grid */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-8 pt-8">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-bold uppercase tracking-wider text-[#047857]">
            Browse All 7 Departments
          </h2>
          {activeCategory !== 'all' && (
            <button
              type="button"
              onClick={() => onSelectCategory('all')}
              className="text-xs font-semibold text-[#C40074] hover:underline cursor-pointer"
            >
              Show All Departments
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5">
          <button
            type="button"
            onClick={() => onSelectCategory('all')}
            className={`text-left p-3.5 rounded-[12px] border transition-colors cursor-pointer ${
              activeCategory === 'all'
                ? 'bg-[#064E3B] text-white border-[#064E3B]'
                : 'bg-[#F8FAFC] text-[#0F172A] border-[#E2E8F0] hover:border-[#047857]'
            }`}
          >
            <p className="text-xs font-bold">All Items</p>
            <p
              className={`text-[11px] mt-1 ${
                activeCategory === 'all' ? 'text-white/80' : 'text-[#64748B]'
              }`}
            >
              571k+ SKUs
            </p>
          </button>

          {CATEGORIES.map((cat) => {
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                className={`text-left p-3.5 rounded-[12px] border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#047857] text-white border-[#047857]'
                    : 'bg-white text-[#0F172A] border-[#E2E8F0] hover:border-[#047857]'
                }`}
              >
                <p className="text-xs font-bold line-clamp-1">{cat.shortName}</p>
                <p
                  className={`text-[11px] mt-1 ${active ? 'text-[#D1FAE5]' : 'text-[#64748B]'}`}
                >
                  {cat.itemCountLabel}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      <CatalogSection
        heading="Verified KES Catalog"
        subheading="Every item includes full GoShipping KRA customs clearance and Kenyan delivery."
        products={products}
        activeStore={activeStore}
        activeCategory={activeCategory}
        maxPriceKES={maxPriceKES}
        nextDayOnly={nextDayOnly}
        searchQuery={searchQuery}
        sortBy={sortBy}
        onSelectStore={onSelectStore}
        onSelectCategory={onSelectCategory}
        onToggleMaxPrice={onToggleMaxPrice}
        onToggleNextDay={onToggleNextDay}
        onSortChange={onSortChange}
        onResetFilters={onResetFilters}
        onAddToCart={onAddToCart}
        onOpenProduct={(id) => onNavigate('product', id)}
      />
    </div>
  );
}
