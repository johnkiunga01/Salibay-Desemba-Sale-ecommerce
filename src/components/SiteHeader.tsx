import {
  Globe2,
  Grid2x2,
  Home,
  Layers,
  Link2,
  MapPin,
  ShoppingBag,
  Sparkles,
  User,
} from 'lucide-react';
import { ACTIVE_STORES } from '../data/marketplaceData';
import type { PageRouteId, StoreOrigin, UtilityModalType } from '../types/marketplace';
import { formatKES } from '../utils/marketplace';
import { SalibayLogo } from './AstroBackdrop';
import { ScopedSearchBar } from './ScopedSearchBar';
import { TopUtilityStrip } from './TopUtilityStrip';

interface SiteHeaderProps {
  activePage: PageRouteId;
  activeStore: StoreOrigin;
  searchQuery: string;
  searchMode: 'catalog' | 'url';
  cartCount: number;
  cartSubtotalKES: number;
  onNavigate: (page: PageRouteId, param?: string) => void;
  onSelectStore: (store: StoreOrigin) => void;
  onQueryChange: (q: string) => void;
  onModeChange: (mode: 'catalog' | 'url') => void;
  onResetAndGoHome: () => void;
  onOpenMegaMenu: () => void;
  onOpenCart: () => void;
  onOpenModal: (modal: UtilityModalType) => void;
  onTriggerPasteLink: (url?: string) => void;
}

const NAV_LINKS: { id: PageRouteId; label: string; badge?: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'collections', label: 'Collections' },
  { id: 'catalog', label: 'Catalog' },
  { id: 'december-deals', label: 'December Deals', badge: 'Festive' },
  { id: 'hubs', label: 'Global Hubs' },
  { id: 'assisted-purchase', label: 'Paste a Link' },
  { id: 'journal', label: 'Journal' },
];

export function SiteHeader({
  activePage,
  activeStore,
  searchQuery,
  searchMode,
  cartCount,
  cartSubtotalKES,
  onNavigate,
  onSelectStore,
  onQueryChange,
  onModeChange,
  onResetAndGoHome,
  onOpenMegaMenu,
  onOpenCart,
  onOpenModal,
  onTriggerPasteLink,
}: SiteHeaderProps) {
  return (
    <>
      <TopUtilityStrip onNavigate={onNavigate} onOpenModal={onOpenModal} />

      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E2E8F0]">
        {/* Tier 1: Brand + Scoped Search + Account + Cart */}
        <div className="max-w-[1280px] mx-auto px-3 sm:px-8 h-14 md:h-16 flex items-center justify-between gap-2 sm:gap-4">
          <button
            type="button"
            onClick={onResetAndGoHome}
            aria-label="Salibay.com Home"
            className="flex items-center shrink-0 cursor-pointer"
          >
            <span className="sm:hidden">
              <SalibayLogo compact />
            </span>
            <span className="hidden sm:inline">
              <SalibayLogo />
            </span>
          </button>

          <div className="flex-1 min-w-0 max-w-xl">
            <ScopedSearchBar
              variant="pill"
              query={searchQuery}
              onQueryChange={onQueryChange}
              storeScope={activeStore}
              onStoreScopeChange={onSelectStore}
              mode={searchMode}
              onModeChange={onModeChange}
              onSubmitSearch={() => onNavigate('search')}
              onTriggerPasteLink={onTriggerPasteLink}
            />
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('track')}
              className={`hidden xl:inline-flex h-10 px-3.5 rounded-full text-xs font-medium items-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors ${
                activePage === 'track'
                  ? 'bg-[#047857] text-white'
                  : 'bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#0F172A]'
              }`}
            >
              <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Track Order</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('account')}
              aria-label="Account"
              className={`hidden sm:inline-flex h-10 px-3.5 rounded-full text-xs font-medium items-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors ${
                activePage === 'account'
                  ? 'bg-[#047857] text-white'
                  : 'bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#0F172A]'
              }`}
            >
              <User
                className={`w-3.5 h-3.5 ${
                  activePage === 'account' ? 'text-white' : 'text-[#047857]'
                }`}
                aria-hidden="true"
              />
              <span>Account</span>
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Open cart, ${cartCount} items, ${formatKES(cartSubtotalKES)}`}
              className="h-10 px-3.5 sm:px-5 rounded-full bg-[#D1007C] hover:bg-[#B30068] text-white text-xs font-medium inline-flex items-center gap-2 whitespace-nowrap transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline tabular-nums">{formatKES(cartSubtotalKES)}</span>
              <span className="px-1.5 py-0.5 rounded-full bg-white text-[#C40074] text-[11px] font-bold tabular-nums">
                {cartCount}
              </span>
            </button>
          </div>
        </div>

        {/* Tier 2: Editorial Multi-Page Nav + Country Hub Switcher */}
        <div className="hidden md:block border-t border-[#E2E8F0] bg-[#F8FAFC]">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-8 h-12 flex items-center justify-between gap-4">
            {/* Primary Page Links */}
            <nav aria-label="Primary pages" className="flex items-center gap-1 overflow-x-auto no-scrollbar">
              {NAV_LINKS.map((link) => {
                const isActive =
                  activePage === link.id ||
                  (link.id === 'collections' && activePage === 'collection');
                const isDeals = link.id === 'december-deals';
                return (
                  <button
                    key={link.id}
                    type="button"
                    onClick={() => onNavigate(link.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                      isActive
                        ? isDeals
                          ? 'bg-[#991B1B] text-white'
                          : 'bg-[#047857] text-white'
                        : isDeals
                        ? 'text-[#991B1B] hover:bg-[#FEF2F2]'
                        : 'text-[#334155] hover:bg-[#E2E8F0] hover:text-[#0F172A]'
                    }`}
                  >
                    {link.id === 'home' && <Home className="w-3.5 h-3.5" aria-hidden="true" />}
                    {link.id === 'catalog' && <Layers className="w-3.5 h-3.5" aria-hidden="true" />}
                    {link.id === 'hubs' && <Globe2 className="w-3.5 h-3.5" aria-hidden="true" />}
                    {link.id === 'december-deals' && (
                      <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                    {link.id === 'assisted-purchase' && (
                      <Link2 className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                    <span>{link.label}</span>
                  </button>
                );
              })}
            </nav>

            {/* Right: Quick Country Hub Pills + MegaMenu Drawer */}
            <div className="flex items-center gap-1.5 shrink-0">
              <div className="hidden xl:flex items-center gap-1 pr-2 border-r border-[#E2E8F0]">
                {ACTIVE_STORES.map((store) => {
                  const selected = activeStore === store.id && activePage === 'catalog';
                  return (
                    <button
                      key={store.id}
                      type="button"
                      onClick={() => {
                        onSelectStore(store.id);
                        onNavigate('catalog');
                      }}
                      title={`Shop ${store.name}`}
                      className={`px-2.5 py-1 rounded-full text-[11px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                        selected
                          ? 'bg-[#064E3B] text-white'
                          : 'bg-white border border-[#E2E8F0] text-[#334155] hover:border-[#047857] hover:text-[#047857]'
                      }`}
                    >
                      {store.flag} {store.id}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={onOpenMegaMenu}
                className="px-3.5 py-1.5 rounded-full bg-[#FDF2F8] border border-[#EC008C]/30 text-[#C40074] hover:bg-[#FCE7F3] text-xs font-semibold inline-flex items-center gap-1.5 shrink-0 transition-colors cursor-pointer"
              >
                <Grid2x2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Departments</span>
              </button>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
