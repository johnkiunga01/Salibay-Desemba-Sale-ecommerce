import { MessageCircle, ShieldCheck } from 'lucide-react';
import { ACTIVE_STORES } from '../data/marketplaceData';
import type { PageRouteId, StoreOrigin, UtilityModalType } from '../types/marketplace';
import { SalibayLogo } from './AstroBackdrop';

interface FooterProps {
  onNavigate: (page: PageRouteId, param?: string) => void;
  onSelectStore: (store: StoreOrigin) => void;
  onOpenModal: (modal: UtilityModalType) => void;
}

export function Footer({ onNavigate, onSelectStore, onOpenModal }: FooterProps) {
  return (
    <footer className="bg-[#0F172A] text-slate-300 border-t border-white/10 pb-20 md:pb-0">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 pb-10 border-b border-white/10">
          <div className="lg:col-span-3">
            <SalibayLogo dark />
            <p className="mt-3 text-xs text-slate-400 leading-relaxed max-w-sm">
              Your Gateway to Global Stores. Kenya’s hybrid local &amp; cross-border marketplace
              with landed KES prices and GoShipping customs clearance.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-[#34D399]">
              <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Ultra Fast Shipping · Safe Payment · Manufacturer&apos;s Warranty</span>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-white mb-3">Active Country Hubs</h3>
            <ul className="space-y-2 text-xs">
              {ACTIVE_STORES.map((store) => (
                <li key={store.id}>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectStore(store.id);
                      onNavigate('catalog');
                    }}
                    className="text-slate-300 hover:text-[#34D399] transition-colors cursor-pointer"
                  >
                    {store.flag} {store.name}
                  </button>
                </li>
              ))}
              <li className="pt-1">
                <button
                  type="button"
                  onClick={() => onOpenModal('expanding')}
                  className="text-xs font-medium text-[#FDE68A] hover:underline cursor-pointer"
                >
                  Expanding: NL, PH &amp; AliExpress
                </button>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-white mb-3">Explore Salibay</h3>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('december-deals')}
                  className="text-slate-300 hover:text-[#34D399] transition-colors cursor-pointer"
                >
                  December Holiday Deals
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('assisted-purchase')}
                  className="text-slate-300 hover:text-[#34D399] transition-colors cursor-pointer"
                >
                  Assisted Purchase (Paste Link)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('hubs')}
                  className="text-slate-300 hover:text-[#34D399] transition-colors cursor-pointer"
                >
                  Virtual Locker Addresses
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('track')}
                  className="text-slate-300 hover:text-[#34D399] transition-colors cursor-pointer"
                >
                  Track Order &amp; Quote
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenModal('vendor')}
                  className="text-slate-300 hover:text-[#34D399] transition-colors cursor-pointer"
                >
                  Become a Vendor
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenModal('rider')}
                  className="text-slate-300 hover:text-[#34D399] transition-colors cursor-pointer"
                >
                  Become a Rider
                </button>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-white mb-3">Storefront Templates</h3>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('product', 'sb-01')}
                  className="text-slate-300 hover:text-[#34D399] transition-colors cursor-pointer"
                >
                  Single Product (PDP)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('collections')}
                  className="text-slate-300 hover:text-[#34D399] transition-colors cursor-pointer"
                >
                  All Collections Grid
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('collection', 'electronics')}
                  className="text-slate-300 hover:text-[#34D399] transition-colors cursor-pointer"
                >
                  Collection View
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('cart')}
                  className="text-slate-300 hover:text-[#34D399] transition-colors cursor-pointer"
                >
                  Full Cart Page
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('checkout')}
                  className="text-slate-300 hover:text-[#34D399] transition-colors cursor-pointer"
                >
                  Checkout Page
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('search')}
                  className="text-slate-300 hover:text-[#34D399] transition-colors cursor-pointer"
                >
                  Search Results
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('account')}
                  className="text-slate-300 hover:text-[#34D399] transition-colors cursor-pointer"
                >
                  Customer Account
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('journal')}
                  className="text-slate-300 hover:text-[#34D399] transition-colors cursor-pointer"
                >
                  Holiday Journal
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('policies')}
                  className="text-slate-300 hover:text-[#34D399] transition-colors cursor-pointer"
                >
                  Store Policies
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('not-found')}
                  className="text-slate-300 hover:text-[#34D399] transition-colors cursor-pointer"
                >
                  404 Fallback Page
                </button>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-white mb-3">Nairobi Care Desk</h3>
            <p className="text-xs text-slate-400 mb-3">
              Need help with a global store link, M-Pesa confirmation, or GoShipping customs
              invoice?
            </p>
            <button
              type="button"
              onClick={() => onOpenModal('whatsapp')}
              className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-[#D1007C] hover:bg-[#B30068] text-white text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>WhatsApp +254 725 992 994</span>
            </button>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-400">
          <p>© 2026 Salibay.com Kenya Ltd · Westlands &amp; Kilimani Fulfilment, Nairobi.</p>
          <p>All prices displayed in Kenyan Shillings (KES) · Duties &amp; VAT cleared via GoShipping.</p>
        </div>
      </div>
    </footer>
  );
}
