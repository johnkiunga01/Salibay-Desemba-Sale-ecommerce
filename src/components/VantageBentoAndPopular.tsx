import { ArrowRight, ArrowUpRight, MoveRight, Sparkles, Zap } from 'lucide-react';
import { DECEMBER_IMAGES, PRODUCTS } from '../data/marketplaceData';
import type { PageRouteId, Product, StoreOrigin } from '../types/marketplace';
import { formatKES } from '../utils/marketplace';
import { DecemberSnowfall } from './DecemberDecor';
import { ProductVisual } from './ProductVisual';

interface MostPopularSectionProps {
  onAddToCart: (product: Product) => void;
  onOpenProduct?: (productId: string) => void;
  onViewAll: () => void;
}

export function MostPopularHolidaySection({
  onAddToCart,
  onOpenProduct,
  onViewAll,
}: MostPopularSectionProps) {
  const popular = PRODUCTS.slice(0, 3);

  return (
    <section className="max-w-[1280px] mx-auto px-4 sm:px-8 py-12 reveal-on-scroll">
      <div className="flex items-end justify-between pb-4 border-b border-[#E2E8F0] mb-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#047857]">
            Most requested across Kenya this December
          </p>
          <h2 className="text-2xl sm:text-[28px] font-bold tracking-tight text-[#0F172A] mt-1">
            Featured Hardware &amp; Holiday Picks
          </h2>
        </div>

        <button
          type="button"
          onClick={onViewAll}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C40074] hover:underline cursor-pointer"
        >
          <span>View collections</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {popular.map((item) => (
          <div
            key={item.id}
            className="group bg-white rounded-[14px] border border-[#E2E8F0] p-4 flex flex-col justify-between transition-all duration-200 hover:border-[#EC008C]/50 hover:shadow-md"
          >
            <div className="relative aspect-square rounded-[10px] overflow-hidden bg-[#F8FAFC]">
              <button
                type="button"
                onClick={() => onOpenProduct?.(item.id)}
                aria-label={`Open product details for ${item.title}`}
                className="block w-full h-full cursor-pointer"
              >
                <ProductVisual
                  imageUrl={item.imageUrl}
                  visualKind={item.visualKind}
                  title={item.title}
                  className="transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </button>
              <button
                type="button"
                onClick={() => onAddToCart(item)}
                aria-label={`Quick add ${item.title} to cart`}
                className="absolute top-3 right-3 w-10 h-10 rounded-full bg-[#D1007C] hover:bg-[#B30068] text-white flex items-center justify-center transition-colors duration-200 shadow-sm cursor-pointer"
              >
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>

            <div className="pt-4 flex items-end justify-between gap-3">
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#047857]">
                  {item.flag} {item.storeLabel}
                </p>
                <h3 className="text-base font-bold text-[#0F172A] line-clamp-1 mt-0.5">
                  <button
                    type="button"
                    onClick={() => onOpenProduct?.(item.id)}
                    className="text-left hover:text-[#C40074] cursor-pointer"
                  >
                    {item.title}
                  </button>
                </h3>
              </div>
              <span className="text-sm font-bold text-[#0F172A] tabular-nums shrink-0">
                {formatKES(item.priceKES)}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

interface BentoCollectionsSectionProps {
  onSelectStore: (store: StoreOrigin) => void;
  onNavigate: (page: PageRouteId, param?: string) => void;
}

export function VantageBentoCollections({
  onSelectStore,
  onNavigate,
}: BentoCollectionsSectionProps) {
  return (
    <section className="max-w-[1280px] mx-auto px-4 sm:px-8 py-10 reveal-on-scroll">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 h-auto lg:h-[580px]">
        {/* Large Left Panel: December Home & Espresso Hosting + Pine Color Accent */}
        <div className="lg:col-span-7 relative rounded-[18px] overflow-hidden group min-h-[360px] bg-[#064E3B]">
          <img
            src={DECEMBER_IMAGES.hostingTable}
            alt="Nairobi December Holiday Home and Espresso Table"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#064E3B]/92 via-[#064E3B]/35 to-transparent"
            aria-hidden="true"
          />
          <DecemberSnowfall density="subtle" />

          <div className="relative z-10 h-full flex flex-col justify-between p-7 sm:p-10 text-white">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FDE68A] text-[#064E3B] text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                December Hosting Edit
              </span>
              <span className="text-xs font-medium text-white/90 bg-white/15 px-3 py-1 rounded-full backdrop-blur-xs">
                🇰🇪 Nairobi Next-Day
              </span>
            </div>

            <div className="flex items-end justify-between gap-4">
              <div>
                <h2 className="text-3xl sm:text-[40px] font-bold tracking-[-0.5px] leading-tight">
                  Holiday Home &amp; Espresso Hosting
                </h2>
                <p className="text-base text-white/90 mt-2 max-w-md">
                  240V stainless coffee makers &amp; kitchen essentials stocked locally in Nairobi
                  for M-Pesa next-day doorstep dispatch.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    onSelectStore('KE');
                    onNavigate('collection', 'home');
                  }}
                  className="mt-5 px-7 py-3.5 rounded-full bg-[#D1007C] hover:bg-[#B30068] text-white text-xs font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <span>Shop Local Hosting</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => onNavigate('december-deals')}
                aria-label="Shop Desemba Sale Deals"
                className="hidden sm:block shrink-0 cursor-pointer transition-transform duration-200 hover:scale-[1.04]"
              >
                <img
                  src={DECEMBER_IMAGES.desembaSaleBadge}
                  alt="Desemba Sale — Sherehe ni Kwetu. Bei ni Poa!"
                  referrerPolicy="no-referrer"
                  className="w-32 lg:w-40 h-auto object-contain drop-shadow-[0_12px_20px_rgba(6,78,59,0.7)]"
                />
              </button>
            </div>
          </div>
        </div>

        {/* Right Stack: Salibay Magenta + Salibay Emerald Color-Blocked Split Tiles */}
        <div className="lg:col-span-5 grid grid-rows-2 gap-5">
          {/* Tile Top: Salibay Deep Magenta Color Block + Fashion Flatlay */}
          <button
            type="button"
            onClick={() => onNavigate('collection', 'fashion')}
            className="relative rounded-[18px] overflow-hidden group text-left min-h-[250px] bg-[#B30068] cursor-pointer grid grid-cols-12"
          >
            <div className="col-span-7 p-6 flex flex-col justify-between text-white relative z-10">
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-[#FCE7F3]">
                Collection · Fashion
              </span>
              <div>
                <h3 className="text-xl sm:text-2xl font-bold leading-snug">
                  Gifting Wardrobe &amp; Watches
                </h3>
                <p className="text-xs text-white/90 mt-1">
                  Up to 25% off curated holiday drops
                </p>
                <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#FDE68A] group-hover:translate-x-0.5 transition-transform">
                  <span>Shop Collection</span>
                  <MoveRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </div>
            </div>
            <div className="col-span-5 relative overflow-hidden">
              <img
                src={DECEMBER_IMAGES.fashionFlatlay}
                alt="December Fashion Gift Box Flatlay"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
              />
            </div>
          </button>

          {/* Tile Bottom: Salibay Emerald Color Block + Global Air Parcel */}
          <button
            type="button"
            onClick={() => onNavigate('collections')}
            className="relative rounded-[18px] overflow-hidden group text-left min-h-[250px] bg-[#047857] cursor-pointer grid grid-cols-12"
          >
            <div className="col-span-7 p-6 flex flex-col justify-between text-white relative z-10">
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-[#A7F3D0]">
                <Zap className="w-3.5 h-3.5" aria-hidden="true" />
                All Shopify Collections
              </span>
              <div>
                <h3 className="text-xl sm:text-2xl font-bold leading-snug">
                  Browse Curated Collections
                </h3>
                <p className="text-xs text-white/90 mt-1">
                  Next-day Nairobi, Under 5K, Tech &amp; Home
                </p>
                <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-white group-hover:translate-x-0.5 transition-transform">
                  <span>View All Collections</span>
                  <MoveRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </div>
            </div>
            <div className="col-span-5 relative overflow-hidden">
              <img
                src={DECEMBER_IMAGES.globalAirParcel}
                alt="GoShipping Priority December Global Parcels"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
              />
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}
