import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  CreditCard,
  Gift,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Trash2,
  X,
} from 'lucide-react';
import type { CartItem, PageRouteId } from '../types/marketplace';
import { calculateCartTotals, formatKES } from '../utils/marketplace';
import { ProductVisual } from './ProductVisual';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQty: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
  onNavigate?: (page: PageRouteId, param?: string) => void;
}

export function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onNavigate,
}: CartDrawerProps) {
  const [paymentMethod, setPaymentMethod] = useState<'mpesa' | 'card'>('mpesa');
  const [mpesaPhone, setMpesaPhone] = useState('0712 345 678');
  const [giftWrap, setGiftWrap] = useState(true);
  const [orderConfirmedRef, setOrderConfirmedRef] = useState<string | null>(null);

  if (!isOpen) return null;

  const totals = calculateCartTotals(items);

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;
    const ref = `SB-${Math.floor(10000 + Math.random() * 89999)}-KE`;
    setOrderConfirmedRef(ref);
    onClearCart();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Salibay Shopping Cart"
    >
      <div
        className="fixed inset-0 bg-[#0F172A]/50 backdrop-blur-xs"
        onClick={() => {
          setOrderConfirmedRef(null);
          onClose();
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-[440px] bg-white h-full border-l border-[#E2E8F0] shadow-xl flex flex-col">
        <div className="px-5 py-4 bg-[#064E3B] text-white border-b-2 border-[#EC008C] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#34D399]" aria-hidden="true" />
            <h2 className="text-base font-bold">
              Your Salibay Bag ({totals.totalCount})
            </h2>
          </div>
          <button
            type="button"
            onClick={() => {
              setOrderConfirmedRef(null);
              onClose();
            }}
            aria-label="Close cart drawer"
            className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {orderConfirmedRef ? (
            <div className="rounded-[14px] border border-[#047857]/30 bg-[#ECFDF5] p-6 text-center space-y-3">
              <CheckCircle2 className="w-10 h-10 text-[#047857] mx-auto" aria-hidden="true" />
              <h3 className="text-lg font-bold text-[#0F172A]">
                Order Confirmed — {orderConfirmedRef}
              </h3>
              <p className="text-sm text-[#475569]">
                {paymentMethod === 'mpesa'
                  ? `M-Pesa STK prompt sent to ${mpesaPhone}.`
                  : 'Card authorization verified.'}{' '}
                GoShipping customs clearance &amp; Nairobi dispatch updates will arrive via SMS and
                WhatsApp.
              </p>
              <button
                type="button"
                onClick={() => {
                  setOrderConfirmedRef(null);
                  onClose();
                }}
                className="w-full py-3.5 px-7 rounded-full bg-[#D1007C] hover:bg-[#B30068] text-white text-xs font-medium cursor-pointer"
              >
                Continue Shopping
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="py-16 px-6 rounded-[14px] bg-[#F8FAFC] border border-[#E2E8F0] text-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-[#ECFDF5] flex items-center justify-center mx-auto text-[#047857]">
                <ShoppingBag className="w-6 h-6" aria-hidden="true" />
              </div>
              <p className="text-base font-bold text-[#0F172A]">
                Your Salibay bag is empty
              </p>
              <p className="text-sm text-[#475569] max-w-xs mx-auto">
                Add local next-day essentials or cross-border gifts from US, UK, China, or Dubai
                with guaranteed landed KES pricing.
              </p>
              {onNavigate && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onNavigate('collections');
                  }}
                  className="px-6 py-2.5 rounded-full bg-[#D1007C] hover:bg-[#B30068] text-white text-xs font-semibold cursor-pointer"
                >
                  Browse Collections
                </button>
              )}
            </div>
          ) : (
            <>
              <div className="rounded-[12px] bg-[#ECFDF5] border border-[#047857]/20 px-3.5 py-2.5 flex items-center gap-2.5 text-xs text-[#0F172A]">
                <ShieldCheck className="w-4 h-4 text-[#047857] shrink-0" aria-hidden="true" />
                <span>
                  Landed KES prices include air freight &amp; GoShipping customs clearance.
                </span>
              </div>

              <label className="rounded-[12px] bg-[#FEF2F2] border border-[#991B1B]/20 px-3.5 py-2.5 flex items-center justify-between gap-2.5 text-xs text-[#0F172A] cursor-pointer">
                <span className="inline-flex items-center gap-2 font-medium text-[#991B1B]">
                  <Gift className="w-4 h-4 shrink-0" aria-hidden="true" />
                  Free December Ribbon &amp; Gift Note
                </span>
                <input
                  type="checkbox"
                  checked={giftWrap}
                  onChange={(e) => setGiftWrap(e.target.checked)}
                  className="accent-[#047857] w-4 h-4 cursor-pointer"
                />
              </label>

              <div className="divide-y divide-[#E2E8F0]">
                {items.map((item) => (
                  <div key={item.id} className="py-4 flex gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        if (item.productId && onNavigate) {
                          onClose();
                          onNavigate('product', item.productId);
                        }
                      }}
                      className="w-20 h-20 rounded-[10px] bg-[#F8FAFC] overflow-hidden shrink-0 cursor-pointer"
                    >
                      <ProductVisual
                        imageUrl={item.imageUrl}
                        visualKind={item.visualKind ?? 'headphones'}
                        title={item.title}
                      />
                    </button>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-xs font-medium text-[#047857]">
                          {item.flag} {item.storeLabel}
                        </span>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.id)}
                          aria-label={`Remove ${item.title} from cart`}
                          className="text-[#64748B] hover:text-[#B91C1C] p-1 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <p className="text-sm font-bold text-[#0F172A] line-clamp-2 leading-snug mt-0.5">
                        {item.title}
                      </p>
                      {item.variantLabel && (
                        <p className="text-[11px] font-medium text-[#047857] mt-0.5">
                          {item.variantLabel}
                        </p>
                      )}
                      <p className="text-xs text-[#475569] mt-1">{item.deliverySla}</p>

                      <div className="mt-2.5 flex items-center justify-between gap-2">
                        <span className="text-sm font-bold text-[#0F172A] tabular-nums">
                          {formatKES(item.priceKES * item.quantity)}
                        </span>

                        <div className="inline-flex items-center border border-[#E2E8F0] rounded-full bg-[#F8FAFC]">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, -1)}
                            aria-label={`Decrease quantity of ${item.title}`}
                            className="w-7 h-7 flex items-center justify-center text-[#0F172A] hover:bg-[#E2E8F0] rounded-l-full cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-2.5 text-xs font-semibold tabular-nums text-[#0F172A]">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, 1)}
                            aria-label={`Increase quantity of ${item.title}`}
                            className="w-7 h-7 flex items-center justify-center text-[#0F172A] hover:bg-[#E2E8F0] rounded-r-full cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        {items.length > 0 && !orderConfirmedRef && (
          <form onSubmit={handleCheckout} className="p-5 border-t border-[#E2E8F0] bg-[#F8FAFC] space-y-3">
            <div className="space-y-1.5 text-sm">
              {totals.totalSavingsKES > 0 && (
                <div className="flex items-center justify-between text-xs text-[#064E3B] font-semibold">
                  <span>December Savings</span>
                  <span className="tabular-nums">-{formatKES(totals.totalSavingsKES)}</span>
                </div>
              )}
              <div className="flex items-center justify-between pt-1 border-t border-[#E2E8F0]">
                <span className="font-bold text-[#0F172A]">Landed Subtotal</span>
                <span
                  className="text-lg font-bold text-[#047857] tabular-nums"
                  data-testid="cart-drawer-subtotal"
                >
                  {formatKES(totals.subtotalKES)}
                </span>
              </div>
            </div>

            {onNavigate && (
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onNavigate('cart');
                  }}
                  className="py-2.5 px-3 rounded-full bg-white border border-[#CBD5E1] hover:border-[#047857] text-[#0F172A] text-xs font-semibold cursor-pointer"
                >
                  View Full Cart
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onNavigate('checkout');
                  }}
                  className="py-2.5 px-3 rounded-full bg-[#064E3B] hover:bg-[#047857] text-white text-xs font-semibold inline-flex items-center justify-center gap-1 cursor-pointer"
                >
                  <span>Full Checkout</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            )}

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setPaymentMethod('mpesa')}
                className={`h-8 rounded-full text-xs font-medium inline-flex items-center justify-center gap-1.5 cursor-pointer ${
                  paymentMethod === 'mpesa'
                    ? 'bg-[#047857] text-white'
                    : 'bg-white text-[#0F172A] border border-[#E2E8F0]'
                }`}
              >
                <Smartphone className="w-3.5 h-3.5" aria-hidden="true" />
                <span>M-Pesa STK</span>
              </button>
              <button
                type="button"
                onClick={() => setPaymentMethod('card')}
                className={`h-8 rounded-full text-xs font-medium inline-flex items-center justify-center gap-1.5 cursor-pointer ${
                  paymentMethod === 'card'
                    ? 'bg-[#047857] text-white'
                    : 'bg-white text-[#0F172A] border border-[#E2E8F0]'
                }`}
              >
                <CreditCard className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Visa / Mastercard</span>
              </button>
            </div>

            {paymentMethod === 'mpesa' && (
              <div>
                <label htmlFor="mpesa-phone-input" className="sr-only">
                  M-Pesa Phone Number
                </label>
                <input
                  id="mpesa-phone-input"
                  type="tel"
                  required
                  value={mpesaPhone}
                  onChange={(e) => setMpesaPhone(e.target.value)}
                  placeholder="07XX XXX XXX"
                  className="w-full h-9 px-3 rounded-[10px] border border-[#CBD5E1] bg-white text-sm text-[#0F172A] tabular-nums focus:outline-none focus:border-[#047857]"
                />
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3 px-6 rounded-full bg-[#D1007C] hover:bg-[#B30068] text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              {paymentMethod === 'mpesa'
                ? `Express Pay ${formatKES(totals.subtotalKES)} via M-Pesa`
                : `Express Pay ${formatKES(totals.subtotalKES)} by Card`}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
