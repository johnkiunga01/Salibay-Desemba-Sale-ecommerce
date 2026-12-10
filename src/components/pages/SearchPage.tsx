import { ArrowRight, Link2, Search } from 'lucide-react';
import { PRODUCTS, SHOPIFY_COLLECTIONS } from '../../data/marketplaceData';
import type { PageRouteId, Product } from '../../types/marketplace';
import { filterProducts } from '../../utils/marketplace';
import { ProductCard } from '../ProductCard';

interface SearchPageProps {
  query: string;
  onQueryChange: (q: string) => void;
  onAddToCart: (product: Product) => void;
  onNavigate: (page: PageRouteId, param?: string) => void;
}

export function SearchPage({
  query,
  onQueryChange,
  onAddToCart,
  onNavigate,
}: SearchPageProps) {
  const matchedProducts = filterProducts(PRODUCTS, {
    store: 'ALL',
    category: 'all',
    query,
  });

  const norm = query.trim().toLowerCase();
  const matchedCollections = SHOPIFY_COLLECTIONS.filter((c) => {
    if (!norm) return true;
    return `${c.title} ${c.kicker} ${c.description}`.toLowerCase().includes(norm);
  });

  return (
    <div className="bg-white pb-16">
      <section className="max-w-[1280px] mx-auto px-4 sm:px-8 pt-8 pb-6 border-b border-[#E2E8F0]">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#047857]">
          Salibay Storefront Search
        </p>
        <h1 className="text-3xl font-bold text-[#0F172A] mt-1">
          {query.trim() ? `Results for "${query}"` : 'Search Marketplace & Collections'}
        </h1>

        <div className="mt-4 max-w-2xl relative">
          <Search
            className="w-4 h-4 text-[#64748B] absolute left-4 top-1/2 -translate-y-1/2"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Try Sony, Espresso, Skin, Drone, or Stroller..."
            aria-label="Search marketplace products and collections"
            className="w-full h-12 pl-11 pr-4 rounded-full border border-[#CBD5E1] bg-[#F8FAFC] text-sm text-[#0F172A] focus:outline-none focus:border-[#047857]"
          />
        </div>
      </section>

      {/* Matching Collections */}
      {matchedCollections.length > 0 && (
        <section className="max-w-[1280px] mx-auto px-4 sm:px-8 pt-8">
          <h2 className="text-sm font-bold uppercase tracking-wider text-[#064E3B] mb-3">
            Matching Collections ({matchedCollections.length})
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {matchedCollections.map((col) => (
              <button
                key={col.slug}
                type="button"
                onClick={() => onNavigate('collection', col.slug)}
                className="text-left p-4 rounded-[14px] border border-[#E2E8F0] hover:border-[#047857] bg-[#F8FAFC] flex items-center justify-between gap-3 cursor-pointer transition-colors"
              >
                <div>
                  <p className="text-sm font-bold text-[#0F172A]">{col.title}</p>
                  <p className="text-xs text-[#64748B] mt-0.5">{col.itemCountLabel}</p>
                </div>
                <ArrowRight className="w-4 h-4 text-[#047857] shrink-0" aria-hidden="true" />
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Matching Products */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-8 pt-10">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg font-bold text-[#0F172A]">
            Matching Products ({matchedProducts.length})
          </h2>
          {query && (
            <button
              type="button"
              onClick={() => onQueryChange('')}
              className="text-xs font-semibold text-[#C40074] hover:underline cursor-pointer"
            >
              Clear Search
            </button>
          )}
        </div>

        {matchedProducts.length === 0 ? (
          <div className="rounded-[18px] bg-[#064E3B] text-white p-10 text-center space-y-4">
            <h3 className="text-xl font-bold">
              Didn&apos;t see &ldquo;{query}&rdquo; in our Kenyan pre-indexed shelves?
            </h3>
            <p className="text-sm text-white/85 max-w-xl mx-auto">
              Paste any Amazon US/UK, Walmart, SHEIN, or 1688 China product link and get an instant
              landed KES quote delivered straight to Kenya.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('assisted-purchase')}
                className="px-6 py-3 rounded-full bg-[#D1007C] hover:bg-[#B30068] text-white text-xs font-semibold inline-flex items-center gap-2 cursor-pointer"
              >
                <Link2 className="w-4 h-4" aria-hidden="true" />
                <span>Paste a Global URL</span>
              </button>
              <button
                type="button"
                onClick={() => onQueryChange('')}
                className="px-6 py-3 rounded-full bg-white/15 hover:bg-white/25 text-white text-xs font-semibold cursor-pointer"
              >
                Show All Products
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {matchedProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={onAddToCart}
                onOpenProduct={(id) => onNavigate('product', id)}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
