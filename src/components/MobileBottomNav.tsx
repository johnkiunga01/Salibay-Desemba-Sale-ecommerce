import { Grid2x2, Home, MapPin, ShoppingBag, Sparkles } from 'lucide-react';
import type { PageRouteId } from '../types/marketplace';

interface MobileBottomNavProps {
  activePage: PageRouteId;
  cartCount: number;
  onNavigate: (page: PageRouteId) => void;
  onOpenCategories: () => void;
  onOpenCart: () => void;
}

export function MobileBottomNav({
  activePage,
  cartCount,
  onNavigate,
  onOpenCategories,
  onOpenCart,
}: MobileBottomNavProps) {
  return (
    <nav
      aria-label="Mobile quick navigation"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 h-14 bg-white border-t border-[#E2E8F0] grid grid-cols-5 items-center px-1 shadow-lg"
    >
      <button
        type="button"
        onClick={() => onNavigate('home')}
        className={`flex flex-col items-center justify-center gap-0.5 h-11 text-[11px] font-medium cursor-pointer ${
          activePage === 'home' ? 'text-[#047857]' : 'text-[#475569]'
        }`}
      >
        <Home className="w-4 h-4" aria-hidden="true" />
        <span>Home</span>
      </button>

      <button
        type="button"
        onClick={onOpenCategories}
        className="flex flex-col items-center justify-center gap-0.5 h-11 text-[11px] font-medium text-[#475569] hover:text-[#047857] cursor-pointer"
      >
        <Grid2x2 className="w-4 h-4" aria-hidden="true" />
        <span>Categories</span>
      </button>

      <button
        type="button"
        onClick={() => onNavigate('december-deals')}
        className={`flex flex-col items-center justify-center gap-0.5 h-11 text-[11px] font-medium cursor-pointer ${
          activePage === 'december-deals' ? 'text-[#991B1B]' : 'text-[#475569]'
        }`}
      >
        <Sparkles className="w-4 h-4" aria-hidden="true" />
        <span>Deals</span>
      </button>

      <button
        type="button"
        onClick={() => onNavigate('track')}
        className={`flex flex-col items-center justify-center gap-0.5 h-11 text-[11px] font-medium cursor-pointer ${
          activePage === 'track' ? 'text-[#047857]' : 'text-[#475569]'
        }`}
      >
        <MapPin className="w-4 h-4" aria-hidden="true" />
        <span>Track</span>
      </button>

      <button
        type="button"
        onClick={onOpenCart}
        aria-label={`Open cart with ${cartCount} items`}
        className="relative flex flex-col items-center justify-center gap-0.5 h-11 text-[11px] font-semibold text-[#0F172A] hover:text-[#C40074] cursor-pointer"
      >
        <div className="relative">
          <ShoppingBag className="w-4 h-4" aria-hidden="true" />
          <span className="absolute -top-1.5 -right-2.5 min-w-[16px] h-4 px-1 rounded-full bg-[#D1007C] text-white text-[10px] font-bold tabular-nums flex items-center justify-center">
            {cartCount}
          </span>
        </div>
        <span>Cart</span>
      </button>
    </nav>
  );
}
