import { useMemo, useState } from 'react';
import { Check, Link2, Plus, ShieldCheck } from 'lucide-react';
import { CATEGORIES, SAMPLE_ASSISTED_LINKS } from '../data/marketplaceData';
import type { AssistedQuoteResult, CartItem, CategoryId } from '../types/marketplace';
import { calculateLandedQuoteKES, formatKES } from '../utils/marketplace';

interface AssistedPurchaseConsoleProps {
  initialUrl?: string;
  compact?: boolean;
  onAddQuotedItem: (item: CartItem) => void;
}

export function AssistedPurchaseConsole({
  initialUrl = SAMPLE_ASSISTED_LINKS[0].url,
  compact = false,
  onAddQuotedItem,
}: AssistedPurchaseConsoleProps) {
  const [url, setUrl] = useState(initialUrl);
  const [sourcePrice, setSourcePrice] = useState<string>('189');
  const [weightKg, setWeightKg] = useState<string>('0.6');
  const [category, setCategory] = useState<Exclude<CategoryId, 'all'>>('electronics');
  const [addedFeedback, setAddedFeedback] = useState(false);

  const quote: AssistedQuoteResult = useMemo(() => {
    return calculateLandedQuoteKES({
      url,
      sourcePrice: parseFloat(sourcePrice) || 0,
      weightKg: parseFloat(weightKg) || 0.5,
      category,
    });
  }, [url, sourcePrice, weightKg, category]);

  const handleSelectSample = (sample: (typeof SAMPLE_ASSISTED_LINKS)[number]) => {
    setUrl(sample.url);
    setSourcePrice(String(sample.price));
    setWeightKg(String(sample.weightKg));
    setCategory(sample.category);
  };

  const handleAddQuoted = () => {
    if (!quote.isValid || quote.totalLandedKES <= 0) return;
    onAddQuotedItem({
      id: `assisted-${Date.now()}`,
      title: `${quote.estimatedTitle} (${quote.detectedStore})`,
      storeLabel: `${quote.detectedStore} · Assisted`,
      flag: quote.flag,
      origin: quote.origin,
      priceKES: quote.totalLandedKES,
      deliverySla: `Ships from ${quote.origin} • Customs included (${quote.deliveryWindow})`,
      quantity: 1,
      isAssistedQuote: true,
      sourceUrl: url,
    });
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1400);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="text-xs font-medium text-[#475569] mr-1">Try a link:</span>
        {SAMPLE_ASSISTED_LINKS.map((sample) => (
          <button
            key={sample.url}
            type="button"
            onClick={() => handleSelectSample(sample)}
            className={`px-3 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer ${
              url === sample.url
                ? 'bg-[#047857] text-white'
                : 'bg-[#F1F5F9] text-[#0F172A] hover:bg-[#E2E8F0]'
            }`}
          >
            {sample.label}
          </button>
        ))}
      </div>

      <div className={`grid grid-cols-1 ${compact ? 'lg:grid-cols-12' : 'md:grid-cols-12'} gap-3`}>
        <div className={compact ? 'lg:col-span-6' : 'md:col-span-6'}>
          <label htmlFor="assisted-url-input" className="block text-xs font-medium text-[#0F172A] mb-1">
            Product URL (Amazon, Walmart, SHEIN, eBay, UK, 1688, UAE)
          </label>
          <div className="relative">
            <Link2 className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
            <input
              id="assisted-url-input"
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://www.amazon.com/dp/..."
              className="w-full h-11 pl-9 pr-3 rounded-[10px] border border-[#CBD5E1] bg-white text-sm text-[#0F172A] focus:outline-none focus:border-[#047857]"
            />
          </div>
        </div>

        <div className={compact ? 'lg:col-span-2' : 'md:col-span-2'}>
          <label htmlFor="assisted-price-input" className="block text-xs font-medium text-[#0F172A] mb-1">
            Price ({quote.currency})
          </label>
          <input
            id="assisted-price-input"
            type="number"
            min="1"
            step="any"
            value={sourcePrice}
            onChange={(e) => setSourcePrice(e.target.value)}
            className="w-full h-11 px-3 rounded-[10px] border border-[#CBD5E1] bg-white text-sm text-[#0F172A] tabular-nums focus:outline-none focus:border-[#047857]"
          />
        </div>

        <div className={compact ? 'lg:col-span-2' : 'md:col-span-2'}>
          <label htmlFor="assisted-weight-input" className="block text-xs font-medium text-[#0F172A] mb-1">
            Est. Weight (kg)
          </label>
          <input
            id="assisted-weight-input"
            type="number"
            min="0.2"
            step="0.2"
            value={weightKg}
            onChange={(e) => setWeightKg(e.target.value)}
            className="w-full h-11 px-3 rounded-[10px] border border-[#CBD5E1] bg-white text-sm text-[#0F172A] tabular-nums focus:outline-none focus:border-[#047857]"
          />
        </div>

        <div className={compact ? 'lg:col-span-2' : 'md:col-span-2'}>
          <label htmlFor="assisted-cat-select" className="block text-xs font-medium text-[#0F172A] mb-1">
            Category
          </label>
          <select
            id="assisted-cat-select"
            value={category}
            onChange={(e) => setCategory(e.target.value as Exclude<CategoryId, 'all'>)}
            className="w-full h-11 px-2.5 rounded-[10px] border border-[#CBD5E1] bg-white text-sm text-[#0F172A] focus:outline-none focus:border-[#047857]"
          >
            {CATEGORIES.map((c) => (
              <option key={c.id} value={c.id}>
                {c.shortName}
              </option>
            ))}
          </select>
        </div>
      </div>

      {!quote.isValid ? (
        <div className="p-3.5 rounded-[12px] bg-[#FEF2F2] border border-[#B91C1C]/30 text-xs font-medium text-[#991B1B]">
          {quote.error}
        </div>
      ) : (
        <div
          className="rounded-[14px] border border-[#E2E8F0] bg-[#F8FAFC] p-5"
          data-testid="assisted-quote-breakdown"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E2E8F0]">
            <div className="flex items-center gap-2">
              <span className="text-base" aria-hidden="true">{quote.flag}</span>
              <div>
                <p className="text-sm font-bold text-[#0F172A]">
                  {quote.detectedStore} · {quote.estimatedTitle}
                </p>
                <p className="text-xs text-[#475569]">
                  Delivered to Nairobi in {quote.deliveryWindow} · GoShipping cleared
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#064E3B] text-white text-xs font-medium">
              <ShieldCheck className="w-3.5 h-3.5 text-[#34D399]" aria-hidden="true" />
              All-In Landed Price
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 py-3.5 text-xs">
            <div>
              <span className="text-[#475569] block">Item ({quote.currency} {quote.sourcePrice})</span>
              <span className="font-bold text-[#0F172A] tabular-nums">
                {formatKES(quote.itemKES)}
              </span>
            </div>
            <div>
              <span className="text-[#475569] block">Air Freight ({quote.weightKg} kg)</span>
              <span className="font-bold text-[#0F172A] tabular-nums">
                {formatKES(quote.freightKES)}
              </span>
            </div>
            <div>
              <span className="text-[#475569] block">Customs &amp; VAT</span>
              <span className="font-bold text-[#0F172A] tabular-nums">
                {formatKES(quote.customsVatKES)}
              </span>
            </div>
            <div>
              <span className="text-[#475569] block">Procurement Fee</span>
              <span className="font-bold text-[#0F172A] tabular-nums">
                {formatKES(quote.serviceFeeKES)}
              </span>
            </div>
          </div>

          <div className="pt-3 border-t border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="text-xs text-[#475569] block">Guaranteed Landed Total (Payable via M-Pesa)</span>
              <span
                className="text-xl font-bold text-[#047857] tabular-nums"
                data-testid="assisted-quote-total"
              >
                {formatKES(quote.totalLandedKES)}
              </span>
            </div>

            <button
              type="button"
              onClick={handleAddQuoted}
              className={`px-7 py-3 rounded-full text-xs font-medium inline-flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                addedFeedback
                  ? 'bg-[#047857] text-white'
                  : 'bg-[#D1007C] hover:bg-[#B30068] text-white'
              }`}
            >
              {addedFeedback ? (
                <>
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Added Quote to Cart</span>
                </>
              ) : (
                <>
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Add Quoted Item to Cart</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
