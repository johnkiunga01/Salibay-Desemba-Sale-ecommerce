import { CheckCircle2, Link2, ShieldCheck, Smartphone, Truck } from 'lucide-react';
import type { CartItem } from '../../types/marketplace';
import { AssistedPurchaseConsole } from '../AssistedPurchaseConsole';
import { DecemberSnowfall } from '../DecemberDecor';

interface AssistedPurchasePageProps {
  initialUrl?: string;
  onAddQuotedItem: (item: CartItem) => void;
}

const SUPPORTED_STORES = [
  { flag: '🇺🇸', name: 'Amazon US, Walmart, eBay & Target', currency: 'USD -> KES' },
  { flag: '🇬🇧', name: 'Amazon UK, Boots & Argos', currency: 'GBP -> KES' },
  { flag: '🇨🇳', name: '1688 Wholesale & Taobao', currency: 'CNY -> KES' },
  { flag: '🇦🇪', name: 'Amazon UAE & Noon Dubai', currency: 'AED -> KES' },
];

export function AssistedPurchasePage({
  initialUrl,
  onAddQuotedItem,
}: AssistedPurchasePageProps) {
  return (
    <div className="bg-white pb-16">
      {/* Editorial Pine & Emerald Header Color Block */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-8 pt-6">
        <div className="relative rounded-[20px] overflow-hidden bg-gradient-to-r from-[#064E3B] via-[#047857] to-[#065F46] text-white p-8 sm:p-12">
          <div className="salibay-pattern-bg absolute inset-0 pointer-events-none" aria-hidden="true" />
          <DecemberSnowfall density="subtle" />
          <div className="relative z-10 max-w-3xl space-y-3">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#FDE68A]">
              <Link2 className="w-4 h-4" aria-hidden="true" />
              Assisted Purchase Concierge
            </span>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-tight">
              Paste Any Global Link. See Your Exact Landed KES Price.
            </h1>
            <p className="text-sm sm:text-base text-white/90">
              No international dollar card required. Paste any URL from Amazon, Walmart, SHEIN,
              UK retailers, or China 1688 — we buy it, fly it, clear KRA customs, and deliver to
              your door.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Calculator */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-8 pt-8">
        <div className="rounded-[18px] bg-white border border-[#E2E8F0] shadow-xs p-6 sm:p-8">
          <AssistedPurchaseConsole initialUrl={initialUrl} onAddQuotedItem={onAddQuotedItem} />
        </div>
      </section>

      {/* 3-Step Process Color Blocks */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-8 pt-10 reveal-on-scroll">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="rounded-[16px] bg-[#047857] text-white p-6 space-y-2.5">
            <Smartphone className="w-6 h-6 text-[#A7F3D0]" aria-hidden="true" />
            <h2 className="text-lg font-bold">1. Quote &amp; Pay in M-Pesa</h2>
            <p className="text-xs text-white/85 leading-relaxed">
              Enter source price &amp; estimated weight to lock in exchange rate, air freight, and
              KRA duty in Kenyan Shillings.
            </p>
          </div>
          <div className="rounded-[16px] bg-[#064E3B] text-white p-6 space-y-2.5">
            <ShieldCheck className="w-6 h-6 text-[#FDE68A]" aria-hidden="true" />
            <h2 className="text-lg font-bold">2. GoShipping Procurement &amp; Customs</h2>
            <p className="text-xs text-white/85 leading-relaxed">
              Our buyers purchase directly from the merchant, verify the parcel at our hub, and
              clear customs before arrival.
            </p>
          </div>
          <div className="rounded-[16px] bg-[#B30068] text-white p-6 space-y-2.5">
            <Truck className="w-6 h-6 text-[#FDE68A]" aria-hidden="true" />
            <h2 className="text-lg font-bold">3. Nairobi &amp; Nationwide Delivery</h2>
            <p className="text-xs text-white/85 leading-relaxed">
              Track milestones end-to-end and receive doorstep rider delivery across Nairobi,
              Mombasa, Kisumu, and Nakuru.
            </p>
          </div>
        </div>
      </section>

      {/* Supported Global Stores */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-8 pt-10 reveal-on-scroll">
        <div className="rounded-[16px] bg-[#F8FAFC] border border-[#E2E8F0] p-6">
          <h2 className="text-base font-bold text-[#0F172A] mb-4">
            Verified Retailers Supported Automatically
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {SUPPORTED_STORES.map((s) => (
              <div
                key={s.name}
                className="bg-white rounded-[12px] border border-[#E2E8F0] p-4 space-y-1"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xl">{s.flag}</span>
                  <CheckCircle2 className="w-4 h-4 text-[#047857]" aria-hidden="true" />
                </div>
                <p className="text-xs font-bold text-[#0F172A] pt-1">{s.name}</p>
                <p className="text-[11px] font-medium text-[#047857]">{s.currency}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
