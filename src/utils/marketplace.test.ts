import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateCartTotals,
  calculateCheckoutSummary,
  calculateLandedQuoteKES,
  filterProducts,
  filterProductsByCollection,
  formatKES,
  getNextTestimonialIndex,
  normalizePageRoute,
  parseAppRoute,
  parseProductUrl,
  sortProducts,
} from './marketplace';
import { PRODUCTS } from '../data/marketplaceData';

test('formatKES formats integer Kenyan Shillings cleanly', () => {
  assert.equal(formatKES(41800), 'KES 41,800');
  assert.equal(formatKES(0), 'KES 0');
});

test('parseProductUrl detects UK, US, China, and Dubai marketplaces accurately', () => {
  const uk = parseProductUrl('https://www.amazon.co.uk/dp/B09G9FPHY6');
  assert.equal(uk.isValid, true);
  assert.equal(uk.origin, 'UK');
  assert.equal(uk.currency, 'GBP');

  const cn = parseProductUrl('https://detail.1688.com/offer/7419204451.html');
  assert.equal(cn.isValid, true);
  assert.equal(cn.origin, 'CN');
  assert.equal(cn.currency, 'CNY');

  const ae = parseProductUrl('https://www.amazon.ae/dp/B0DF82311');
  assert.equal(ae.isValid, true);
  assert.equal(ae.origin, 'AE');
  assert.equal(ae.currency, 'AED');

  const empty = parseProductUrl('   ');
  assert.equal(empty.isValid, false);
});

test('calculateLandedQuoteKES computes total landed KES with freight and customs', () => {
  const quote = calculateLandedQuoteKES({
    url: 'https://www.amazon.com/dp/B0CHWRXH8B',
    sourcePrice: 100,
    weightKg: 1,
    category: 'electronics',
  });

  assert.equal(quote.isValid, true);
  assert.equal(quote.itemKES, 12950);
  assert.equal(quote.freightKES, 1950);
  assert.equal(quote.customsVatKES, 2072);
  assert.equal(quote.serviceFeeKES, 518);
  assert.equal(quote.totalLandedKES, 12950 + 1950 + 2072 + 518);
});

test('filterProducts filters by store, next-day SLA, price ceiling, and query', () => {
  const localOnly = filterProducts(PRODUCTS, {
    store: 'KE',
    category: 'all',
    query: '',
  });
  assert.ok(localOnly.length >= 3);
  assert.ok(localOnly.every((p) => p.origin === 'KE'));

  const under5k = filterProducts(PRODUCTS, {
    store: 'ALL',
    category: 'all',
    query: '',
    maxPriceKES: 5000,
  });
  assert.ok(under5k.length >= 2);
  assert.ok(under5k.every((p) => p.priceKES <= 5000));

  const queryMatch = filterProducts(PRODUCTS, {
    store: 'ALL',
    category: 'all',
    query: 'Sony',
  });
  assert.equal(queryMatch.length, 1);
  assert.equal(queryMatch[0].id, 'sb-01');
});

test('calculateCartTotals aggregates item count, KES subtotal, and savings', () => {
  const totals = calculateCartTotals([
    {
      id: '1',
      title: 'Local Espresso',
      storeLabel: 'Salibay Local',
      flag: '🇰🇪',
      origin: 'KE',
      priceKES: 24900,
      originalPriceKES: 29500,
      deliverySla: 'Next-day delivery',
      quantity: 2,
    },
    {
      id: '2',
      title: 'US Headphones',
      storeLabel: 'Amazon US',
      flag: '🇺🇸',
      origin: 'US',
      priceKES: 41800,
      originalPriceKES: 51500,
      deliverySla: 'Ships from US',
      quantity: 1,
    },
  ]);

  assert.equal(totals.totalCount, 3);
  assert.equal(totals.subtotalKES, 24900 * 2 + 41800);
  assert.equal(totals.totalSavingsKES, (29500 - 24900) * 2 + (51500 - 41800));
  assert.equal(totals.localCount, 2);
  assert.equal(totals.globalCount, 1);
});

test('getNextTestimonialIndex wraps forward and backward cleanly', () => {
  assert.equal(getNextTestimonialIndex(0, 1, 4), 1);
  assert.equal(getNextTestimonialIndex(3, 1, 4), 0);
  assert.equal(getNextTestimonialIndex(0, -1, 4), 3);
  assert.equal(getNextTestimonialIndex(2, -1, 4), 1);
});

test('parseAppRoute handles Shopify dynamic and static routes cleanly', () => {
  assert.deepEqual(parseAppRoute('#/product/sb-03'), { page: 'product', param: 'sb-03' });
  assert.deepEqual(parseAppRoute('#/collection/electronics'), {
    page: 'collection',
    param: 'electronics',
  });
  assert.deepEqual(parseAppRoute('#/collections'), { page: 'collections', param: undefined });
  assert.deepEqual(parseAppRoute('#/checkout'), { page: 'checkout', param: undefined });
  assert.deepEqual(parseAppRoute('#/journal/kenya-december-import-customs-guide'), {
    page: 'journal',
    param: 'kenya-december-import-customs-guide',
  });
  assert.deepEqual(parseAppRoute('#/nonexistent-path'), {
    page: 'not-found',
    param: 'nonexistent-path',
  });
  assert.equal(normalizePageRoute('#/catalog'), 'catalog');
  assert.equal(normalizePageRoute(''), 'home');
});

test('sortProducts orders by ascending/descending KES price and savings', () => {
  const byPrice = sortProducts(PRODUCTS, 'price-asc');
  for (let i = 1; i < byPrice.length; i++) {
    assert.ok(byPrice[i].priceKES >= byPrice[i - 1].priceKES);
  }

  const byPriceDesc = sortProducts(PRODUCTS, 'price-desc');
  for (let i = 1; i < byPriceDesc.length; i++) {
    assert.ok(byPriceDesc[i].priceKES <= byPriceDesc[i - 1].priceKES);
  }

  const bySavings = sortProducts(PRODUCTS, 'savings');
  for (let i = 1; i < bySavings.length; i++) {
    assert.ok(bySavings[i].discountPct <= bySavings[i - 1].discountPct);
  }
});

test('filterProductsByCollection filters by Shopify collection slug', () => {
  const under5k = filterProductsByCollection(PRODUCTS, 'under-5000');
  assert.ok(under5k.length >= 2);
  assert.ok(under5k.every((p) => p.priceKES <= 5000));

  const nextDay = filterProductsByCollection(PRODUCTS, 'next-day');
  assert.ok(nextDay.every((p) => p.isNextDay));

  const electronics = filterProductsByCollection(PRODUCTS, 'electronics');
  assert.ok(electronics.every((p) => p.category === 'electronics'));
});

test('calculateCheckoutSummary applies SALIBAYDEC holiday discount and free Nairobi shipping threshold', () => {
  const withDiscountAndFreeShip = calculateCheckoutSummary({
    subtotalKES: 25000,
    promoCode: 'SALIBAYDEC',
    baseShippingKES: 350,
    freeThresholdKES: 15000,
  });

  assert.equal(withDiscountAndFreeShip.promoApplied, true);
  assert.equal(withDiscountAndFreeShip.discountKES, 2500);
  assert.equal(withDiscountAndFreeShip.freeShippingUnlocked, true);
  assert.equal(withDiscountAndFreeShip.shippingKES, 0);
  assert.equal(withDiscountAndFreeShip.totalKES, 22500);

  const belowFreeShip = calculateCheckoutSummary({
    subtotalKES: 4650,
    promoCode: '',
    baseShippingKES: 350,
    freeThresholdKES: 15000,
  });

  assert.equal(belowFreeShip.promoApplied, false);
  assert.equal(belowFreeShip.shippingKES, 350);
  assert.equal(belowFreeShip.totalKES, 5000);
});
