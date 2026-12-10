import { useState } from 'react';
import { ArrowRight, Compass, FileText, ShieldCheck, Smartphone, Truck } from 'lucide-react';
import type { PageRouteId } from '../../types/marketplace';

interface PoliciesPageProps {
  onNavigate: (page: PageRouteId, param?: string) => void;
}

export function PoliciesPage({ onNavigate }: PoliciesPageProps) {
  const [section, setSection] = useState<'customs' | 'returns' | 'mpesa' | 'privacy'>('customs');

  return (
    <div className="bg-white pb-16">
      <section className="max-w-[1280px] mx-auto px-4 sm:px-8 pt-6">
        <div className="rounded-[20px] bg-[#0F172A] text-white p-8 sm:p-10 space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#34D399]">
            Legal &amp; Buyer Protection
          </p>
          <h1 className="text-3xl font-bold">Salibay Kenya Store Policies</h1>
          <p className="text-sm text-slate-300 max-w-2xl">
            Clear, upfront standards for GoShipping KRA customs clearance, 14-day local returns, and
            M-Pesa buyer protection.
          </p>
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-4 sm:px-8 pt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <aside className="lg:col-span-4 space-y-2">
          {(
            [
              { id: 'customs', label: 'GoShipping Customs & KRA Policy', icon: ShieldCheck },
              { id: 'returns', label: 'Returns & Refunds (Kenya & Global)', icon: Truck },
              { id: 'mpesa', label: 'M-Pesa & Card Checkout Security', icon: Smartphone },
              { id: 'privacy', label: 'Privacy & Data Protection', icon: FileText },
            ] as const
          ).map((item) => {
            const Icon = item.icon;
            const active = section === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSection(item.id)}
                className={`w-full text-left p-4 rounded-[12px] border text-xs font-semibold flex items-center gap-2.5 cursor-pointer transition-colors ${
                  active
                    ? 'bg-[#047857] text-white border-[#047857]'
                    : 'bg-[#F8FAFC] text-[#0F172A] border-[#E2E8F0] hover:border-[#047857]'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </aside>

        <div className="lg:col-span-8 rounded-[18px] border border-[#E2E8F0] bg-[#F8FAFC] p-6 sm:p-8 space-y-4">
          {section === 'customs' && (
            <>
              <h2 className="text-xl font-bold text-[#0F172A]">
                GoShipping KRA Customs &amp; Landed KES Guarantee
              </h2>
              <p className="text-sm text-[#475569] leading-relaxed">
                Every cross-border product on Salibay.com displays an all-inclusive Landed KES price
                that accounts for product cost, international air freight from Delaware (US), London
                (UK), Guangzhou (China), or Al Quoz (Dubai), Kenya Revenue Authority (KRA) import duty,
                VAT, and Kilimani dispatch handling.
              </p>
              <p className="text-sm text-[#475569] leading-relaxed">
                Shoppers never receive surprise clearance bills at Jomo Kenyatta International Airport.
                If assessed port fees differ at inspection, GoShipping absorbs the variance.
              </p>
            </>
          )}

          {section === 'returns' && (
            <>
              <h2 className="text-xl font-bold text-[#0F172A]">
                14-Day Kenya Returns &amp; Instant M-Pesa Refunds
              </h2>
              <p className="text-sm text-[#475569] leading-relaxed">
                Unopened items stocked in Salibay Local (Kenya) qualify for complimentary rider
                pickup and instant M-Pesa reversal within 14 days of delivery.
              </p>
              <p className="text-sm text-[#475569] leading-relaxed">
                For cross-border US, UK, China, and Dubai electronics or apparel arriving damaged or
                not matching your order confirmation, Salibay covers return logistics and issues a
                full landed KES refund within 48 hours of inspection at our Westlands hub.
              </p>
            </>
          )}

          {section === 'mpesa' && (
            <>
              <h2 className="text-xl font-bold text-[#0F172A]">
                M-Pesa Paybill 522533 &amp; PCI-DSS Card Security
              </h2>
              <p className="text-sm text-[#475569] leading-relaxed">
                Checkout totals settle strictly in Kenyan Shillings (KES). Payments are processed via
                Safaricom M-Pesa STK Push or tokenized Visa/Mastercard gateways with 3D-Secure
                verification.
              </p>
            </>
          )}

          {section === 'privacy' && (
            <>
              <h2 className="text-xl font-bold text-[#0F172A]">
                Kenya Data Protection Act Compliance
              </h2>
              <p className="text-sm text-[#475569] leading-relaxed">
                Recipient ID and National Customs PIN numbers requested for high-value air manifests
                are transmitted solely to GoShipping customs brokers and encrypted at rest in line
                with Kenya Office of the Data Protection Commissioner guidelines.
              </p>
            </>
          )}

          <div className="pt-4 border-t border-[#E2E8F0]">
            <button
              type="button"
              onClick={() => onNavigate('collections')}
              className="px-6 py-3 rounded-full bg-[#D1007C] hover:bg-[#B30068] text-white text-xs font-semibold inline-flex items-center gap-2 cursor-pointer"
            >
              <span>Return to Storefront</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

interface NotFoundPageProps {
  requestedPath?: string;
  onNavigate: (page: PageRouteId, param?: string) => void;
}

export function NotFoundPage({ requestedPath, onNavigate }: NotFoundPageProps) {
  return (
    <div className="bg-white py-20 px-4 sm:px-8">
      <div className="max-w-xl mx-auto rounded-[22px] border border-[#E2E8F0] bg-[#F8FAFC] p-10 text-center space-y-5">
        <div className="w-16 h-16 rounded-full bg-[#064E3B] text-[#34D399] flex items-center justify-center mx-auto">
          <Compass className="w-8 h-8" aria-hidden="true" />
        </div>
        <p className="text-xs font-bold uppercase tracking-widest text-[#991B1B]">Error 404</p>
        <h1 className="text-3xl font-bold text-[#0F172A]">Storefront Page Not Found</h1>
        <p className="text-sm text-[#475569]">
          {requestedPath
            ? `We couldn't locate "${requestedPath}" in Salibay Kenya.`
            : 'That storefront page or collection link appears to have moved.'}
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="px-6 py-3 rounded-full bg-[#D1007C] hover:bg-[#B30068] text-white text-xs font-semibold cursor-pointer"
          >
            Back to Home
          </button>
          <button
            type="button"
            onClick={() => onNavigate('collections')}
            className="px-6 py-3 rounded-full bg-[#047857] hover:bg-[#065F46] text-white text-xs font-semibold cursor-pointer"
          >
            Browse All Collections
          </button>
          <button
            type="button"
            onClick={() => onNavigate('december-deals')}
            className="px-6 py-3 rounded-full bg-white border border-[#CBD5E1] text-[#0F172A] text-xs font-semibold cursor-pointer"
          >
            December Deals
          </button>
        </div>
      </div>
    </div>
  );
}
