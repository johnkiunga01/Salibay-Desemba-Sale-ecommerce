import { MessageCircle, ShieldCheck } from 'lucide-react';
import type { PageRouteId, UtilityModalType } from '../types/marketplace';

interface TopUtilityStripProps {
  onNavigate: (page: PageRouteId) => void;
  onOpenModal: (modal: UtilityModalType) => void;
}

export function TopUtilityStrip({ onNavigate, onOpenModal }: TopUtilityStripProps) {
  return (
    <div className="bg-[#064E3B] text-white/95 text-xs border-b-2 border-[#EC008C]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 py-2 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 font-medium min-w-0 flex-1">
          <ShieldCheck className="w-3.5 h-3.5 text-[#34D399] shrink-0" aria-hidden="true" />
          <span className="sm:hidden truncate">
            M-Pesa &amp; Cards · Landed KES · GoShipping
          </span>
          <span className="hidden sm:inline truncate">
            Pay with M-Pesa &amp; Cards · Landed KES Prices · Customs Cleared by GoShipping
          </span>
        </div>

        <div className="hidden lg:flex items-center gap-5 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('track')}
            className="text-white/90 hover:text-[#F9A8D4] transition-colors whitespace-nowrap cursor-pointer"
          >
            Track Order
          </button>
          <button
            type="button"
            onClick={() => onOpenModal('quote')}
            className="text-white/90 hover:text-[#F9A8D4] transition-colors whitespace-nowrap cursor-pointer"
          >
            Shipping Quote
          </button>
          <button
            type="button"
            onClick={() => onNavigate('hubs')}
            className="text-white/90 hover:text-[#F9A8D4] transition-colors whitespace-nowrap cursor-pointer"
          >
            Virtual Locker
          </button>
          <button
            type="button"
            onClick={() => onOpenModal('vendor')}
            className="text-white/90 hover:text-[#F9A8D4] transition-colors whitespace-nowrap cursor-pointer"
          >
            Become a Vendor
          </button>
          <button
            type="button"
            onClick={() => onOpenModal('rider')}
            className="text-white/90 hover:text-[#F9A8D4] transition-colors whitespace-nowrap cursor-pointer"
          >
            Become a Rider
          </button>
          <button
            type="button"
            onClick={() => onOpenModal('whatsapp')}
            className="inline-flex items-center gap-1.5 font-semibold text-[#6EE7B7] hover:text-white whitespace-nowrap cursor-pointer"
          >
            <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
            <span>+254 725 992 994</span>
          </button>
        </div>
      </div>
    </div>
  );
}
