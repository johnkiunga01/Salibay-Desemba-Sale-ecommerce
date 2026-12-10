import { useState } from 'react';
import {
  Bike,
  Calculator,
  MapPin,
  MessageCircle,
  PackageCheck,
  Store,
} from 'lucide-react';
import { SAMPLE_TRACKING_ORDERS } from '../../data/marketplaceData';
import { calculateLandedQuoteKES, formatKES } from '../../utils/marketplace';
import { DecemberSnowfall } from '../DecemberDecor';

type TrackTabId = 'track' | 'quote' | 'vendor' | 'rider';

export function TrackAndPartnersPage() {
  const [activeTab, setActiveTab] = useState<TrackTabId>('track');
  const [trackingInput, setTrackingInput] = useState('SB-88412-US');

  const [quoteOrigin, setQuoteOrigin] = useState<'US' | 'UK' | 'CN' | 'AE'>('US');
  const [quoteWeight, setQuoteWeight] = useState('1.5');
  const [quoteValue, setQuoteValue] = useState('120');

  const [partnerName, setPartnerName] = useState('');
  const [partnerPhone, setPartnerPhone] = useState('');
  const [submittedType, setSubmittedType] = useState<'vendor' | 'rider' | null>(null);

  const trackedOrder =
    SAMPLE_TRACKING_ORDERS[trackingInput.trim().toUpperCase()] ??
    SAMPLE_TRACKING_ORDERS['SB-88412-US'];

  const sampleDomainByOrigin: Record<'US' | 'UK' | 'CN' | 'AE', string> = {
    US: 'https://www.amazon.com/dp/sample',
    UK: 'https://www.amazon.co.uk/dp/sample',
    CN: 'https://detail.1688.com/offer/sample.html',
    AE: 'https://www.amazon.ae/dp/sample',
  };

  const shippingQuote = calculateLandedQuoteKES({
    url: sampleDomainByOrigin[quoteOrigin],
    sourcePrice: parseFloat(quoteValue) || 100,
    weightKg: parseFloat(quoteWeight) || 1,
    category: 'electronics',
  });

  return (
    <div className="bg-white pb-16">
      {/* Slate & Emerald Color-Block Header */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-8 pt-6">
        <div className="relative rounded-[20px] overflow-hidden bg-[#0F172A] text-white p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <DecemberSnowfall density="subtle" />
          <div className="relative z-10 space-y-2 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#34D399]">
              <MapPin className="w-4 h-4" aria-hidden="true" />
              GoShipping Logistics &amp; Kenyan Partner Network
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold">
              Track Parcels, Estimate Air Freight &amp; Partner with Salibay
            </h1>
          </div>

          <div className="relative z-10 flex flex-wrap gap-2">
            {(
              [
                { id: 'track', label: 'Track Order', icon: MapPin },
                { id: 'quote', label: 'Shipping Quote', icon: Calculator },
                { id: 'vendor', label: 'Become a Vendor', icon: Store },
                { id: 'rider', label: 'Become a Rider', icon: Bike },
              ] as const
            ).map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(tab.id);
                    setSubmittedType(null);
                  }}
                  className={`px-4 py-2.5 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#D1007C] text-white'
                      : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-4 sm:px-8 pt-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 bg-[#F8FAFC] border border-[#E2E8F0] rounded-[18px] p-6 sm:p-8">
          {activeTab === 'track' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-xl font-bold text-[#0F172A]">Live Order Milestones</h2>
                <div className="flex gap-2">
                  {Object.keys(SAMPLE_TRACKING_ORDERS).map((id) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setTrackingInput(id)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-medium cursor-pointer ${
                        trackingInput.trim().toUpperCase() === id
                          ? 'bg-[#047857] text-white'
                          : 'bg-white border border-[#E2E8F0] text-[#0F172A]'
                      }`}
                    >
                      {id}
                    </button>
                  ))}
                </div>
              </div>

              <input
                type="text"
                aria-label="Enter Salibay tracking number"
                value={trackingInput}
                onChange={(e) => setTrackingInput(e.target.value)}
                placeholder="Enter tracking ID e.g. SB-88412-US"
                className="w-full h-11 px-3.5 rounded-[10px] border border-[#CBD5E1] bg-white text-sm text-[#0F172A]"
              />

              <div className="rounded-[14px] bg-white border border-[#E2E8F0] p-5 space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-[#E2E8F0]">
                  <div>
                    <p className="text-xs font-medium text-[#475569]">
                      {trackedOrder.originFlag} {trackedOrder.orderId} · {trackedOrder.customsRef}
                    </p>
                    <h3 className="text-base font-bold text-[#0F172A] mt-0.5">
                      {trackedOrder.itemSummary}
                    </h3>
                    <p className="text-xs text-[#475569]">{trackedOrder.originLabel}</p>
                  </div>
                  <div className="text-right">
                    <span className="inline-block px-3 py-1 rounded-full bg-[#064E3B] text-white text-xs font-semibold">
                      {trackedOrder.status}
                    </span>
                    <p className="text-xs text-[#475569] mt-1">{trackedOrder.eta}</p>
                  </div>
                </div>

                <ol className="space-y-3.5">
                  {trackedOrder.milestones.map((step) => (
                    <li key={step.label} className="flex items-start gap-3">
                      <span
                        className={`mt-0.5 w-5 h-5 rounded-full flex items-center justify-center shrink-0 border ${
                          step.completed
                            ? 'bg-[#047857] border-[#047857] text-white'
                            : 'bg-white border-[#CBD5E1] text-[#64748B]'
                        }`}
                      >
                        <PackageCheck className="w-3 h-3" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-sm font-bold text-[#0F172A]">{step.label}</p>
                        <p className="text-xs text-[#475569]">
                          {step.location} · {step.timestamp}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          )}

          {activeTab === 'quote' && (
            <div className="space-y-5">
              <h2 className="text-xl font-bold text-[#0F172A]">
                Cross-Border Air Freight &amp; Duty Estimator
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label htmlFor="page-quote-origin" className="block text-xs font-medium text-[#0F172A] mb-1">
                    Origin Hub
                  </label>
                  <select
                    id="page-quote-origin"
                    value={quoteOrigin}
                    onChange={(e) => setQuoteOrigin(e.target.value as 'US' | 'UK' | 'CN' | 'AE')}
                    className="w-full h-11 px-3 rounded-[10px] border border-[#CBD5E1] bg-white text-sm"
                  >
                    <option value="US">🇺🇸 Delaware, USA</option>
                    <option value="UK">🇬🇧 London, UK</option>
                    <option value="CN">🇨🇳 Guangzhou, China</option>
                    <option value="AE">🇦🇪 Dubai, UAE</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="page-quote-weight" className="block text-xs font-medium text-[#0F172A] mb-1">
                    Weight (kg)
                  </label>
                  <input
                    id="page-quote-weight"
                    type="number"
                    min="0.5"
                    step="0.5"
                    value={quoteWeight}
                    onChange={(e) => setQuoteWeight(e.target.value)}
                    className="w-full h-11 px-3 rounded-[10px] border border-[#CBD5E1] bg-white text-sm tabular-nums"
                  />
                </div>
                <div>
                  <label htmlFor="page-quote-val" className="block text-xs font-medium text-[#0F172A] mb-1">
                    Value ({shippingQuote.currency})
                  </label>
                  <input
                    id="page-quote-val"
                    type="number"
                    min="1"
                    value={quoteValue}
                    onChange={(e) => setQuoteValue(e.target.value)}
                    className="w-full h-11 px-3 rounded-[10px] border border-[#CBD5E1] bg-white text-sm tabular-nums"
                  />
                </div>
              </div>

              <div className="rounded-[14px] bg-white border border-[#E2E8F0] p-5 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
                <div>
                  <span className="text-[#475569] block">Item Value</span>
                  <span className="text-sm font-bold text-[#0F172A] tabular-nums">
                    {formatKES(shippingQuote.itemKES)}
                  </span>
                </div>
                <div>
                  <span className="text-[#475569] block">Air Freight</span>
                  <span className="text-sm font-bold text-[#0F172A] tabular-nums">
                    {formatKES(shippingQuote.freightKES)}
                  </span>
                </div>
                <div>
                  <span className="text-[#475569] block">Customs Clearance</span>
                  <span className="text-sm font-bold text-[#0F172A] tabular-nums">
                    {formatKES(shippingQuote.customsVatKES)}
                  </span>
                </div>
                <div>
                  <span className="text-[#475569] block">Estimated Total</span>
                  <span className="text-base font-bold text-[#047857] tabular-nums">
                    {formatKES(shippingQuote.totalLandedKES)}
                  </span>
                </div>
              </div>
            </div>
          )}

          {(activeTab === 'vendor' || activeTab === 'rider') && (
            <div className="space-y-5">
              <h2 className="text-xl font-bold text-[#0F172A]">
                {activeTab === 'vendor'
                  ? 'Become a Verified Salibay Local Vendor'
                  : 'Deliver with Salibay Express Fleet'}
              </h2>
              <p className="text-sm text-[#475569]">
                {activeTab === 'vendor'
                  ? 'Receive instant M-Pesa payouts and next-day Nairobi, Mombasa, and Kisumu rider pickup.'
                  : 'Earn competitive per-drop rates delivering cleared global and local packages in Kenya.'}
              </p>

              {submittedType === activeTab ? (
                <div className="p-4 rounded-[12px] bg-[#064E3B] text-white text-sm font-medium">
                  Application received for {partnerName}. Our Nairobi onboarding team will reach out
                  to {partnerPhone} within 24 hours.
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (partnerName.trim() && partnerPhone.trim()) setSubmittedType(activeTab);
                  }}
                  className="space-y-3.5 max-w-md"
                >
                  <div>
                    <label htmlFor="page-partner-name" className="block text-xs font-medium text-[#0F172A] mb-1">
                      {activeTab === 'vendor' ? 'Business Name' : 'Full Name'}
                    </label>
                    <input
                      id="page-partner-name"
                      type="text"
                      required
                      value={partnerName}
                      onChange={(e) => setPartnerName(e.target.value)}
                      placeholder={activeTab === 'vendor' ? 'Kilimani Electronics Ltd' : 'David Mwangi'}
                      className="w-full h-11 px-3.5 rounded-[10px] border border-[#CBD5E1] bg-white text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="page-partner-phone" className="block text-xs font-medium text-[#0F172A] mb-1">
                      Kenyan Phone / WhatsApp
                    </label>
                    <input
                      id="page-partner-phone"
                      type="tel"
                      required
                      value={partnerPhone}
                      onChange={(e) => setPartnerPhone(e.target.value)}
                      placeholder="07XX XXX XXX"
                      className="w-full h-11 px-3.5 rounded-[10px] border border-[#CBD5E1] bg-white text-sm"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-7 py-3.5 rounded-full bg-[#D1007C] hover:bg-[#B30068] text-white text-xs font-semibold cursor-pointer"
                  >
                    Submit Onboarding Request
                  </button>
                </form>
              )}
            </div>
          )}
        </div>

        {/* Right Color Block: Nairobi Care Desk */}
        <aside className="lg:col-span-4 rounded-[18px] bg-[#064E3B] text-white p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-3">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6EE7B7]">
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              Nairobi Customer Care
            </span>
            <h2 className="text-2xl font-bold">Need Live Flight or KRA Help?</h2>
            <p className="text-xs text-white/85 leading-relaxed">
              Our Kilimani operations desk answers WhatsApp messages Monday–Saturday, 8:00 AM to
              8:00 PM EAT.
            </p>
          </div>

          <div className="space-y-3">
            <div className="rounded-[12px] bg-white/10 p-4 text-xs">
              <p className="font-bold text-[#FDE68A]">WhatsApp &amp; Voice Hotline</p>
              <p className="text-base font-bold mt-1">+254 725 992 994</p>
            </div>
            <a
              href="https://wa.me/254725992994"
              target="_blank"
              rel="noreferrer"
              className="w-full py-3.5 px-6 rounded-full bg-[#D1007C] hover:bg-[#B30068] text-white text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Open WhatsApp Support</span>
            </a>
          </div>
        </aside>
      </section>
    </div>
  );
}
