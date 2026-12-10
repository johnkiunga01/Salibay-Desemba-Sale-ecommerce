import { useState } from 'react';
import {
  Bike,
  Check,
  Copy,
  Globe2,
  MapPin,
  MessageCircle,
  PackageCheck,
  Plane,
  Store,
  UserCheck,
  X,
} from 'lucide-react';
import {
  EXPANDING_SOON_HUBS,
  SAMPLE_TRACKING_ORDERS,
  VIRTUAL_LOCKERS,
} from '../data/marketplaceData';
import type { CartItem, UtilityModalType } from '../types/marketplace';
import { calculateLandedQuoteKES, formatKES } from '../utils/marketplace';
import { AssistedPurchaseConsole } from './AssistedPurchaseConsole';

interface UtilityModalsProps {
  activeModal: UtilityModalType;
  onClose: () => void;
  onAddQuotedItem: (item: CartItem) => void;
}

export function UtilityModals({
  activeModal,
  onClose,
  onAddQuotedItem,
}: UtilityModalsProps) {
  const [trackingInput, setTrackingInput] = useState('SB-88412-US');
  const [copiedLocker, setCopiedLocker] = useState<string | null>(null);
  const [quoteOrigin, setQuoteOrigin] = useState<'US' | 'UK' | 'CN' | 'AE'>('US');
  const [quoteWeight, setQuoteWeight] = useState('1.5');
  const [quoteValueUsd, setQuoteValueUsd] = useState('120');
  const [partnerName, setPartnerName] = useState('');
  const [partnerPhone, setPartnerPhone] = useState('');
  const [partnerSubmitted, setPartnerSubmitted] = useState(false);
  const [waitlistEmail, setWaitlistEmail] = useState('');
  const [waitlistDone, setWaitlistDone] = useState(false);

  if (!activeModal) return null;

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
    sourcePrice: parseFloat(quoteValueUsd) || 100,
    weightKg: parseFloat(quoteWeight) || 1,
    category: 'electronics',
  });

  const handleCopyLocker = (country: string, text: string) => {
    navigator.clipboard?.writeText(text).catch(() => undefined);
    setCopiedLocker(country);
    window.setTimeout(() => setCopiedLocker(null), 1500);
  };

  const titleMap: Record<Exclude<UtilityModalType, null>, string> = {
    track: 'Track Your Salibay & GoShipping Order',
    quote: 'Cross-Border Shipping & Customs Quote',
    locker: 'Your Global Virtual Locker Addresses',
    vendor: 'Sell on Salibay.com (Kenyan Vendors)',
    rider: 'Deliver with Salibay Nairobi & Counties',
    whatsapp: 'WhatsApp Care Desk (+254 725 992 994)',
    expanding: 'Expanding Soon to New Global Hubs',
    account: 'My Salibay Account & Virtual Locker',
    assisted: 'Assisted Purchase — Paste Any Global Store Link',
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={titleMap[activeModal]}
    >
      <div
        className="fixed inset-0 bg-[#0F172A]/50 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-[680px] max-h-[88vh] bg-white rounded-[16px] border border-[#E2E8F0] shadow-xl overflow-hidden flex flex-col">
        <div className="px-6 py-4 bg-[#064E3B] text-white border-b-2 border-[#EC008C] flex items-center justify-between gap-4">
          <h2 className="text-base sm:text-lg font-bold">
            {titleMap[activeModal]}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-4">
          {activeModal === 'assisted' && (
            <AssistedPurchaseConsole onAddQuotedItem={onAddQuotedItem} />
          )}

          {activeModal === 'track' && (
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                {Object.keys(SAMPLE_TRACKING_ORDERS).map((id) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setTrackingInput(id)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium cursor-pointer ${
                      trackingInput.trim().toUpperCase() === id
                        ? 'bg-[#047857] text-white'
                        : 'bg-[#F1F5F9] text-[#0F172A] hover:bg-[#E2E8F0]'
                    }`}
                  >
                    {id}
                  </button>
                ))}
              </div>

              <div className="flex gap-2">
                <label htmlFor="track-order-input" className="sr-only">
                  Tracking ID
                </label>
                <input
                  id="track-order-input"
                  type="text"
                  value={trackingInput}
                  onChange={(e) => setTrackingInput(e.target.value)}
                  placeholder="Enter Salibay Order ID (e.g. SB-88412-US)"
                  className="flex-1 h-11 px-3 rounded-[10px] border border-[#CBD5E1] text-sm text-[#0F172A] focus:outline-none focus:border-[#047857]"
                />
              </div>

              <div className="rounded-[14px] border border-[#E2E8F0] bg-[#F8FAFC] p-4 space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-2 pb-3 border-b border-[#E2E8F0]">
                  <div>
                    <p className="text-xs font-medium text-[#475569]">
                      {trackedOrder.originFlag} {trackedOrder.orderId} · {trackedOrder.customsRef}
                    </p>
                    <h3 className="text-sm font-bold text-[#0F172A] mt-0.5">
                      {trackedOrder.itemSummary}
                    </h3>
                    <p className="text-xs text-[#475569]">{trackedOrder.originLabel}</p>
                  </div>
                  <div className="text-right">
                    <span className="inline-block px-2.5 py-1 rounded-full bg-[#064E3B] text-white text-xs font-medium">
                      {trackedOrder.status}
                    </span>
                    <p className="text-xs text-[#475569] mt-1">{trackedOrder.eta}</p>
                  </div>
                </div>

                <ol className="space-y-3">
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
                      <div className="flex-1 min-w-0">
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

          {activeModal === 'quote' && (
            <div className="space-y-4">
              <p className="text-sm text-[#475569]">
                Estimate air freight and GoShipping KRA customs clearance from any active global
                warehouse to your doorstep in Kenya.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label htmlFor="quote-origin" className="block text-xs font-medium text-[#0F172A] mb-1">
                    Origin Hub
                  </label>
                  <select
                    id="quote-origin"
                    value={quoteOrigin}
                    onChange={(e) => setQuoteOrigin(e.target.value as 'US' | 'UK' | 'CN' | 'AE')}
                    className="w-full h-11 px-3 rounded-[10px] border border-[#CBD5E1] text-sm bg-white"
                  >
                    <option value="US">🇺🇸 Delaware, USA</option>
                    <option value="UK">🇬🇧 London, UK</option>
                    <option value="CN">🇨🇳 Guangzhou, China</option>
                    <option value="AE">🇦🇪 Dubai, UAE</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="quote-weight" className="block text-xs font-medium text-[#0F172A] mb-1">
                    Package Weight (kg)
                  </label>
                  <input
                    id="quote-weight"
                    type="number"
                    min="0.5"
                    step="0.5"
                    value={quoteWeight}
                    onChange={(e) => setQuoteWeight(e.target.value)}
                    className="w-full h-11 px-3 rounded-[10px] border border-[#CBD5E1] text-sm tabular-nums"
                  />
                </div>
                <div>
                  <label htmlFor="quote-value" className="block text-xs font-medium text-[#0F172A] mb-1">
                    Item Value ({shippingQuote.currency})
                  </label>
                  <input
                    id="quote-value"
                    type="number"
                    min="1"
                    value={quoteValueUsd}
                    onChange={(e) => setQuoteValueUsd(e.target.value)}
                    className="w-full h-11 px-3 rounded-[10px] border border-[#CBD5E1] text-sm tabular-nums"
                  />
                </div>
              </div>

              <div className="rounded-[14px] border border-[#E2E8F0] bg-[#F8FAFC] p-4 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <div>
                  <span className="text-[#475569] block">Item Value</span>
                  <span className="font-bold text-[#0F172A] tabular-nums">
                    {formatKES(shippingQuote.itemKES)}
                  </span>
                </div>
                <div>
                  <span className="text-[#475569] block">Air Freight</span>
                  <span className="font-bold text-[#0F172A] tabular-nums">
                    {formatKES(shippingQuote.freightKES)}
                  </span>
                </div>
                <div>
                  <span className="text-[#475569] block">GoShipping Customs</span>
                  <span className="font-bold text-[#0F172A] tabular-nums">
                    {formatKES(shippingQuote.customsVatKES)}
                  </span>
                </div>
                <div>
                  <span className="text-[#475569] block">Estimated Total</span>
                  <span className="font-bold text-[#047857] text-sm tabular-nums">
                    {formatKES(shippingQuote.totalLandedKES)}
                  </span>
                </div>
              </div>
            </div>
          )}

          {activeModal === 'locker' && (
            <div className="space-y-3">
              <p className="text-sm text-[#475569]">
                Shop directly on any US, UK, China, or Dubai website and ship to your personalized
                Salibay Locker ID <strong className="text-[#0F172A]">SB-KE-4092</strong>.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {VIRTUAL_LOCKERS.map((locker) => {
                  const fullAddr = `${locker.addressLine1}, ${locker.addressLine2}`;
                  return (
                    <div
                      key={locker.country}
                      className="p-4 rounded-[12px] border border-[#E2E8F0] bg-[#F8FAFC] space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-bold text-[#0F172A]">
                          {locker.flag} {locker.country}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleCopyLocker(locker.country, fullAddr)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#047857] hover:underline cursor-pointer"
                        >
                          {copiedLocker === locker.country ? (
                            <>
                              <Check className="w-3.5 h-3.5" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      </div>
                      <p className="text-xs font-semibold text-[#0F172A]">{locker.hubName}</p>
                      <p className="text-xs text-[#475569] leading-relaxed">
                        {locker.addressLine1}
                        <br />
                        {locker.addressLine2}
                        <br />
                        Tel: {locker.phone}
                      </p>
                      <p className="text-xs font-medium text-[#064E3B] flex items-center gap-1">
                        <Plane className="w-3 h-3" aria-hidden="true" />
                        <span>{locker.sla}</span>
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {(activeModal === 'vendor' || activeModal === 'rider') && (
            <div className="space-y-4">
              <div className="flex items-start gap-3 p-4 rounded-[12px] bg-[#ECFDF5] border border-[#047857]/20">
                {activeModal === 'vendor' ? (
                  <Store className="w-5 h-5 text-[#047857] shrink-0 mt-0.5" />
                ) : (
                  <Bike className="w-5 h-5 text-[#047857] shrink-0 mt-0.5" />
                )}
                <p className="text-sm text-[#0F172A]">
                  {activeModal === 'vendor'
                    ? 'List your Nairobi, Mombasa, or Kisumu inventory on Salibay Local with M-Pesa instant settlements and next-day rider pickup.'
                    : 'Join Salibay Express riders delivering cleared local and global parcels across Nairobi, Kiambu, Mombasa, and Nakuru.'}
                </p>
              </div>

              {partnerSubmitted ? (
                <div className="p-4 rounded-[12px] bg-[#064E3B] text-sm text-white font-medium">
                  Application received for {partnerName}. Our Nairobi onboarding team will call{' '}
                  {partnerPhone} within 24 hours.
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (partnerName.trim() && partnerPhone.trim()) setPartnerSubmitted(true);
                  }}
                  className="space-y-3"
                >
                  <div>
                    <label htmlFor="partner-name" className="block text-xs font-medium text-[#0F172A] mb-1">
                      {activeModal === 'vendor' ? 'Business / Store Name' : 'Full Name'}
                    </label>
                    <input
                      id="partner-name"
                      type="text"
                      required
                      value={partnerName}
                      onChange={(e) => setPartnerName(e.target.value)}
                      placeholder={activeModal === 'vendor' ? 'e.g. Westlands Tech Hub' : 'e.g. Brian Ochieng'}
                      className="w-full h-11 px-3 rounded-[10px] border border-[#CBD5E1] text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="partner-phone" className="block text-xs font-medium text-[#0F172A] mb-1">
                      Kenyan Phone / WhatsApp
                    </label>
                    <input
                      id="partner-phone"
                      type="tel"
                      required
                      value={partnerPhone}
                      onChange={(e) => setPartnerPhone(e.target.value)}
                      placeholder="07XX XXX XXX"
                      className="w-full h-11 px-3 rounded-[10px] border border-[#CBD5E1] text-sm"
                    />
                  </div>
                  <button
                    type="submit"
                    className="py-3.5 px-7 rounded-full bg-[#D1007C] hover:bg-[#B30068] text-white text-xs font-semibold cursor-pointer"
                  >
                    Submit Application
                  </button>
                </form>
              )}
            </div>
          )}

          {activeModal === 'whatsapp' && (
            <div className="space-y-4">
              <div className="p-4 rounded-[12px] bg-[#ECFDF5] border border-[#047857]/20 flex items-start gap-3">
                <MessageCircle className="w-5 h-5 text-[#047857] shrink-0 mt-0.5" />
                <div className="space-y-1 text-sm text-[#0F172A]">
                  <p className="font-bold">
                    Nairobi Desk: +254 725 992 994 (Mon–Sat, 8:00 AM – 8:00 PM EAT)
                  </p>
                  <p className="text-[#475569]">
                    Send any Amazon, SHEIN, Walmart, or 1688 link on WhatsApp for human verification
                    or M-Pesa invoice assistance.
                  </p>
                </div>
              </div>
              <a
                href="https://wa.me/254725992994"
                target="_blank"
                rel="noreferrer"
                className="w-full py-3.5 px-7 rounded-full bg-[#064E3B] hover:bg-[#047857] text-white text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Start WhatsApp Chat (+254 725 992 994)</span>
              </a>
            </div>
          )}

          {activeModal === 'expanding' && (
            <div className="space-y-4">
              <p className="text-sm text-[#475569]">
                Salibay currently operates active hubs in Kenya, US, UK, China, and Dubai. Upcoming
                corridors below open for consolidated KES checkout soon:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {EXPANDING_SOON_HUBS.map((hub) => (
                  <div key={hub.name} className="p-4 rounded-[12px] border border-[#E2E8F0] bg-[#F8FAFC]">
                    <div className="flex items-center justify-between">
                      <span className="text-lg" aria-hidden="true">{hub.flag}</span>
                      <span className="text-xs font-semibold text-[#047857]">{hub.eta}</span>
                    </div>
                    <p className="text-sm font-bold text-[#0F172A] mt-2">{hub.name}</p>
                    <p className="text-xs text-[#475569] mt-0.5">{hub.stores}</p>
                  </div>
                ))}
              </div>
              {waitlistDone ? (
                <p className="text-xs font-semibold text-[#064E3B]">
                  You are on the early-access list for NL, PH, and AliExpress Direct.
                </p>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (waitlistEmail.trim()) setWaitlistDone(true);
                  }}
                  className="flex gap-2"
                >
                  <input
                    type="email"
                    required
                    value={waitlistEmail}
                    onChange={(e) => setWaitlistEmail(e.target.value)}
                    placeholder="Notify me by email when hubs launch"
                    className="flex-1 h-11 px-3 rounded-[10px] border border-[#CBD5E1] text-sm"
                  />
                  <button
                    type="submit"
                    className="px-6 py-3 rounded-full bg-[#D1007C] hover:bg-[#B30068] text-white text-xs font-semibold cursor-pointer"
                  >
                    Notify Me
                  </button>
                </form>
              )}
            </div>
          )}

          {activeModal === 'account' && (
            <div className="space-y-4">
              <div className="p-4 rounded-[12px] bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full bg-[#047857] text-white flex items-center justify-center font-bold">
                    WK
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#0F172A]">Wanjiku Kamau</p>
                    <p className="text-xs text-[#475569]">
                      Locker ID: <span className="font-semibold text-[#0F172A]">SB-KE-4092</span> · Kilimani, Nairobi
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#064E3B] text-white text-xs font-medium">
                  <UserCheck className="w-3.5 h-3.5 text-[#34D399]" />
                  Verified
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-4 rounded-[12px] border border-[#E2E8F0]">
                  <p className="font-bold text-[#0F172A] flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#047857]" />
                    Default Delivery Drop
                  </p>
                  <p className="text-[#475569] mt-1">Riara Road, Kilimani, Nairobi · +254 712 345 678</p>
                </div>
                <div className="p-4 rounded-[12px] border border-[#E2E8F0]">
                  <p className="font-bold text-[#0F172A] flex items-center gap-1.5">
                    <Globe2 className="w-3.5 h-3.5 text-[#047857]" />
                    GoShipping Customs Profile
                  </p>
                  <p className="text-[#475569] mt-1">Pre-cleared · 2 active shipments in transit</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
