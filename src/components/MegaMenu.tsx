import { ChevronRight, Globe2, Layers, X } from 'lucide-react';
import { ACTIVE_STORES, CATEGORIES } from '../data/marketplaceData';
import type { CategoryId, StoreOrigin } from '../types/marketplace';

interface MegaMenuProps {
  isOpen: boolean;
  onClose: () => void;
  activeCategory: CategoryId;
  onSelectCategory: (category: CategoryId) => void;
  onSelectStore: (store: StoreOrigin) => void;
}

export function MegaMenu({
  isOpen,
  onClose,
  activeCategory,
  onSelectCategory,
  onSelectStore,
}: MegaMenuProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex"
      role="dialog"
      aria-modal="true"
      aria-label="Browse Salibay Categories and Global Stores"
    >
      <div
        className="fixed inset-0 bg-[#0F172A]/45 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-[380px] md:max-w-[780px] bg-white h-full md:h-auto md:max-h-[82vh] md:mt-20 md:ml-8 md:rounded-[16px] border border-[#E2E8F0] shadow-xl overflow-y-auto flex flex-col">
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#E2E8F0] sticky top-0 bg-white z-10">
          <div className="flex items-center gap-2.5">
            <Layers className="w-4 h-4 text-[#047857]" aria-hidden="true" />
            <h2 className="text-base font-bold text-[#0F172A]">
              Browse Departments &amp; Global Hubs
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close categories menu"
            className="w-9 h-9 rounded-full bg-[#F1F5F9] flex items-center justify-center text-[#0F172A] hover:bg-[#E2E8F0] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-8">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-medium text-[#475569]">All 7 Marketplace Departments</span>
              <button
                type="button"
                onClick={() => {
                  onSelectCategory('all');
                  onClose();
                }}
                className="text-xs font-semibold text-[#C40074] hover:underline cursor-pointer"
              >
                View All Products
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      onSelectCategory(cat.id);
                      onClose();
                    }}
                    className={`text-left p-3.5 rounded-[12px] border transition-colors cursor-pointer ${
                      isActive
                        ? 'border-[#047857] bg-[#ECFDF5]'
                        : 'border-[#E2E8F0] bg-white hover:bg-[#F8FAFC] hover:border-[#EC008C]/50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold text-[#0F172A]">
                        {cat.name}
                      </span>
                      <ChevronRight className="w-4 h-4 text-[#64748B] shrink-0" aria-hidden="true" />
                    </div>
                    <p className="text-xs text-[#475569] mt-1 truncate">
                      {cat.subcategories.slice(0, 3).join(' · ')}
                    </p>
                    <p className="text-xs font-medium text-[#047857] mt-1.5">
                      {cat.featuredStore} · {cat.itemCountLabel}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="md:col-span-4 border-t md:border-t-0 md:border-l border-[#E2E8F0] pt-5 md:pt-0 md:pl-5">
            <div className="flex items-center gap-2 mb-3">
              <Globe2 className="w-4 h-4 text-[#047857]" aria-hidden="true" />
              <span className="text-xs font-medium text-[#475569]">Shop by Country Hub</span>
            </div>
            <div className="space-y-2">
              {ACTIVE_STORES.map((store) => (
                <button
                  key={store.id}
                  type="button"
                  onClick={() => {
                    onSelectStore(store.id);
                    onClose();
                  }}
                  className="w-full text-left p-3 rounded-[12px] border border-[#E2E8F0] hover:bg-[#F8FAFC] hover:border-[#047857]/50 transition-colors cursor-pointer"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-[#0F172A]">
                      {store.flag} {store.name}
                    </span>
                  </div>
                  <p className="text-xs text-[#475569] mt-0.5">{store.marketplaces.join(' · ')}</p>
                  <p className="text-xs font-medium text-[#064E3B] mt-1">{store.deliveryWindow}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
