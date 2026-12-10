import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  CreditCard,
  Lock,
  MapPin,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Tag,
  Truck,
} from 'lucide-react';
import { KENYA_SHIPPING_ZONES } from '../../data/marketplaceData';
import type { CartItem, CustomerOrderRecord, PageRouteId } from '../../types/marketplace';
import { calculateCartTotals, calculateCheckoutSummary, formatKES } from '../../utils/marketplace';
import { ProductVisual } from '../ProductVisual';

interface CheckoutPageProps {
  items: CartItem[];
  promoCode: string;
  giftNote: string;
  selectedZoneId: string;
  onPromoCodeChange: (code: string) => void;
  onSelectZone: (zoneId: string) => void;
  onCompleteOrder: (order: CustomerOrderRecord) => void;
  onNavigate: (page: PageRouteId, param?: string) => void;
}

export function CheckoutPage({
  items,
  promoCode,
  giftNote,
  selectedZoneId,
  onPromoCodeChange,
  onSelectZone,
  onCompleteOrder,
  onNavigate,
}: CheckoutPageProps) {
  const [email, setEmail] = useState('wanjiku.kamau@salibay.co.ke');
  const [fullName, setFullName] = useState('Wanjiku Kamau');
  const [phone, setPhone] = useState('0712 345 678');
  const [address, setAddress] = useState('Argwings Kodhek Rd, Apt 4B, Kilimani');
  const [city, setCity] = useState('Nairobi');
  const [paymentMethod, setPaymentMethod] = useState<'mpesa' | 'card' | 'cod'>('mpesa');
  const [promoDraft, setPromoDraft] = useState(promoCode);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<CustomerOrderRecord | null>(null);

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

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;

    if (!fullName.trim() || !phone.trim() || !address.trim()) {
      setErrorMsg('Please complete recipient name, Kenyan mobile number, and delivery street address.');
      return;
    }

    setErrorMsg(null);
    const refNumber = `SB-${Math.floor(10000 + Math.random() * 89999)}-KE`;
    const paymentLabel =
      paymentMethod === 'mpesa'
        ? `M-Pesa STK (${phone.trim()})`
        : paymentMethod === 'card'
        ? 'Visa / Mastercard Encrypted'
        : 'Pay on Delivery (Rider PDQ/M-Pesa)';

    const firstTitle = items[0]?.title ?? 'Salibay Marketplace Order';
    const orderRecord: CustomerOrderRecord = {
      orderId: refNumber,
      date: 'Dec 09, 2026',
      status: paymentMethod === 'mpesa' ? 'M-Pesa Confirmed · Fulfilling' : 'Order Placed · Fulfilling',
      paymentMethod: paymentLabel,
      city: `${city.trim() || 'Nairobi'} (${activeZone.id.toUpperCase()})`,
      totalKES: summary.totalKES,
      itemsCount: totals.totalCount,
      summary:
        items.length > 1
          ? `${firstTitle} + ${items.length - 1} more item${items.length > 2 ? 's' : ''}`
          : firstTitle,
      trackingId: 'SB-88412-US',
    };

    setConfirmedOrder(orderRecord);
    onCompleteOrder(orderRecord);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (confirmedOrder) {
    return (
      <div className="bg-[#F8FAFC] min-h-[75vh] py-12 px-4 sm:px-8">
        <div className="max-w-2xl mx-auto rounded-[20px] bg-white border border-[#E2E8F0] shadow-sm overflow-hidden">
          <div className="bg-[#064E3B] text-white p-8 text-center space-y-2">
            <CheckCircle2 className="w-12 h-12 text-[#34D399] mx-auto" aria-hidden="true" />
            <p className="text-xs font-semibold uppercase tracking-wider text-[#FDE68A]">
              Order Confirmation
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold" data-testid="checkout-confirmed-id">
              Asante {fullName.split(' ')[0]}! Order #{confirmedOrder.orderId}
            </h1>
            <p className="text-xs text-white/85">
              GoShipping KRA Customs &amp; rider dispatch alerts sent to {phone} and {email}.
            </p>
          </div>

          <div className="p-6 sm:p-8 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs bg-[#F8FAFC] rounded-[14px] p-4 border border-[#E2E8F0]">
              <div>
                <p className="text-[#64748B]">Deliver To</p>
                <p className="font-bold text-[#0F172A] mt-0.5">{fullName}</p>
                <p className="text-[#475569]">{address}</p>
                <p className="text-[#475569]">{confirmedOrder.city}</p>
              </div>
              <div>
                <p className="text-[#64748B]">Payment &amp; Total</p>
                <p className="font-bold text-[#0F172A] mt-0.5">{confirmedOrder.paymentMethod}</p>
                <p className="text-base font-bold text-[#047857] tabular-nums mt-1">
                  {formatKES(confirmedOrder.totalKES)}
                </p>
              </div>
            </div>

            {giftNote && (
              <div className="rounded-[12px] bg-[#FEF2F2] border border-[#991B1B]/20 px-4 py-3 text-xs text-[#991B1B]">
                <strong>Holiday Note Included:</strong> &ldquo;{giftNote}&rdquo;
              </div>
            )}

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('account')}
                className="flex-1 py-3.5 px-6 rounded-full bg-[#047857] hover:bg-[#065F46] text-white text-xs font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>View Order in Account</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('track')}
                className="flex-1 py-3.5 px-6 rounded-full bg-white border border-[#CBD5E1] hover:border-[#047857] text-[#0F172A] text-xs font-semibold cursor-pointer"
              >
                Live GoShipping Tracking
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="bg-white py-16 px-4 sm:px-8">
        <div className="max-w-xl mx-auto rounded-[18px] bg-[#F8FAFC] border border-[#E2E8F0] p-12 text-center space-y-4">
          <div className="w-14 h-14 rounded-full bg-[#ECFDF5] text-[#047857] flex items-center justify-center mx-auto">
            <ShoppingBag className="w-7 h-7" aria-hidden="true" />
          </div>
          <h1 className="text-2xl font-bold text-[#0F172A]">No items ready for checkout</h1>
          <p className="text-sm text-[#475569]">
            Add local Nairobi products or US, UK, China, and Dubai marketplace items first.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('collections')}
            className="px-7 py-3.5 rounded-full bg-[#D1007C] hover:bg-[#B30068] text-white text-xs font-semibold cursor-pointer"
          >
            Browse Collections
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F8FAFC] min-h-screen pb-16">
      {/* Shopify Distraction-Free Checkout Header Breadcrumb */}
      <div className="bg-white border-b border-[#E2E8F0]">
        <div className="max-w-[1180px] mx-auto px-4 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-[#64748B]">
            <button
              type="button"
              onClick={() => onNavigate('cart')}
              className="font-medium text-[#047857] hover:underline cursor-pointer"
            >
              Cart
            </button>
            <span>&gt;</span>
            <span className="font-semibold text-[#0F172A]">Information</span>
            <span>&gt;</span>
            <span className="font-semibold text-[#0F172A]">Kenya Shipping</span>
            <span>&gt;</span>
            <span className="font-semibold text-[#C40074]">M-Pesa / Card</span>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#064E3B]">
            <Lock className="w-3.5 h-3.5 text-[#047857]" aria-hidden="true" />
            <span>256-Bit Kenyan Encrypted Checkout</span>
          </span>
        </div>
      </div>

      <div className="max-w-[1180px] mx-auto px-4 sm:px-8 pt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Shopify Multi-Section Form */}
        <form onSubmit={handlePlaceOrder} className="lg:col-span-7 space-y-6">
          {errorMsg && (
            <div className="p-4 rounded-[12px] bg-[#FEF2F2] border border-[#B91C1C]/30 text-xs font-medium text-[#B91C1C]">
              {errorMsg}
            </div>
          )}

          {/* Contact & Delivery */}
          <div className="rounded-[18px] bg-white border border-[#E2E8F0] p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h1 className="text-lg font-bold text-[#0F172A] flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#047857]" aria-hidden="true" />
                <span>1. Contact &amp; Kenyan Delivery Address</span>
              </h1>
              <button
                type="button"
                onClick={() => onNavigate('account')}
                className="text-xs font-semibold text-[#047857] hover:underline cursor-pointer"
              >
                Locker SB-KE-4092
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label htmlFor="chk-email" className="block text-xs font-semibold text-[#0F172A] mb-1">
                  Email for Receipt &amp; KRA Manifest
                </label>
                <input
                  id="chk-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-[10px] border border-[#CBD5E1] text-sm focus:outline-none focus:border-[#047857]"
                />
              </div>

              <div>
                <label htmlFor="chk-name" className="block text-xs font-semibold text-[#0F172A] mb-1">
                  Recipient Full Name
                </label>
                <input
                  id="chk-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-[10px] border border-[#CBD5E1] text-sm focus:outline-none focus:border-[#047857]"
                />
              </div>

              <div>
                <label htmlFor="chk-phone" className="block text-xs font-semibold text-[#0F172A] mb-1">
                  M-Pesa / Kenyan Phone
                </label>
                <input
                  id="chk-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-[10px] border border-[#CBD5E1] text-sm tabular-nums focus:outline-none focus:border-[#047857]"
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="chk-address" className="block text-xs font-semibold text-[#0F172A] mb-1">
                  Street / Estate / Apartment
                </label>
                <input
                  id="chk-address"
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-[10px] border border-[#CBD5E1] text-sm focus:outline-none focus:border-[#047857]"
                />
              </div>

              <div>
                <label htmlFor="chk-city" className="block text-xs font-semibold text-[#0F172A] mb-1">
                  Town / City
                </label>
                <input
                  id="chk-city"
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-[10px] border border-[#CBD5E1] text-sm focus:outline-none focus:border-[#047857]"
                />
              </div>
            </div>
          </div>

          {/* Kenya County Shipping Method */}
          <div className="rounded-[18px] bg-white border border-[#E2E8F0] p-6 space-y-3">
            <h2 className="text-lg font-bold text-[#0F172A] flex items-center gap-2">
              <Truck className="w-4 h-4 text-[#047857]" aria-hidden="true" />
              <span>2. County Dispatch Method</span>
            </h2>

            <div className="space-y-2.5">
              {KENYA_SHIPPING_ZONES.map((zone) => {
                const selected = zone.id === selectedZoneId;
                const zoneSummary = calculateCheckoutSummary({
                  subtotalKES: totals.subtotalKES,
                  promoCode,
                  baseShippingKES: zone.baseFeeKES,
                  freeThresholdKES: zone.freeThresholdKES,
                });
                return (
                  <label
                    key={zone.id}
                    className={`flex items-center justify-between gap-3 p-3.5 rounded-[12px] border cursor-pointer transition-colors ${
                      selected
                        ? 'border-[#047857] bg-[#ECFDF5]'
                        : 'border-[#E2E8F0] hover:border-[#94A3B8]'
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      <input
                        type="radio"
                        name="shipping-zone"
                        checked={selected}
                        onChange={() => onSelectZone(zone.id)}
                        className="mt-1 accent-[#047857]"
                      />
                      <div>
                        <p className="text-xs font-bold text-[#0F172A]">{zone.name}</p>
                        <p className="text-[11px] text-[#475569]">{zone.eta}</p>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-[#064E3B] tabular-nums shrink-0">
                      {zoneSummary.shippingKES === 0 ? 'Free' : formatKES(zoneSummary.shippingKES)}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>

          {/* Payment Method */}
          <div className="rounded-[18px] bg-white border border-[#E2E8F0] p-6 space-y-4">
            <h2 className="text-lg font-bold text-[#0F172A] flex items-center gap-2">
              <Smartphone className="w-4 h-4 text-[#047857]" aria-hidden="true" />
              <span>3. Payment Method</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {(
                [
                  { id: 'mpesa', label: 'M-Pesa STK Push', icon: Smartphone },
                  { id: 'card', label: 'Visa / Mastercard', icon: CreditCard },
                  { id: 'cod', label: 'Pay on Delivery (NBO)', icon: Truck },
                ] as const
              ).map((pm) => {
                const Icon = pm.icon;
                const active = paymentMethod === pm.id;
                return (
                  <button
                    key={pm.id}
                    type="button"
                    onClick={() => setPaymentMethod(pm.id)}
                    className={`p-3 rounded-[12px] border text-left text-xs font-semibold flex items-center gap-2 cursor-pointer transition-colors ${
                      active
                        ? 'border-[#047857] bg-[#047857] text-white'
                        : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A] hover:border-[#047857]'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{pm.label}</span>
                  </button>
                );
              })}
            </div>

            {paymentMethod === 'mpesa' && (
              <div className="p-4 rounded-[12px] bg-[#ECFDF5] border border-[#064E3B]/20 text-xs text-[#064E3B]">
                An instant Safaricom M-Pesa STK prompt for{' '}
                <strong className="tabular-nums">{formatKES(summary.totalKES)}</strong> will pop up
                on <strong>{phone}</strong> (Paybill 522533 · Account Salibay).
              </div>
            )}

            <button
              type="submit"
              data-testid="place-order-btn"
              className="w-full py-4 px-6 rounded-full bg-[#D1007C] hover:bg-[#B30068] text-white text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <span>Complete Order · {formatKES(summary.totalKES)}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </form>

        {/* Right: Sticky Summary */}
        <aside className="lg:col-span-5">
          <div className="lg:sticky lg:top-28 rounded-[18px] bg-white border border-[#E2E8F0] p-6 space-y-5">
            <h2 className="text-base font-bold text-[#0F172A]">
              Order Summary ({totals.totalCount} items)
            </h2>

            <div className="divide-y divide-[#E2E8F0] max-h-72 overflow-y-auto pr-1">
              {items.map((item) => (
                <div key={item.id} className="py-3 flex items-center gap-3">
                  <div className="w-14 h-14 rounded-[10px] bg-[#F8FAFC] overflow-hidden shrink-0 border border-[#E2E8F0]">
                    <ProductVisual
                      imageUrl={item.imageUrl}
                      visualKind={item.visualKind ?? 'headphones'}
                      title={item.title}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-[#0F172A] line-clamp-1">{item.title}</p>
                    <p className="text-[11px] text-[#64748B]">
                      Qty {item.quantity} {item.variantLabel ? `· ${item.variantLabel}` : ''}
                    </p>
                  </div>
                  <span className="text-xs font-bold text-[#0F172A] tabular-nums shrink-0">
                    {formatKES(item.priceKES * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <form onSubmit={handleApplyPromo} className="flex gap-2">
              <label htmlFor="chk-promo" className="sr-only">
                Promo Code
              </label>
              <div className="relative flex-1">
                <Tag className="w-3.5 h-3.5 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  id="chk-promo"
                  type="text"
                  value={promoDraft}
                  onChange={(e) => setPromoDraft(e.target.value)}
                  placeholder="Promo code (e.g. SALIBAYDEC)"
                  className="w-full h-10 pl-8 pr-3 rounded-[10px] border border-[#CBD5E1] text-xs uppercase font-semibold"
                />
              </div>
              <button
                type="submit"
                className="px-4 h-10 rounded-[10px] bg-[#047857] hover:bg-[#065F46] text-white text-xs font-semibold cursor-pointer"
              >
                Apply
              </button>
            </form>

            <div className="space-y-2 pt-3 border-t border-[#E2E8F0] text-xs">
              <div className="flex justify-between text-[#475569]">
                <span>Subtotal</span>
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
                <span>Kenya Rider Shipping</span>
                <span className="font-semibold text-[#064E3B] tabular-nums">
                  {summary.shippingKES === 0 ? 'Free' : formatKES(summary.shippingKES)}
                </span>
              </div>
              <div className="flex justify-between text-[#475569]">
                <span>KRA Customs &amp; VAT</span>
                <span className="font-semibold text-[#064E3B]">Included</span>
              </div>
              <div className="flex justify-between items-baseline pt-3 border-t border-[#E2E8F0]">
                <span className="text-sm font-bold text-[#0F172A]">Total Due</span>
                <span className="text-2xl font-bold text-[#047857] tabular-nums">
                  {formatKES(summary.totalKES)}
                </span>
              </div>
            </div>

            <div className="rounded-[12px] bg-[#F8FAFC] p-3 text-[11px] text-[#475569] flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#047857] shrink-0" aria-hidden="true" />
              <span>Protected by GoShipping Nairobi Customs Guarantee.</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
