import type {
  AssistedQuoteResult,
  CartItem,
  CategoryId,
  CurrencyCode,
  PageRouteId,
  ParsedRoute,
  Product,
  SortOption,
  StoreOrigin,
} from '../types/marketplace';

const CURRENCY_RATES_TO_KES: Record<CurrencyCode, number> = {
  USD: 129.5,
  GBP: 164.0,
  CNY: 18.0,
  AED: 35.25,
};

const FREIGHT_PER_KG_KES: Record<Exclude<StoreOrigin, 'ALL' | 'KE'>, number> = {
  US: 1950,
  UK: 1850,
  CN: 1650,
  AE: 1450,
};

const DUTY_RATE_BY_CATEGORY: Record<Exclude<CategoryId, 'all'>, number> = {
  electronics: 0.16,
  beauty: 0.18,
  fashion: 0.22,
  home: 0.18,
  auto: 0.2,
  baby: 0.15,
  tools: 0.16,
};

export const VALID_PAGE_ROUTES: PageRouteId[] = [
  'home',
  'catalog',
  'collections',
  'collection',
  'product',
  'cart',
  'checkout',
  'search',
  'account',
  'journal',
  'policies',
  'not-found',
  'hubs',
  'december-deals',
  'assisted-purchase',
  'track',
];

export function normalizePageRoute(hashOrSlug: string): PageRouteId {
  return parseAppRoute(hashOrSlug).page;
}

export function parseAppRoute(hashOrSlug: string): ParsedRoute {
  const cleaned = hashOrSlug.replace(/^#\/?/, '').replace(/^\/+/, '').trim().toLowerCase();
  if (!cleaned) return { page: 'home' };

  const [segment, ...rest] = cleaned.split('/');
  const param = rest.join('/') || undefined;

  if (segment === 'product') {
    return { page: 'product', param: param ?? 'sb-01' };
  }
  if (segment === 'collection') {
    return { page: 'collection', param: param ?? 'all' };
  }
  if (segment === 'journal' || segment === 'blog') {
    return { page: 'journal', param };
  }
  if (segment === '404') {
    return { page: 'not-found' };
  }

  if ((VALID_PAGE_ROUTES as string[]).includes(segment)) {
    return { page: segment as PageRouteId, param };
  }

  return { page: 'not-found', param: cleaned };
}

export function sortProducts(products: Product[], sortBy: SortOption): Product[] {
  if (sortBy === 'featured') return products;
  const copy = [...products];
  if (sortBy === 'price-asc') {
    return copy.sort((a, b) => a.priceKES - b.priceKES);
  }
  if (sortBy === 'price-desc') {
    return copy.sort((a, b) => b.priceKES - a.priceKES);
  }
  if (sortBy === 'savings') {
    return copy.sort((a, b) => b.discountPct - a.discountPct);
  }
  if (sortBy === 'rating') {
    return copy.sort((a, b) => b.rating - a.rating);
  }
  return copy;
}

export function filterProductsByCollection(products: Product[], slug: string): Product[] {
  const s = slug.trim().toLowerCase();
  if (!s || s === 'all') return products;
  if (s === 'next-day') return products.filter((p) => p.isNextDay);
  if (s === 'under-5000') return products.filter((p) => p.priceKES <= 5000);
  if (s === 'december-gifts') return products.filter((p) => p.discountPct >= 16);
  if (s === 'global-express') return products.filter((p) => p.origin !== 'KE');
  return products.filter((p) => p.category === s);
}

export interface CheckoutSummaryInput {
  subtotalKES: number;
  promoCode: string;
  baseShippingKES: number;
  freeThresholdKES: number | null;
}

export interface CheckoutSummaryResult {
  subtotalKES: number;
  promoApplied: boolean;
  promoLabel?: string;
  discountKES: number;
  shippingKES: number;
  freeShippingUnlocked: boolean;
  totalKES: number;
}

export function calculateCheckoutSummary(input: CheckoutSummaryInput): CheckoutSummaryResult {
  const cleanSubtotal = Math.max(0, Math.round(input.subtotalKES));
  const code = input.promoCode.trim().toUpperCase();
  const isDecCode = code === 'SALIBAYDEC' || code === 'DEC2026';

  const discountKES =
    isDecCode && cleanSubtotal > 0 ? Math.min(6000, Math.round(cleanSubtotal * 0.1)) : 0;

  const afterDiscount = Math.max(0, cleanSubtotal - discountKES);
  const freeShippingUnlocked =
    cleanSubtotal > 0 &&
    input.freeThresholdKES !== null &&
    afterDiscount >= input.freeThresholdKES;

  const shippingKES =
    cleanSubtotal === 0 ? 0 : freeShippingUnlocked ? 0 : Math.max(0, input.baseShippingKES);

  return {
    subtotalKES: cleanSubtotal,
    promoApplied: discountKES > 0,
    promoLabel: discountKES > 0 ? `${code} (10% Holiday Off)` : undefined,
    discountKES,
    shippingKES,
    freeShippingUnlocked,
    totalKES: afterDiscount + shippingKES,
  };
}

export function formatKES(amount: number): string {
  const rounded = Math.round(amount);
  return `KES ${rounded.toLocaleString('en-KE')}`;
}

export interface ParsedUrlInfo {
  isValid: boolean;
  error?: string;
  detectedStore: string;
  origin: Exclude<StoreOrigin, 'ALL' | 'KE'>;
  flag: string;
  currency: CurrencyCode;
  deliveryWindow: string;
  estimatedTitle: string;
}

export function parseProductUrl(rawUrl: string): ParsedUrlInfo {
  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return {
      isValid: false,
      error: 'Paste a product URL from Amazon, Walmart, SHEIN, eBay, 1688, or Amazon UAE.',
      detectedStore: 'Global Store',
      origin: 'US',
      flag: '🇺🇸',
      currency: 'USD',
      deliveryWindow: '7–10 business days',
      estimatedTitle: 'Global Store Item',
    };
  }

  let normalized = trimmed;
  if (!/^https?:\/\//i.test(normalized)) {
    normalized = `https://${normalized}`;
  }

  let parsed: URL;
  try {
    parsed = new URL(normalized);
  } catch {
    return {
      isValid: false,
      error: 'Enter a valid product link (e.g. https://www.amazon.com/dp/...).',
      detectedStore: 'Global Store',
      origin: 'US',
      flag: '🇺🇸',
      currency: 'USD',
      deliveryWindow: '7–10 business days',
      estimatedTitle: 'Global Store Item',
    };
  }

  const host = parsed.hostname.toLowerCase();
  if (!host.includes('.')) {
    return {
      isValid: false,
      error: 'Link must include a valid store domain (e.g. amazon.com, amazon.co.uk, shein.com).',
      detectedStore: 'Global Store',
      origin: 'US',
      flag: '🇺🇸',
      currency: 'USD',
      deliveryWindow: '7–10 business days',
      estimatedTitle: 'Global Store Item',
    };
  }

  if (host.includes('amazon.co.uk') || host.includes('boots.com') || host.includes('argos.co.uk')) {
    return {
      isValid: true,
      detectedStore: host.includes('boots') ? 'Boots UK' : host.includes('argos') ? 'Argos UK' : 'Amazon UK',
      origin: 'UK',
      flag: '🇬🇧',
      currency: 'GBP',
      deliveryWindow: '6–9 business days',
      estimatedTitle: deriveTitleFromPath(parsed.pathname, 'UK Verified Import'),
    };
  }

  if (host.includes('1688.com') || host.includes('taobao.com') || host.includes('tmall.com')) {
    return {
      isValid: true,
      detectedStore: host.includes('1688') ? '1688 China' : 'Taobao China',
      origin: 'CN',
      flag: '🇨🇳',
      currency: 'CNY',
      deliveryWindow: '9–14 business days',
      estimatedTitle: deriveTitleFromPath(parsed.pathname, 'China Direct Import'),
    };
  }

  if (host.includes('amazon.ae') || host.includes('noon.com')) {
    return {
      isValid: true,
      detectedStore: host.includes('noon') ? 'Noon Dubai' : 'Amazon UAE',
      origin: 'AE',
      flag: '🇦🇪',
      currency: 'AED',
      deliveryWindow: '5–8 business days',
      estimatedTitle: deriveTitleFromPath(parsed.pathname, 'Dubai Express Import'),
    };
  }

  if (host.includes('walmart.com')) {
    return {
      isValid: true,
      detectedStore: 'Walmart US',
      origin: 'US',
      flag: '🇺🇸',
      currency: 'USD',
      deliveryWindow: '7–10 business days',
      estimatedTitle: deriveTitleFromPath(parsed.pathname, 'Walmart US Import'),
    };
  }

  if (host.includes('shein.')) {
    return {
      isValid: true,
      detectedStore: 'SHEIN US',
      origin: 'US',
      flag: '🇺🇸',
      currency: 'USD',
      deliveryWindow: '7–10 business days',
      estimatedTitle: deriveTitleFromPath(parsed.pathname, 'SHEIN US Style Drop'),
    };
  }

  if (host.includes('ebay.')) {
    return {
      isValid: true,
      detectedStore: 'eBay US',
      origin: 'US',
      flag: '🇺🇸',
      currency: 'USD',
      deliveryWindow: '7–10 business days',
      estimatedTitle: deriveTitleFromPath(parsed.pathname, 'eBay Verified Import'),
    };
  }

  return {
    isValid: true,
    detectedStore: host.includes('amazon.com') ? 'Amazon US' : parsed.hostname.replace(/^www\./, ''),
    origin: 'US',
    flag: '🇺🇸',
    currency: 'USD',
    deliveryWindow: '7–10 business days',
    estimatedTitle: deriveTitleFromPath(parsed.pathname, 'Amazon US Assisted Purchase'),
  };
}

function deriveTitleFromPath(pathname: string, fallback: string): string {
  const segments = pathname
    .split('/')
    .filter((s) => s.length > 3 && !s.startsWith('dp') && !s.startsWith('offer') && !/^[A-Z0-9]{8,}$/.test(s));

  if (segments.length === 0) return fallback;
  const candidate = segments[0]
    .replace(/\.html?$/i, '')
    .replace(/[-_]+/g, ' ')
    .replace(/\bp \d+$/i, '')
    .trim();

  if (candidate.length < 4) return fallback;
  return candidate
    .split(' ')
    .slice(0, 6)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

export interface QuoteInput {
  url: string;
  sourcePrice: number;
  weightKg: number;
  category: Exclude<CategoryId, 'all'>;
}

export function calculateLandedQuoteKES(input: QuoteInput): AssistedQuoteResult {
  const parsed = parseProductUrl(input.url);
  if (!parsed.isValid) {
    return {
      ...parsed,
      sourcePrice: input.sourcePrice,
      weightKg: input.weightKg,
      itemKES: 0,
      freightKES: 0,
      customsVatKES: 0,
      serviceFeeKES: 0,
      totalLandedKES: 0,
    };
  }

  if (!Number.isFinite(input.sourcePrice) || input.sourcePrice <= 0) {
    return {
      ...parsed,
      isValid: false,
      error: 'Enter a valid product price greater than 0.',
      sourcePrice: input.sourcePrice,
      weightKg: input.weightKg,
      itemKES: 0,
      freightKES: 0,
      customsVatKES: 0,
      serviceFeeKES: 0,
      totalLandedKES: 0,
    };
  }

  const safeWeight = Math.max(0.2, Math.min(50, Number.isFinite(input.weightKg) ? input.weightKg : 1));
  const fxRate = CURRENCY_RATES_TO_KES[parsed.currency];
  const itemKES = Math.round(input.sourcePrice * fxRate);
  const freightKES = Math.round(safeWeight * FREIGHT_PER_KG_KES[parsed.origin]);
  const dutyRate = DUTY_RATE_BY_CATEGORY[input.category] ?? 0.18;
  const customsVatKES = Math.round(itemKES * dutyRate);
  const serviceFeeKES = Math.max(450, Math.round(itemKES * 0.04));
  const totalLandedKES = itemKES + freightKES + customsVatKES + serviceFeeKES;

  return {
    ...parsed,
    sourcePrice: input.sourcePrice,
    weightKg: safeWeight,
    itemKES,
    freightKES,
    customsVatKES,
    serviceFeeKES,
    totalLandedKES,
  };
}

export interface ProductFilterCriteria {
  store: StoreOrigin;
  category: CategoryId;
  query: string;
  maxPriceKES?: number | null;
  nextDayOnly?: boolean;
}

export function filterProducts(products: Product[], criteria: ProductFilterCriteria): Product[] {
  const normalizedQuery = criteria.query.trim().toLowerCase();

  return products.filter((item) => {
    if (criteria.store !== 'ALL' && item.origin !== criteria.store) {
      return false;
    }
    if (criteria.category !== 'all' && item.category !== criteria.category) {
      return false;
    }
    if (criteria.nextDayOnly && !item.isNextDay) {
      return false;
    }
    if (criteria.maxPriceKES && item.priceKES > criteria.maxPriceKES) {
      return false;
    }
    if (normalizedQuery) {
      const haystack = `${item.title} ${item.brand} ${item.storeLabel} ${item.category}`.toLowerCase();
      if (!haystack.includes(normalizedQuery)) {
        return false;
      }
    }
    return true;
  });
}

export function calculateCartTotals(items: CartItem[]) {
  return items.reduce(
    (acc, item) => {
      const qty = Math.max(1, item.quantity);
      const lineTotal = item.priceKES * qty;
      const lineSavings =
        item.originalPriceKES && item.originalPriceKES > item.priceKES
          ? (item.originalPriceKES - item.priceKES) * qty
          : 0;
      return {
        totalCount: acc.totalCount + qty,
        subtotalKES: acc.subtotalKES + lineTotal,
        totalSavingsKES: acc.totalSavingsKES + lineSavings,
        localCount: acc.localCount + (item.origin === 'KE' ? qty : 0),
        globalCount: acc.globalCount + (item.origin !== 'KE' ? qty : 0),
      };
    },
    { totalCount: 0, subtotalKES: 0, totalSavingsKES: 0, localCount: 0, globalCount: 0 }
  );
}

export function getNextTestimonialIndex(
  currentIndex: number,
  direction: -1 | 1,
  totalCount: number
): number {
  if (totalCount <= 0) return 0;
  return (currentIndex + direction + totalCount) % totalCount;
}
