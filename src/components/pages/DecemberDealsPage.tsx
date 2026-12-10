import { useState } from 'react';
import { ArrowRight, Check, Clock, Gift, Plus, Sparkles } from 'lucide-react';
import {
  DECEMBER_HOLIDAY_BUNDLES,
  DECEMBER_IMAGES,
  PRODUCTS,
} from '../../data/marketplaceData';
import type { CartItem, CategoryId, PageRouteId, Product } from '../../types/marketplace';
import { formatKES } from '../../utils/marketplace';
import { DecemberSnowfall } from '../DecemberDecor';
import { ProductCard } from '../ProductCard';

interface DecemberDealsPageProps {
  onAddToCart: (product: Product) => void;
  onAddQuotedItem: (item: CartItem) => void;
  onSelectCategory: (cat: CategoryId) => void;
  onNavigateToCatalog: () => void;
  onNavigate?: (page: PageRouteId, param?: string) => void;
}

export function DecemberDealsPage({
  onAddToCart,
  onAddQuotedItem,
  onSelectCategory,
  onNavigateToCatalog,
  onNavigate,
}: DecemberDealsPageProps) {
  const [addedBundleId, setAddedBundleId] = useState<string | null>(null);
  const featuredDeal = PRODUCTS[0];
  const discountedProducts = PRODUCTS.filter((p) => p.discountPct >= 16);

  const handleAddBundle = (bundle: (typeof DECEMBER_HOLIDAY_BUNDLES)[number]) => {
    onAddQuotedItem({
      id: bundle.id,
      title: bundle.title,
      storeLabel: bundle.storeLabel,
      flag: bundle.flag,
      origin: bundle.origin,
      priceKES: bundle.priceKES,
      originalPriceKES: bundle.originalPriceKES,
      deliverySla: 'December Priority Gift Dispatch · Wrapped',
      quantity: 1,
      imageUrl: bundle.imageUrl,
    });
    setAddedBundleId(bundle.id);
    window.setTimeout(() => setAddedBundleId(null), 1300);
  };

  const stockPct = featuredDeal.stockTotal
    ? Math.round(((featuredDeal.stockRemaining ?? 9) / featuredDeal.stockTotal) * 100)
    : 36;

  return (
    <div className="bg-white pb-16">
      {/* December Cranberry & Evergreen Editorial Split Hero */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-8 pt-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 rounded-[22px] overflow-hidden border border-[#E2E8F0] min-h-[400px]">
          <div className="lg:col-span-7 relative bg-[#991B1B] text-white p-8 sm:p-12 flex flex-col justify-between overflow-hidden">
            <DecemberSnowfall />
            <div className="relative z-10 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#FDE68A]">
              <Sparkles className="w-4 h-4" aria-hidden="true" />
              <span>December Holiday Showcase · Kenya</span>
            </div>

            <div className="relative z-10 space-y-3 my-6">
              <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.06]">
                Festive Gifting &amp; December Flight Cutoffs
              </h1>
              <p className="text-sm sm:text-base text-white/90 max-w-xl">
                Save up to 25% across curated electronics, coffee hosting appliances, and
                wardrobe bundles — with complimentary December gift ribbon on every bag.
              </p>
            </div>

            <div className="relative z-10 grid grid-cols-2 gap-3 max-w-md text-xs">
              <div className="rounded-[12px] bg-white/15 px-3.5 py-2.5">
                <p className="font-bold text-[#FDE68A]">Dec 20 Cutoff</p>
                <p className="text-white/85">US, UK, UAE &amp; China Air</p>
              </div>
              <div className="rounded-[12px] bg-[#064E3B] px-3.5 py-2.5">
                <p className="font-bold text-[#6EE7B7]">Dec 23 Cutoff</p>
                <p className="text-white/85">Nairobi Next-Day Stock</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative min-h-[280px] bg-[#064E3B] p-5 flex items-start justify-end">
            <img
              src={DECEMBER_IMAGES.fashionFlatlay}
              alt="Curated December holiday fashion and tech gifts"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <img
              src={DECEMBER_IMAGES.desembaSaleBadge}
              alt="Desemba Sale — Sherehe ni Kwetu. Bei ni Poa!"
              referrerPolicy="no-referrer"
              className="relative z-10 w-36 sm:w-44 h-auto object-contain drop-shadow-[0_12px_20px_rgba(15,23,42,0.55)]"
            />
          </div>
        </div>
      </section>

      {/* Deal of the Day: Dark Slate & Salibay Magenta/Emerald Color Block */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-8 pt-10 reveal-on-scroll">
        <div className="rounded-[18px] bg-[#0F172A] text-white p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 aspect-[4/3] rounded-[14px] overflow-hidden bg-white p-3">
            <img
              src={featuredDeal.imageUrl}
              alt={featuredDeal.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover rounded-[10px]"
            />
          </div>

          <div className="lg:col-span-7 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-[#B91C1C] text-white text-xs font-bold">
                -{featuredDeal.discountPct}% Holiday Markdown
              </span>
              <span className="px-3 py-1 rounded-full bg-[#047857] text-white text-xs font-medium inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                Ships Priority from US
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-bold leading-snug">
              {featuredDeal.title}
            </h2>

            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-bold text-[#34D399] tabular-nums">
                {formatKES(featuredDeal.priceKES)}
              </span>
              <span className="text-sm text-slate-400 line-through tabular-nums">
                {formatKES(featuredDeal.originalPriceKES)}
              </span>
            </div>

            <div>
              <div className="flex items-center justify-between text-xs text-slate-300 mb-1.5">
                <span>December Flight Allocation</span>
                <span className="font-semibold text-[#FDE68A]">
                  {featuredDeal.stockRemaining} left of {featuredDeal.stockTotal}
                </span>
              </div>
              <div className="h-2.5 rounded-full bg-white/15 overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#EC008C]"
                  style={{ width: `${stockPct}%` }}
                />
              </div>
            </div>

            <div className="pt-2 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onAddToCart(featuredDeal)}
                className="px-7 py-3.5 rounded-full bg-[#D1007C] hover:bg-[#B30068] text-white text-xs font-semibold inline-flex items-center gap-2 cursor-pointer"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                <span>Claim Deal in Bag</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onSelectCategory('electronics');
                  onNavigateToCatalog();
                }}
                className="px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-medium inline-flex items-center gap-2 cursor-pointer"
              >
                <span>More Tech Deals</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Curated December Color-Block Gift Bundles */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-8 pt-12 reveal-on-scroll">
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#991B1B]">
            Ready-to-Gift Bundles
          </p>
          <h2 className="text-2xl sm:text-[30px] font-bold text-[#0F172A] mt-1">
            Curated Holiday Gift Sets
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {DECEMBER_HOLIDAY_BUNDLES.map((bundle) => {
            const added = addedBundleId === bundle.id;
            return (
              <div
                key={bundle.id}
                className={`rounded-[18px] overflow-hidden flex flex-col justify-between ${bundle.accentClass}`}
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={bundle.imageUrl}
                    alt={bundle.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider opacity-90">
                      <Gift className="w-3.5 h-3.5" aria-hidden="true" />
                      {bundle.tag}
                    </span>
                    <h3 className="text-xl font-bold mt-1.5">{bundle.title}</h3>
                    <p className="text-xs opacity-85 mt-1.5 leading-relaxed">
                      {bundle.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-white/20 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-lg font-bold tabular-nums">
                        {formatKES(bundle.priceKES)}
                      </p>
                      <p className="text-[11px] line-through opacity-75 tabular-nums">
                        {formatKES(bundle.originalPriceKES)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleAddBundle(bundle)}
                      className={`px-5 py-2.5 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${bundle.pillClass}`}
                    >
                      {added ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Added</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5" />
                          <span>Add Bundle</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Festive Discounted Products */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-8 pt-12 reveal-on-scroll">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-[#0F172A]">All December Savings</h2>
          <p className="text-sm text-[#475569] mt-1">
            Verified price drops with landed KES pricing and customs included.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {discountedProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
              onOpenProduct={onNavigate ? (id) => onNavigate('product', id) : undefined}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
