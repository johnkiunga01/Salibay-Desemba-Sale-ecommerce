import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Award,
  Clock,
  Gift,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Truck,
} from 'lucide-react';
import { DECEMBER_IMAGES } from '../../data/marketplaceData';
import type {
  CategoryId,
  PageRouteId,
  Product,
  SortOption,
  StoreOrigin,
} from '../../types/marketplace';
import { CatalogSection } from '../CatalogSection';
import { DecemberHolidayPill, DecemberSnowfall } from '../DecemberDecor';
import { TestimonialsSection } from '../TestimonialsSection';
import { MostPopularHolidaySection, VantageBentoCollections } from '../VantageBentoAndPopular';

interface HomePageProps {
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

export function HomePage({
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
}: HomePageProps) {
  const [secondsLeft, setSecondsLeft] = useState(5 * 3600 + 42 * 60 + 18);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 3600));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const hrs = String(Math.floor(secondsLeft / 3600)).padStart(2, '0');
  const mins = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  return (
    <div className="bg-white">
      {/* Editorial Split Hero: Left Deep Pine Color Block + Right Nairobi December Lifestyle Photo */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-8 pt-6 pb-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 rounded-[22px] overflow-hidden border border-[#E2E8F0] shadow-sm min-h-[480px] lg:min-h-[540px]">
          {/* Left Color Block */}
          <div className="lg:col-span-6 relative bg-[#064E3B] salibay-pattern-bg text-white p-8 sm:p-12 lg:p-14 flex flex-col justify-between overflow-hidden">
            <DecemberSnowfall />

            <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
              <DecemberHolidayPill label="December Gift Season · Air & Local Express" tone="magenta" />
              <span className="text-xs font-semibold tracking-wide text-[#6EE7B7]">
                Your Gateway to Global Stores
              </span>
            </div>

            <div className="relative z-10 my-8 space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-[58px] font-bold tracking-[-1px] leading-[1.06] text-balance">
                One Cart. Five Global Hubs.
              </h1>
              <p className="text-base sm:text-lg text-white/88 max-w-lg leading-relaxed">
                Shop next-day Nairobi essentials or import December gifts from Amazon US, UK,
                China 1688, and Dubai UAE — priced cleanly in Kenyan Shillings.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    onSelectStore('KE');
                    onNavigate('catalog');
                  }}
                  className="py-3.5 px-7 rounded-full bg-[#D1007C] hover:bg-[#B30068] text-white text-xs font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <span>Shop Local Next-Day</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('december-deals')}
                  className="py-3.5 px-7 rounded-full bg-white/10 hover:bg-white/20 border border-white/40 text-white text-xs font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#FDE68A]" aria-hidden="true" />
                  <span>December Gift Deals</span>
                </button>
              </div>
            </div>

            <div className="relative z-10 pt-5 border-t border-white/15 grid grid-cols-3 gap-4 text-xs">
              <div>
                <p className="font-bold text-white text-sm tabular-nums">500k+</p>
                <p className="text-white/75">Landed KES Catalog</p>
              </div>
              <div>
                <p className="font-bold text-[#FDE68A] text-sm">Dec 20</p>
                <p className="text-white/75">Global Flight Cutoff</p>
              </div>
              <div>
                <p className="font-bold text-[#6EE7B7] text-sm">Next-Day</p>
                <p className="text-white/75">Nairobi &amp; Mombasa</p>
              </div>
            </div>
          </div>

          {/* Right Split Photography Panel */}
          <div className="lg:col-span-6 relative min-h-[360px] lg:min-h-full bg-[#047857]">
            <img
              src={DECEMBER_IMAGES.heroGifts}
              alt="Salibay December holiday gifts and wireless electronics ready for Nairobi delivery"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/80 via-[#0F172A]/15 to-transparent"
              aria-hidden="true"
            />

            {/* Non-overlapping Top-Right Desemba Sale Emblem + Bottom-Left Assisted Purchase Card */}
            <div className="relative z-10 h-full min-h-[360px] p-5 sm:p-8 flex flex-col justify-between gap-6">
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => onNavigate('december-deals')}
                  aria-label="Shop Desemba Sale — Sherehe ni Kwetu. Bei ni Poa!"
                  className="animate-float-gentle group cursor-pointer rounded-[14px] focus-visible:outline-2"
                >
                  <img
                    src={DECEMBER_IMAGES.desembaSaleBadge}
                    alt="Desemba Sale — Sherehe ni Kwetu. Bei ni Poa!"
                    referrerPolicy="no-referrer"
                    className="w-36 sm:w-44 lg:w-52 h-auto object-contain drop-shadow-[0_14px_24px_rgba(15,23,42,0.55)] transition-transform duration-200 group-hover:scale-[1.03]"
                  />
                </button>
              </div>

              <div className="animate-float-gentle self-start bg-white/95 backdrop-blur-md text-[#0F172A] rounded-[14px] p-4 border border-white/60 shadow-lg max-w-xs">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#991B1B]">
                  <Gift className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Paste Any Global Store Link</span>
                </div>
                <p className="text-xs text-[#475569] mt-1">
                  Instant US, UK, China &amp; Dubai landed KES quote including KRA customs.
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('assisted-purchase')}
                  className="mt-2.5 text-xs font-bold text-[#047857] hover:text-[#C40074] inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>Try Paste-a-Link Calculator</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Photography + Color-Blocked Bento Collections */}
      <VantageBentoCollections onSelectStore={onSelectStore} onNavigate={onNavigate} />

      {/* 4 Official Salibay Brand Pillars */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-8 py-4 reveal-on-scroll">
        <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-[14px] p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs text-[#0F172A]">
          <div className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-full bg-[#ECFDF5] text-[#047857] flex items-center justify-center shrink-0">
              <Truck className="w-4 h-4" aria-hidden="true" />
            </span>
            <span>
              <strong>Ultra Fast Shipping</strong> · Next-day Nairobi &amp; 5–8 day air
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-full bg-[#FDF2F8] text-[#C40074] flex items-center justify-center shrink-0">
              <Smartphone className="w-4 h-4" aria-hidden="true" />
            </span>
            <span>
              <strong>Safe Payment</strong> · M-Pesa STK &amp; protected cards
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-full bg-[#ECFDF5] text-[#064E3B] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
            </span>
            <span>
              <strong>Shop with Confidence</strong> · KRA customs cleared upfront
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-full bg-[#FDF2F8] text-[#B30068] flex items-center justify-center shrink-0">
              <Award className="w-4 h-4" aria-hidden="true" />
            </span>
            <span>
              <strong>Manufacturer&apos;s Warranty</strong> · 100% genuine sealed gear
            </span>
          </div>
        </div>
      </section>

      {/* Feature Color Block: Evergreen & Slate Flight Cutoff featuring Desemba Sale Badge */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-8 pt-6 reveal-on-scroll">
        <div className="relative rounded-[18px] overflow-hidden bg-gradient-to-r from-[#0F172A] via-[#065F46] to-[#064E3B] text-white px-6 sm:px-10 py-8 sm:py-10 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="salibay-pattern-bg absolute inset-0 pointer-events-none" aria-hidden="true" />
          <DecemberSnowfall density="subtle" />

          <div className="relative z-10 flex flex-col sm:flex-row items-center sm:items-center gap-5 sm:gap-7 max-w-3xl text-center sm:text-left">
            <button
              type="button"
              onClick={() => onNavigate('december-deals')}
              aria-label="Open Desemba Sale Deals"
              className="shrink-0 cursor-pointer transition-transform duration-200 hover:scale-[1.03]"
            >
              <img
                src={DECEMBER_IMAGES.desembaSaleBadge}
                alt="Desemba Sale — Sherehe ni Kwetu. Bei ni Poa!"
                referrerPolicy="no-referrer"
                className="w-40 sm:w-48 h-auto object-contain drop-shadow-[0_12px_24px_rgba(0,0,0,0.45)]"
              />
            </button>

            <div className="space-y-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#FDE68A]">
                <Clock className="w-4 h-4" aria-hidden="true" />
                December Air-Freight Consolidation Window
              </span>
              <h2 className="text-2xl sm:text-[30px] font-bold tracking-[-0.32px] leading-tight">
                Lock in US &amp; UK holiday gifts before tonight&apos;s Nairobi cargo flight
              </h2>
            </div>
          </div>

          <div className="relative z-10 flex flex-wrap items-center justify-center gap-4 shrink-0">
            <div className="text-lg font-bold tabular-nums bg-white/15 border border-white/20 px-4 py-2.5 rounded-[10px]">
              {hrs}:{mins}:{secs}
            </div>
            <button
              type="button"
              onClick={() => onNavigate('december-deals')}
              className="py-3.5 px-7 rounded-full bg-[#D1007C] hover:bg-[#B30068] text-white text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer"
            >
              Shop December Cutoff
            </button>
          </div>
        </div>
      </section>

      {/* Featured Holiday Trio */}
      <MostPopularHolidaySection
        onAddToCart={onAddToCart}
        onViewAll={() => onNavigate('collections')}
        onOpenProduct={(id) => onNavigate('product', id)}
      />

      {/* Store-Filtered Global Catalog Preview */}
      <CatalogSection
        heading="Store-Filtered Global Catalog"
        subheading="Switch country hubs or filter by KES price and next-day availability."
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

      <TestimonialsSection />
    </div>
  );
}
