import { useEffect, useState } from 'react';
import {
  Check,
  ChevronRight,
  Gift,
  Minus,
  Plane,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
} from 'lucide-react';
import { PRODUCTS } from '../../data/marketplaceData';
import type { PageRouteId, Product } from '../../types/marketplace';
import { formatKES } from '../../utils/marketplace';
import { ProductCard } from '../ProductCard';
import { ProductVisual } from '../ProductVisual';

interface ProductPageProps {
  productId: string;
  onAddToCartWithOptions: (product: Product, quantity: number, variantLabel?: string) => void;
  onBuyNow: (product: Product, quantity: number, variantLabel?: string) => void;
  onAddToCartQuick: (product: Product) => void;
  onNavigate: (page: PageRouteId, param?: string) => void;
}

export function ProductPage({
  productId,
  onAddToCartWithOptions,
  onBuyNow,
  onAddToCartQuick,
  onNavigate,
}: ProductPageProps) {
  const product = PRODUCTS.find((p) => p.id === productId) ?? PRODUCTS[0];
  const gallery =
    product.galleryImages && product.galleryImages.length > 0
      ? product.galleryImages
      : product.imageUrl
      ? [product.imageUrl]
      : [];

  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [selectedColor, setSelectedColor] = useState(
    product.swatches?.[0]?.name ?? ''
  );
  const [selectedOption, setSelectedOption] = useState(
    product.options?.[0] ?? 'Standard Edition'
  );
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'specs' | 'delivery' | 'reviews'>('specs');
  const [added, setAdded] = useState(false);

  useEffect(() => {
    setSelectedImageIdx(0);
    setSelectedColor(product.swatches?.[0]?.name ?? '');
    setSelectedOption(product.options?.[0] ?? 'Standard Edition');
    setQuantity(1);
    setAdded(false);
  }, [product]);

  const variantLabel = [selectedColor, selectedOption].filter(Boolean).join(' · ');

  const relatedProducts = PRODUCTS.filter(
    (p) => p.id !== product.id && (p.category === product.category || p.origin === product.origin)
  ).slice(0, 4);

  const handleAdd = () => {
    onAddToCartWithOptions(product, quantity, variantLabel);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1400);
  };

  const specs =
    product.specs ?? [
      { label: 'Fulfilment Origin', value: `${product.flag} ${product.storeLabel}` },
      { label: 'Customs Clearance', value: 'GoShipping KRA Pre-Cleared' },
      { label: 'Delivery SLA', value: product.deliverySla },
      { label: 'Payment Methods', value: 'M-Pesa STK · Visa · Mastercard' },
    ];

  const reviews =
    product.reviews ?? [
      {
        id: 'default-rev-1',
        author: 'Wanjiku K.',
        city: 'Kilimani, Nairobi',
        rating: 5,
        date: 'Dec 01, 2026',
        title: 'Delivered intact with exact landed KES quote',
        body: 'Seamless M-Pesa checkout and proactive GoShipping tracking updates until the rider arrived.',
        verified: true,
      },
    ];

  return (
    <div className="bg-white pb-24 md:pb-16">
      {/* Breadcrumb */}
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 pt-6 pb-4">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-[#64748B] flex-wrap">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="hover:text-[#047857] cursor-pointer"
          >
            Home
          </button>
          <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
          <button
            type="button"
            onClick={() => onNavigate('collection', product.category)}
            className="capitalize hover:text-[#047857] cursor-pointer"
          >
            {product.category}
          </button>
          <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
          <span className="text-[#0F172A] font-medium truncate">{product.title}</span>
        </nav>
      </div>

      {/* Shopify Sticky Gallery Left + Contiguous Purchase Module Right */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        {/* Left: Sticky Media Gallery */}
        <div className="lg:col-span-7 space-y-4">
          <div className="lg:sticky lg:top-32 space-y-3">
            <div className="relative aspect-[4/3] rounded-[18px] overflow-hidden bg-[#F8FAFC] border border-[#E2E8F0]">
              <ProductVisual
                imageUrl={gallery[selectedImageIdx] ?? product.imageUrl}
                visualKind={product.visualKind}
                title={product.title}
              />
              <div className="absolute top-4 left-4 flex items-center gap-2">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    product.isNextDay
                      ? 'bg-[#064E3B] text-white'
                      : 'bg-white/95 text-[#0F172A] border border-[#E2E8F0]'
                  }`}
                >
                  {product.flag} {product.storeLabel}
                </span>
                {product.discountPct > 0 && (
                  <span className="px-3 py-1 rounded-full bg-[#B91C1C] text-white text-xs font-bold tabular-nums">
                    Save {product.discountPct}%
                  </span>
                )}
              </div>
            </div>

            {gallery.length > 1 && (
              <div className="grid grid-cols-4 gap-3">
                {gallery.map((imgUrl, idx) => (
                  <button
                    key={imgUrl + idx}
                    type="button"
                    onClick={() => setSelectedImageIdx(idx)}
                    aria-label={`View gallery photo ${idx + 1}`}
                    className={`aspect-[4/3] rounded-[12px] overflow-hidden border-2 transition-colors cursor-pointer bg-[#F8FAFC] ${
                      selectedImageIdx === idx
                        ? 'border-[#EC008C]'
                        : 'border-[#E2E8F0] hover:border-[#94A3B8]'
                    }`}
                  >
                    <img
                      src={imgUrl}
                      alt={`${product.title} view ${idx + 1}`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right: Contiguous Purchase Module */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-2 border-b border-[#E2E8F0] pb-5">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-[#047857]">{product.brand}</span>
              <span className="text-[#64748B] tabular-nums">
                SKU: {product.sku ?? product.id.toUpperCase()}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold text-[#0F172A] tracking-tight leading-tight">
              {product.title}
            </h1>

            <div className="flex items-center gap-3 pt-1">
              <span className="inline-flex items-center gap-1 text-sm font-semibold text-[#0F172A] tabular-nums">
                <Star className="w-4 h-4 fill-current text-[#F59E0B]" aria-hidden="true" />
                {product.rating.toFixed(1)}
              </span>
              <button
                type="button"
                onClick={() => setActiveTab('reviews')}
                className="text-xs font-medium text-[#047857] hover:underline cursor-pointer"
              >
                {product.reviewsCount} verified ratings
              </button>
              <span className="text-xs font-medium text-[#064E3B] bg-[#ECFDF5] px-2.5 py-0.5 rounded-full">
                {product.stockRemaining
                  ? `Only ${product.stockRemaining} left in batch`
                  : 'In Stock'}
              </span>
            </div>
          </div>

          {/* Pricing & Customs Inclusion */}
          <div className="space-y-1.5">
            <div className="flex items-baseline gap-3">
              <span
                className="text-3xl font-bold text-[#0F172A] tabular-nums"
                data-testid="pdp-price-kes"
              >
                {formatKES(product.priceKES)}
              </span>
              {product.originalPriceKES > product.priceKES && (
                <span className="text-base text-[#64748B] line-through tabular-nums">
                  {formatKES(product.originalPriceKES)}
                </span>
              )}
            </div>
            <p className="text-xs text-[#064E3B] font-medium inline-flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#047857]" aria-hidden="true" />
              <span>All-in Landed KES · Air Freight &amp; GoShipping KRA Customs Included</span>
            </p>
          </div>

          <p className="text-sm text-[#475569] leading-relaxed">
            {product.description ??
              'Verified cross-border and local marketplace listing with transparent landed Kenyan Shilling pricing and full GoShipping customs clearance.'}
          </p>

          {/* Swatch Variants */}
          {product.swatches && product.swatches.length > 0 && (
            <div className="space-y-2">
              <p className="text-xs font-semibold text-[#0F172A]">
                Color / Finish: <span className="text-[#047857]">{selectedColor}</span>
              </p>
              <div className="flex flex-wrap gap-2.5">
                {product.swatches.map((swatch) => {
                  const selected = selectedColor === swatch.name;
                  return (
                    <button
                      key={swatch.name}
                      type="button"
                      onClick={() => setSelectedColor(swatch.name)}
                      aria-label={`Select color ${swatch.name}`}
                      className={`px-3 py-2 rounded-full border text-xs font-medium inline-flex items-center gap-2 cursor-pointer transition-colors ${
                        selected
                          ? 'border-[#047857] bg-[#ECFDF5] text-[#0F172A]'
                          : 'border-[#E2E8F0] bg-white text-[#475569] hover:border-[#94A3B8]'
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-black/15"
                        style={{ backgroundColor: swatch.hex }}
                      />
                      <span>{swatch.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Option Variant Selector */}
          {product.options && product.options.length > 0 && (
            <div className="space-y-2">
              <p className="text-xs font-semibold text-[#0F172A]">
                {product.optionsLabel ?? 'Option'}:{' '}
                <span className="text-[#047857]">{selectedOption}</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {product.options.map((opt) => {
                  const selected = selectedOption === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setSelectedOption(opt)}
                      className={`px-3.5 py-2 rounded-[10px] border text-xs font-medium cursor-pointer transition-colors ${
                        selected
                          ? 'border-[#047857] bg-[#047857] text-white'
                          : 'border-[#E2E8F0] bg-white text-[#0F172A] hover:border-[#047857]'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Quantity + Add to Cart + Buy Now */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center gap-3">
              <div className="inline-flex items-center border border-[#CBD5E1] rounded-full bg-[#F8FAFC] h-12 px-1">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-[#E2E8F0] cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-10 text-center text-sm font-bold tabular-nums" data-testid="pdp-qty">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                  aria-label="Increase quantity"
                  className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-[#E2E8F0] cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className={`flex-1 h-12 px-6 rounded-full text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                  added
                    ? 'bg-[#047857] text-white'
                    : 'bg-[#D1007C] hover:bg-[#B30068] text-white'
                }`}
              >
                {added ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Added to Bag</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" />
                    <span>Add to Cart · {formatKES(product.priceKES * quantity)}</span>
                  </>
                )}
              </button>
            </div>

            <button
              type="button"
              onClick={() => onBuyNow(product, quantity, variantLabel)}
              className="w-full h-12 px-6 rounded-full bg-[#064E3B] hover:bg-[#047857] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              Buy It Now with M-Pesa / Card
            </button>
          </div>

          {/* Delivery & Holiday Ribbon Color Box */}
          <div className="rounded-[14px] bg-[#F8FAFC] border border-[#E2E8F0] p-4 space-y-2.5 text-xs">
            <div className="flex items-center gap-2.5 text-[#0F172A] font-semibold">
              {product.isNextDay ? (
                <Truck className="w-4 h-4 text-[#064E3B]" aria-hidden="true" />
              ) : (
                <Plane className="w-4 h-4 text-[#047857]" aria-hidden="true" />
              )}
              <span>{product.deliverySla}</span>
            </div>
            <div className="flex items-center gap-2.5 text-[#991B1B] font-medium">
              <Gift className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>December Bonus: Complimentary festive wrapping &amp; holiday message card</span>
            </div>
          </div>

          {/* Interactive Details Tabs */}
          <div className="pt-2">
            <div className="flex border-b border-[#E2E8F0] gap-6" role="tablist">
              {(
                [
                  { id: 'specs', label: 'Specifications' },
                  { id: 'delivery', label: 'Kenya Delivery & Duty' },
                  { id: 'reviews', label: `Reviews (${reviews.length})` },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`pb-3 text-xs font-semibold border-b-2 transition-colors cursor-pointer ${
                    activeTab === tab.id
                      ? 'border-[#047857] text-[#047857]'
                      : 'border-transparent text-[#64748B] hover:text-[#0F172A]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="pt-4">
              {activeTab === 'specs' && (
                <dl className="divide-y divide-[#E2E8F0] text-xs">
                  {specs.map((row) => (
                    <div key={row.label} className="py-2.5 flex justify-between gap-4">
                      <dt className="text-[#64748B] font-medium">{row.label}</dt>
                      <dd className="text-[#0F172A] font-semibold text-right">{row.value}</dd>
                    </div>
                  ))}
                </dl>
              )}

              {activeTab === 'delivery' && (
                <div className="text-xs text-[#475569] space-y-2 leading-relaxed">
                  <p>
                    • <strong>Nairobi Metro:</strong> Next-day rider drop after customs clearance or
                    immediate next-day dispatch for Local stock.
                  </p>
                  <p>
                    • <strong>Mombasa, Kisumu &amp; Nakuru:</strong> Overnight shuttle courier within
                    48 hours of Nairobi hub arrival.
                  </p>
                  <p>
                    • <strong>Zero Hidden Charges:</strong> GoShipping handles KRA import declaration
                    and VAT upfront inside your landed KES price.
                  </p>
                </div>
              )}

              {activeTab === 'reviews' && (
                <div className="space-y-3">
                  {reviews.map((rev) => (
                    <div key={rev.id} className="p-3.5 rounded-[12px] bg-[#F8FAFC] border border-[#E2E8F0]">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-[#0F172A]">
                          {rev.author} · <span className="font-normal text-[#64748B]">{rev.city}</span>
                        </span>
                        <span className="text-[#047857] font-medium">{rev.date}</span>
                      </div>
                      <p className="text-xs font-semibold text-[#0F172A] mt-1">{rev.title}</p>
                      <p className="text-xs text-[#475569] mt-0.5">{rev.body}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Related Products Shelf */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-8 pt-16">
        <div className="flex items-end justify-between pb-4 border-b border-[#E2E8F0] mb-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#047857]">
              Complete Your Order
            </p>
            <h2 className="text-2xl font-bold text-[#0F172A] mt-1">You May Also Like</h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('collections')}
            className="text-xs font-semibold text-[#C40074] hover:underline cursor-pointer"
          >
            Explore All Collections
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {relatedProducts.map((rel) => (
            <ProductCard
              key={rel.id}
              product={rel}
              onAddToCart={onAddToCartQuick}
              onOpenProduct={(id) => onNavigate('product', id)}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
