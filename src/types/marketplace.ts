export type PageRouteId =
  | 'home'
  | 'catalog'
  | 'collections'
  | 'collection'
  | 'product'
  | 'cart'
  | 'checkout'
  | 'search'
  | 'account'
  | 'journal'
  | 'policies'
  | 'not-found'
  | 'hubs'
  | 'december-deals'
  | 'assisted-purchase'
  | 'track';

export interface ParsedRoute {
  page: PageRouteId;
  param?: string;
}

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'savings' | 'rating';

export type StoreOrigin = 'ALL' | 'KE' | 'US' | 'UK' | 'CN' | 'AE';

export type CategoryId =
  | 'all'
  | 'electronics'
  | 'beauty'
  | 'fashion'
  | 'home'
  | 'auto'
  | 'baby'
  | 'tools';

export type CurrencyCode = 'USD' | 'GBP' | 'CNY' | 'AED';

export type SearchMode = 'catalog' | 'url';

export type UtilityModalType =
  | null
  | 'track'
  | 'quote'
  | 'locker'
  | 'vendor'
  | 'rider'
  | 'whatsapp'
  | 'expanding'
  | 'account'
  | 'assisted';

export type ProductVisualKind =
  | 'headphones'
  | 'skincare'
  | 'espresso'
  | 'sneakers'
  | 'dashcam'
  | 'drill'
  | 'stroller'
  | 'airfryer'
  | 'watch'
  | 'tote';

export interface ProductSwatch {
  name: string;
  hex: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductReview {
  id: string;
  author: string;
  city: string;
  rating: number;
  date: string;
  title: string;
  body: string;
  verified: boolean;
}

export interface Product {
  id: string;
  title: string;
  brand: string;
  sku?: string;
  category: Exclude<CategoryId, 'all'>;
  origin: Exclude<StoreOrigin, 'ALL'>;
  storeLabel: string;
  flag: string;
  priceKES: number;
  originalPriceKES: number;
  discountPct: number;
  rating: number;
  reviewsCount: number;
  deliverySla: string;
  isNextDay: boolean;
  customsIncluded: boolean;
  imageUrl?: string;
  galleryImages?: string[];
  visualKind: ProductVisualKind;
  featuredDeal?: boolean;
  stockRemaining?: number;
  stockTotal?: number;
  description?: string;
  swatches?: ProductSwatch[];
  optionsLabel?: string;
  options?: string[];
  specs?: ProductSpec[];
  reviews?: ProductReview[];
}

export interface CartItem {
  id: string;
  productId?: string;
  variantLabel?: string;
  title: string;
  storeLabel: string;
  flag: string;
  origin: Exclude<StoreOrigin, 'ALL'>;
  priceKES: number;
  originalPriceKES?: number;
  deliverySla: string;
  quantity: number;
  imageUrl?: string;
  visualKind?: ProductVisualKind;
  isAssistedQuote?: boolean;
  sourceUrl?: string;
}

export interface CollectionDef {
  slug: string;
  title: string;
  kicker: string;
  description: string;
  itemCountLabel: string;
  colorBlockClass: string;
  accentTextClass: string;
  imageUrl: string;
}

export interface ShippingZoneDef {
  id: string;
  name: string;
  eta: string;
  baseFeeKES: number;
  freeThresholdKES: number | null;
}

export interface CustomerOrderRecord {
  orderId: string;
  date: string;
  status: string;
  paymentMethod: string;
  city: string;
  totalKES: number;
  itemsCount: number;
  summary: string;
  trackingId: string;
}

export interface JournalArticle {
  id: string;
  slug: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
  title: string;
  excerpt: string;
  imageUrl: string;
  accentClass: string;
  body: string[];
  relatedCollectionSlug: string;
}

export interface CategoryDef {
  id: Exclude<CategoryId, 'all'>;
  name: string;
  shortName: string;
  itemCountLabel: string;
  subcategories: string[];
  featuredStore: string;
}

export interface StoreDef {
  id: Exclude<StoreOrigin, 'ALL'>;
  name: string;
  shortName: string;
  flag: string;
  marketplaces: string[];
  deliveryWindow: string;
  badgeText: string;
}

export interface AssistedQuoteResult {
  isValid: boolean;
  error?: string;
  detectedStore: string;
  origin: Exclude<StoreOrigin, 'ALL'>;
  flag: string;
  currency: CurrencyCode;
  sourcePrice: number;
  weightKg: number;
  itemKES: number;
  freightKES: number;
  customsVatKES: number;
  serviceFeeKES: number;
  totalLandedKES: number;
  deliveryWindow: string;
  estimatedTitle: string;
}

export interface TrackingMilestone {
  label: string;
  location: string;
  timestamp: string;
  completed: boolean;
  current?: boolean;
}

export interface TrackingOrder {
  orderId: string;
  itemSummary: string;
  originFlag: string;
  originLabel: string;
  status: string;
  eta: string;
  customsRef: string;
  milestones: TrackingMilestone[];
}
