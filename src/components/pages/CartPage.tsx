import { useState } from 'react';
import {
  ArrowRight,
  Gift,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Tag,
  Trash2,
  Truck,
} from 'lucide-react';
import { KENYA_SHIPPING_ZONES } from '../../data/marketplaceData';
import type { CartItem, PageRouteId } from '../../types/marketplace';
import { calculateCartTotals, calculateCheckoutSummary, formatKES } from '../../utils/marketplace';
import { ProductVisual } from '../ProductVisual';

interface CartPageProps {
  items: CartItem[];
  promoCode: string;
  giftNote: string;
  selectedZoneId: string;
  onUpdateQty: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onPromoCodeChange: (code: string) => void;
  onGiftNoteChange: (note: string) => void;
  onSelectZone: (zoneId: string) => void;
  onNavigate: (page: PageRouteId, param?: string) => void;
}

export function CartPage({
  items,
  promoCode,
  giftNote,
  selectedZoneId,
  onUpdateQty,
  onRemoveItem,
  onPromoCodeChange,
  onGiftNoteChange,
  onSelectZone,
  onNavigate,
}: CartPageProps) {
  const [promoDraft, setPromoDraft] = useState(promoCode);
  const totals = calculateCartTotals(items);
  const activeZone =
    KENYA_SHIPPING_ZONES.find((z) => z.id === selectedZoneId) ?? KENYA_SHIPPING_ZONES[0];

  const summary = calculateCheckoutSummary({
    subtotalKES: totals.subtotalKES,
    promoCode,
    baseShippingKES: activeZone.baseFeeKES,
    freeThresholdKES: activeZone.freeThresholdKES,
  });

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    onPromoCodeChange(promoDraft.trim().toUpperCase());
  };

  return (
    <div className="bg-white pb-16">
      <section className="max-w-[1280px] mx-auto px-4 sm:px-8 pt-8">
        <div className="flex flex-wrap items-end justify-between gap-4 pb-6 border-b border-[#E2E8F0]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#047857]">
              Salibay Bag &amp; Gift Console
            </p>
            <h1 className="text-3xl font-bold text-[#0F172A] mt-1">
              Your Shopping Cart ({totals.totalCount})
            </h1>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('collections')}
            className="text-xs font-semibold text-[#047857] hover:underline cursor-pointer"
          >
            Continue Shopping
          </button>
        </div>

        {items.length === 0 ? (
          <div className="my-12 rounded-[18px] bg-[#F8FAFC] border border-[#E2E8F0] p-14 text-center space-y-4">
            <div className="w-14 h-14 rounded-full bg-[#ECFDF5] text-[#047857] flex items-center justify-center mx-auto">
              <ShoppingBag className="w-7 h-7" aria-hidden="true" />
            </div>
            <h2 className="text-xl font-bold text-[#0F172A]">Your bag is currently empty</h2>
            <p className="text-sm text-[#475569] max-w-md mx-auto">
              Add local Nairobi next-day items or global imports from US, UK, China, or Dubai.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('collections')}
              className="px-7 py-3.5 rounded-full bg-[#D1007C] hover:bg-[#B30068] text-white text-xs font-semibold cursor-pointer"
            >
              Browse Salibay Collections
            </button>
          </div>
        ) : (
          <div className="pt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left: Itemized Cart Table + Order Note */}
            <div className="lg:col-span-8 space-y-6">
              <div className="rounded-[16px] border border-[#E2E8F0] divide-y divide-[#E2E8F0]">
                {items.map((item) => (
                  <div key={item.id} className="p-5 flex flex-col sm:flex-row gap-4 sm:items-center">
                    <button
                      type="button"
                      onClick={() => item.productId && onNavigate('product', item.productId)}
                      className="w-24 h-24 rounded-[12px] bg-[#F8FAFC] overflow-hidden shrink-0 cursor-pointer"
                    >
                      <ProductVisual
                        imageUrl={item.imageUrl}
                        visualKind={item.visualKind ?? 'headphones'}
                        title={item.title}
                      />
                    </button>

                    <div className="flex-1 min-w-0 space-y-1">
                      <span className="text-xs font-medium text-[#047857]">
                        {item.flag} {item.storeLabel}
                      </span>
                      <h2 className="text-base font-bold text-[#0F172A]">
                        {item.title}
                      </h2>
                      {item.variantLabel && (
                        <p className="text-xs text-[#475569]">{item.variantLabel}</p>
                      )}
                      <p className="text-xs text-[#064E3B] font-medium">{item.deliverySla}</p>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
                      <div className="inline-flex items-center border border-[#CBD5E1] rounded-full bg-[#F8FAFC]">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, -1)}
                          aria-label={`Decrease quantity for ${item.title}`}
                          className="w-8 h-8 flex items-center justify-center rounded-l-full hover:bg-[#E2E8F0] cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-3 text-xs font-bold tabular-nums">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, 1)}
                          aria-label={`Increase quantity for ${item.title}`}
                          className="w-8 h-8 flex items-center justify-center rounded-r-full hover:bg-[#E2E8F0] cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="text-right min-w-[100px]">
                        <p className="text-sm font-bold text-[#0F172A] tabular-nums">
                          {formatKES(item.priceKES * item.quantity)}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.id)}
                        aria-label={`Remove ${item.title}`}
                        className="p-2 text-[#64748B] hover:text-[#B91C1C] cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* December Order & Gift Note */}
              <div className="rounded-[16px] bg-[#F8FAFC] border border-[#E2E8F0] p-5 space-y-3">
                <label
                  htmlFor="cart-gift-note"
                  className="text-xs font-bold text-[#991B1B] inline-flex items-center gap-1.5"
                >
                  <Gift className="w-4 h-4" aria-hidden="true" />
                  <span>December Holiday Gift Note &amp; Delivery Instructions (Optional)</span>
                </label>
                <textarea
                  id="cart-gift-note"
                  rows={2}
                  value={giftNote}
                  onChange={(e) => onGiftNoteChange(e.target.value)}
                  placeholder="Write a personal holiday message or rider gate code..."
                  className="w-full p-3 rounded-[10px] border border-[#CBD5E1] bg-white text-sm text-[#0F172A] focus:outline-none focus:border-[#047857]"
                />
              </div>
            </div>

            {/* Right: Kenya Shipping Estimator + Promo Code + Checkout CTA */}
            <aside className="lg:col-span-4 space-y-5">
              <div className="rounded-[18px] bg-[#F8FAFC] border border-[#E2E8F0] p-6 space-y-5">
                <h2 className="text-lg font-bold text-[#0F172A]">Order Summary</h2>

                <div>
                  <label htmlFor="cart-zone-select" className="block text-xs font-semibold text-[#0F172A] mb-1.5">
                    <Truck className="w-3.5 h-3.5 inline mr-1 text-[#047857]" aria-hidden="true" />
                    Delivery County / Hub
                  </label>
                  <select
                    id="cart-zone-select"
                    value={selectedZoneId}
                    onChange={(e) => onSelectZone(e.target.value)}
                    className="w-full h-11 px-3 rounded-[10px] border border-[#CBD5E1] bg-white text-xs font-medium text-[#0F172A]"
                  >
                    {KENYA_SHIPPING_ZONES.map((z) => (
                      <option key={z.id} value={z.id}>
                        {z.name}
                      </option>
                    ))}
                  </select>
                  <p className="text-[11px] text-[#064E3B] mt-1 font-medium">{activeZone.eta}</p>
                </div>

                {/* Promo Code Input */}
                <form onSubmit={handleApplyPromo} className="space-y-1.5">
                  <label htmlFor="cart-promo-input" className="block text-xs font-semibold text-[#0F172A]">
                    <Tag className="w-3.5 h-3.5 inline mr-1 text-[#991B1B]" aria-hidden="true" />
                    Holiday Discount Code (Try <span className="font-bold text-[#991B1B]">SALIBAYDEC</span>)
                  </label>
                  <div className="flex gap-2">
                    <input
                      id="cart-promo-input"
                      type="text"
                      value={promoDraft}
                      onChange={(e) => setPromoDraft(e.target.value)}
                      placeholder="SALIBAYDEC"
                      className="flex-1 h-10 px-3 rounded-[10px] border border-[#CBD5E1] bg-white text-xs uppercase font-semibold"
                    />
                    <button
                      type="submit"
                      className="px-4 h-10 rounded-[10px] bg-[#047857] hover:bg-[#065F46] text-white text-xs font-semibold cursor-pointer"
                    >
                      Apply
                    </button>
                  </div>
                </form>

                <div className="space-y-2.5 pt-3 border-t border-[#E2E8F0] text-xs">
                  <div className="flex justify-between text-[#475569]">
                    <span>Items Subtotal</span>
                    <span className="font-semibold text-[#0F172A] tabular-nums">
                      {formatKES(summary.subtotalKES)}
                    </span>
                  </div>
                  {summary.promoApplied && (
                    <div className="flex justify-between text-[#991B1B] font-semibold">
                      <span>{summary.promoLabel}</span>
                      <span className="tabular-nums">-{formatKES(summary.discountKES)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-[#475569]">
                    <span>Local Kenya Rider / Courier</span>
                    <span className="font-semibold text-[#064E3B] tabular-nums">
                      {summary.shippingKES === 0 ? 'Free' : formatKES(summary.shippingKES)}
                    </span>
                  </div>
                  <div className="flex justify-between text-[#475569]">
                    <span>GoShipping Air &amp; KRA Customs</span>
                    <span className="font-semibold text-[#064E3B]">Included</span>
                  </div>
                  <div className="flex justify-between items-baseline pt-3 border-t border-[#E2E8F0]">
                    <span className="text-sm font-bold text-[#0F172A]">Estimated Total</span>
                    <span
                      className="text-xl font-bold text-[#047857] tabular-nums"
                      data-testid="cart-page-total"
                    >
                      {formatKES(summary.totalKES)}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate('checkout')}
                  className="w-full py-3.5 px-6 rounded-full bg-[#D1007C] hover:bg-[#B30068] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <p className="text-[11px] text-[#64748B] flex items-center justify-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#047857]" aria-hidden="true" />
                  <span>Protected by M-Pesa Buyer Guarantee</span>
                </p>
              </div>
            </aside>
          </div>
        )}
      </section>
    </div>
  );
}
