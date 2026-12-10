import { useState } from 'react';
import { ArrowRight, Check, Copy, Globe2, Plane, ShieldCheck } from 'lucide-react';
import {
  ACTIVE_STORES,
  DECEMBER_IMAGES,
  EXPANDING_SOON_HUBS,
  VIRTUAL_LOCKERS,
} from '../../data/marketplaceData';
import type { PageRouteId, StoreOrigin } from '../../types/marketplace';
import { DecemberSnowfall } from '../DecemberDecor';

interface GlobalHubsPageProps {
  onSelectStore: (store: StoreOrigin) => void;
  onNavigate: (page: PageRouteId) => void;
}

const HUB_COLOR_BLOCKS: Record<Exclude<StoreOrigin, 'ALL'>, string> = {
  KE: 'bg-[#064E3B] text-white',
  US: 'bg-[#0F172A] text-white',
  UK: 'bg-[#991B1B] text-white',
  CN: 'bg-[#B30068] text-white',
  AE: 'bg-[#047857] text-white',
};

export function GlobalHubsPage({ onSelectStore, onNavigate }: GlobalHubsPageProps) {
  const [copiedLocker, setCopiedLocker] = useState<string | null>(null);
  const [waitlistEmail, setWaitlistEmail] = useState('');
  const [waitlistDone, setWaitlistDone] = useState(false);

  const handleCopy = (country: string, text: string) => {
    navigator.clipboard?.writeText(text).catch(() => undefined);
    setCopiedLocker(country);
    window.setTimeout(() => setCopiedLocker(null), 1500);
  };

  return (
    <div className="bg-white pb-16">
      {/* Editorial Split Hero for Global Hubs */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-8 pt-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 rounded-[22px] overflow-hidden border border-[#E2E8F0] min-h-[380px]">
          <div className="lg:col-span-7 relative bg-[#047857] text-white p-8 sm:p-12 flex flex-col justify-between overflow-hidden">
            <DecemberSnowfall density="subtle" />
            <div className="relative z-10 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#A7F3D0]">
              <Globe2 className="w-4 h-4" aria-hidden="true" />
              <span>5 Active Global Logistics Corridors</span>
            </div>

            <div className="relative z-10 space-y-3 my-6">
              <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.08]">
                Shop Five Countries. Receive One Package in Kenya.
              </h1>
              <p className="text-sm sm:text-base text-white/90 max-w-xl">
                Use your Salibay Virtual Locker ID (<strong>SB-KE-4092</strong>) at Delaware,
                London, Guangzhou, or Dubai warehouses — GoShipping consolidates and clears KRA
                customs before local delivery.
              </p>
            </div>

            <div className="relative z-10 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('assisted-purchase')}
                className="px-6 py-3 rounded-full bg-[#D1007C] hover:bg-[#B30068] text-white text-xs font-semibold inline-flex items-center gap-2 cursor-pointer"
              >
                <span>Or Let Salibay Buy for You</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 relative min-h-[260px] bg-[#064E3B]">
            <img
              src={DECEMBER_IMAGES.globalAirParcel}
              alt="Salibay priority international parcels tied with December ribbons"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* 5 Active Country Hubs in Bold Color Blocks */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-8 pt-12 reveal-on-scroll">
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#047857]">
            Active Marketplaces
          </p>
          <h2 className="text-2xl sm:text-[30px] font-bold text-[#0F172A] mt-1">
            Explore Our 5 Live Hubs
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {ACTIVE_STORES.map((store) => (
            <div
              key={store.id}
              className={`rounded-[16px] p-6 flex flex-col justify-between gap-5 ${HUB_COLOR_BLOCKS[store.id]}`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-2xl" aria-hidden="true">{store.flag}</span>
                  <span className="px-3 py-1 rounded-full bg-white/15 text-xs font-medium">
                    {store.deliveryWindow}
                  </span>
                </div>
                <h3 className="text-xl font-bold mt-4">{store.name}</h3>
                <p className="text-xs text-white/80 mt-1">
                  Supported stores: {store.marketplaces.join(' · ')}
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  onSelectStore(store.id);
                  onNavigate('catalog');
                }}
                className="w-full py-3 px-5 rounded-full bg-white text-[#0F172A] hover:bg-[#F8FAFC] text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span>Browse {store.shortName}</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Virtual Locker Address Book */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-8 pt-12 reveal-on-scroll">
        <div className="rounded-[18px] bg-[#F8FAFC] border border-[#E2E8F0] p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#047857]">
                Locker ID: SB-KE-4092
              </p>
              <h2 className="text-2xl font-bold text-[#0F172A] mt-1">
                Your Tax-Free International Shipping Addresses
              </h2>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#064E3B] bg-[#ECFDF5] px-3 py-1.5 rounded-full">
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              GoShipping Consolidation Included
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {VIRTUAL_LOCKERS.map((locker) => {
              const fullAddr = `${locker.addressLine1}, ${locker.addressLine2}`;
              return (
                <div
                  key={locker.country}
                  className="bg-white rounded-[14px] border border-[#E2E8F0] p-4 flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold text-[#0F172A]">
                        {locker.flag} {locker.country}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopy(locker.country, fullAddr)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#047857] hover:text-[#C40074] cursor-pointer"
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
                    <p className="text-xs font-semibold text-[#047857] mt-1">{locker.hubName}</p>
                    <p className="text-xs text-[#475569] mt-2 leading-relaxed">
                      {locker.addressLine1}
                      <br />
                      {locker.addressLine2}
                      <br />
                      Tel: {locker.phone}
                    </p>
                  </div>

                  <p className="text-xs font-medium text-[#064E3B] flex items-center gap-1.5 pt-2 border-t border-[#E2E8F0]">
                    <Plane className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{locker.sla}</span>
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Expanding Soon Corridors (NL, PH, AliExpress) */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-8 pt-10 reveal-on-scroll">
        <div className="rounded-[18px] bg-[#0F172A] text-white p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="inline-block px-3 py-1 rounded-full bg-white/10 text-[#FDE68A] text-xs font-semibold">
              Expanding Soon Corridors
            </span>
            <h2 className="text-2xl font-bold">New 2027 Corridors Opening Soon</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              {EXPANDING_SOON_HUBS.map((hub) => (
                <div key={hub.name} className="rounded-[12px] bg-white/10 p-3.5">
                  <div className="flex items-center justify-between">
                    <span className="text-lg">{hub.flag}</span>
                    <span className="text-[11px] font-semibold text-[#34D399]">{hub.eta}</span>
                  </div>
                  <p className="text-xs font-bold mt-1.5">{hub.name}</p>
                  <p className="text-[11px] text-white/75">{hub.stores}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="w-full lg:w-80 shrink-0">
            {waitlistDone ? (
              <div className="p-4 rounded-[12px] bg-[#064E3B] text-xs font-semibold text-[#34D399]">
                Subscribed! You will receive early-access alerts for NL, PH, and AliExpress Direct.
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (waitlistEmail.trim()) setWaitlistDone(true);
                }}
                className="space-y-2.5"
              >
                <label htmlFor="hub-waitlist-email" className="block text-xs font-medium text-white/90">
                  Get notified on corridor launch
                </label>
                <input
                  id="hub-waitlist-email"
                  type="email"
                  required
                  value={waitlistEmail}
                  onChange={(e) => setWaitlistEmail(e.target.value)}
                  placeholder="you@example.co.ke"
                  className="w-full h-11 px-3.5 rounded-[10px] bg-white text-[#0F172A] text-sm"
                />
                <button
                  type="submit"
                  className="w-full py-3 rounded-full bg-[#D1007C] hover:bg-[#B30068] text-white text-xs font-semibold cursor-pointer"
                >
                  Join Corridor Waitlist
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
