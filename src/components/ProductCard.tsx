import { useState } from 'react';
import { Check, Plus, ShieldCheck, Star, Truck } from 'lucide-react';
import type { Product } from '../types/marketplace';
import { formatKES } from '../utils/marketplace';
import { ProductVisual } from './ProductVisual';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onOpenProduct?: (productId: string) => void;
}

export function ProductCard({ product, onAddToCart, onOpenProduct }: ProductCardProps) {
  const [justAdded, setJustAdded] = useState(false);

  const handleAdd = () => {
    onAddToCart(product);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1100);
  };

  return (
    <article
      className="group bg-white border border-[#E2E8F0] rounded-[14px] p-4 flex flex-col justify-between transition-all duration-200 hover:border-[#EC008C]/50 hover:shadow-md"
      data-testid={`product-card-${product.id}`}
    >
      <div>
        <button
          type="button"
          onClick={() => onOpenProduct?.(product.id)}
          aria-label={`View details for ${product.title}`}
          className="relative block w-full aspect-[4/3] rounded-[10px] bg-[#F8FAFC] overflow-hidden text-left cursor-pointer"
        >
          <ProductVisual
            imageUrl={product.imageUrl}
            visualKind={product.visualKind}
            title={product.title}
            className="transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2 pointer-events-none">
            <span
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium shadow-xs ${
                product.isNextDay
                  ? 'bg-[#047857] text-white'
                  : 'bg-white/95 text-[#0F172A] border border-[#E2E8F0]'
              }`}
            >
              <span aria-hidden="true">{product.flag}</span>
              <span className="truncate">{product.storeLabel}</span>
            </span>

            {product.discountPct > 0 && (
              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold tabular-nums bg-[#B91C1C] text-white shadow-xs">
                -{product.discountPct}%
              </span>
            )}
          </div>
        </button>

        <div className="pt-4 pb-3">
          <div className="flex items-center justify-between gap-2 text-xs text-[#64748B] mb-1.5">
            <span className="truncate font-semibold text-[#047857]">{product.brand}</span>
            <span className="inline-flex items-center gap-1 tabular-nums shrink-0 text-[#0F172A]">
              <Star className="w-3.5 h-3.5 fill-current text-[#F59E0B]" aria-hidden="true" />
              <span className="font-semibold">{product.rating.toFixed(1)}</span>
              <span className="text-[#64748B]">({product.reviewsCount})</span>
            </span>
          </div>

          <h3 className="text-base font-bold text-[#0F172A] leading-6 tracking-[-0.16px] line-clamp-2 min-h-[3rem]">
            <button
              type="button"
              onClick={() => onOpenProduct?.(product.id)}
              className="text-left hover:text-[#C40074] transition-colors cursor-pointer"
            >
              {product.title}
            </button>
          </h3>

          <div className="mt-2.5 flex items-baseline gap-2 flex-wrap">
            <span className="text-lg font-bold text-[#0F172A] tabular-nums">
              {formatKES(product.priceKES)}
            </span>
            {product.originalPriceKES > product.priceKES && (
              <span className="text-xs text-[#64748B] line-through tabular-nums">
                {formatKES(product.originalPriceKES)}
              </span>
            )}
          </div>

          <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-[#475569]">
            {product.isNextDay ? (
              <Truck className="w-3.5 h-3.5 shrink-0 text-[#047857]" aria-hidden="true" />
            ) : (
              <ShieldCheck className="w-3.5 h-3.5 shrink-0 text-[#047857]" aria-hidden="true" />
            )}
            <span className="truncate">{product.deliverySla}</span>
          </p>
        </div>
      </div>

      <div className="pt-1">
        <button
          type="button"
          onClick={handleAdd}
          aria-label={`Add ${product.title} to cart`}
          className={`w-full py-3 px-6 rounded-full text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors duration-200 cursor-pointer ${
            justAdded
              ? 'bg-[#047857] text-white'
              : 'bg-[#D1007C] hover:bg-[#B30068] text-white'
          }`}
        >
          {justAdded ? (
            <>
              <Check className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Added to Cart</span>
            </>
          ) : (
            <>
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Add to Cart</span>
            </>
          )}
        </button>
      </div>
    </article>
  );
}
