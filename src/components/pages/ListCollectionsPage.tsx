import { ArrowRight, Sparkles } from 'lucide-react';
import { SHOPIFY_COLLECTIONS } from '../../data/marketplaceData';
import type { PageRouteId } from '../../types/marketplace';
import { DecemberSnowfall } from '../DecemberDecor';

interface ListCollectionsPageProps {
  onNavigate: (page: PageRouteId, param?: string) => void;
}

export function ListCollectionsPage({ onNavigate }: ListCollectionsPageProps) {
  return (
    <div className="bg-white pb-16">
      <section className="max-w-[1280px] mx-auto px-4 sm:px-8 pt-6">
        <div className="relative rounded-[20px] overflow-hidden bg-[#064E3B] text-white p-8 sm:p-12">
          <DecemberSnowfall density="subtle" />
          <div className="relative z-10 max-w-2xl space-y-2.5">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#FDE68A]">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              Curated Storefront Collections
            </span>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight">
              Shop by Collection
            </h1>
            <p className="text-sm sm:text-base text-white/88">
              Explore curated local Nairobi next-day collections, holiday gift edits, and
              cross-border electronics in landed Kenyan Shillings.
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-4 sm:px-8 pt-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SHOPIFY_COLLECTIONS.map((col) => (
            <button
              key={col.slug}
              type="button"
              onClick={() => onNavigate('collection', col.slug)}
              className={`group rounded-[18px] overflow-hidden text-left flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1 cursor-pointer ${col.colorBlockClass}`}
            >
              <div className="aspect-[16/10] w-full overflow-hidden">
                <img
                  src={col.imageUrl}
                  alt={col.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                />
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className={`text-[11px] font-semibold uppercase tracking-wider ${col.accentTextClass}`}>
                      {col.kicker}
                    </span>
                    <span className="text-[11px] font-medium opacity-80">{col.itemCountLabel}</span>
                  </div>
                  <h2 className="text-xl font-bold mt-1.5">{col.title}</h2>
                  <p className="text-xs opacity-85 mt-1.5 leading-relaxed">{col.description}</p>
                </div>

                <span className="inline-flex items-center gap-1.5 text-xs font-semibold pt-2 border-t border-white/20">
                  <span>Browse Collection</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
