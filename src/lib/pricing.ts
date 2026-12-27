import type { CartItem, ShippingZoneId } from '@/types/store';
import { SHIPPING_ZONES } from '@/data/products';

export const FREE_SHIPPING_THRESHOLD_DOP = 3500;
export const SUBSCRIPTION_DISCOUNT_RATE = 0.12;

export function formatDop(amount: number): string {
  const rounded = Math.round(amount);
  return `RD$${rounded.toLocaleString('en-US')}`;
}

export function getCostPerServing(priceDop: number, servings: number): number {
  if (servings <= 0) return priceDop;
  return Math.round(priceDop / servings);
}

export interface CartTotals {
  itemCount: number;
  subtotalDop: number;
  stackDiscountRate: number;
  appliedDiscountLabel: string;
  discountDop: number;
  discountedSubtotalDop: number;
  freeShippingUnlocked: boolean;
  remainingForFreeShippingDop: number;
  shippingProgressPct: number;
  nextStackTierHint: string | null;
}

export function calculateCartTotals(items: CartItem[]): CartTotals {
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotalDop = items.reduce(
    (sum, item) => sum + item.unitPriceDop * item.quantity,
    0
  );

  // Stack tier discount applies to the full bag
  const stackDiscountRate = itemCount >= 3 ? 0.15 : itemCount >= 2 ? 0.1 : 0;

  // Per-item rule: each item takes the highest single discount (Stack tier vs. 12% Replenishment)
  const hasSubAdvantage = items.some(
    (item) => item.isSubscription && SUBSCRIPTION_DISCOUNT_RATE > stackDiscountRate
  );

  const discountDop = hasSubAdvantage
    ? items.reduce((sum, item) => {
        const lineTotal = item.unitPriceDop * item.quantity;
        const itemRate = item.isSubscription
          ? Math.max(stackDiscountRate, SUBSCRIPTION_DISCOUNT_RATE)
          : stackDiscountRate;
        return sum + Math.round(lineTotal * itemRate);
      }, 0)
    : Math.round(subtotalDop * stackDiscountRate);

  const discountedSubtotalDop = Math.max(0, subtotalDop - discountDop);
  const freeShippingUnlocked =
    discountedSubtotalDop >= FREE_SHIPPING_THRESHOLD_DOP;
  const remainingForFreeShippingDop = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD_DOP - discountedSubtotalDop
  );
  const shippingProgressPct = Math.min(
    100,
    Math.round((discountedSubtotalDop / FREE_SHIPPING_THRESHOLD_DOP) * 100)
  );

  let appliedDiscountLabel = 'Sin descuento';
  if (stackDiscountRate === 0.15) {
    appliedDiscountLabel = 'Ahorro Stack 3+ (−15 %)';
  } else if (stackDiscountRate === 0.1 && hasSubAdvantage) {
    appliedDiscountLabel = 'Stack (−10 %) + Reposición (−12 %)';
  } else if (stackDiscountRate === 0.1) {
    appliedDiscountLabel = 'Ahorro Stack 2 (−10 %)';
  } else if (hasSubAdvantage) {
    appliedDiscountLabel = 'Reposición 30 días (−12 %)';
  }

  let nextStackTierHint: string | null = null;
  if (itemCount === 0) {
    nextStackTierHint = 'Agrega 2 productos para −10 % o 3 para −15 %.';
  } else if (itemCount === 1) {
    nextStackTierHint = 'Agrega 1 producto más y desbloquea −10 % en tu bolsa.';
  } else if (itemCount === 2) {
    nextStackTierHint = 'Agrega 1 producto más para subir tu ahorro a −15 %.';
  }

  return {
    itemCount,
    subtotalDop,
    stackDiscountRate,
    appliedDiscountLabel,
    discountDop,
    discountedSubtotalDop,
    freeShippingUnlocked,
    remainingForFreeShippingDop,
    shippingProgressPct,
    nextStackTierHint,
  };
}

export function getShippingCostDop(
  zoneId: ShippingZoneId,
  discountedSubtotalDop: number
): number {
  if (discountedSubtotalDop <= 0) return 0;
  if (discountedSubtotalDop >= FREE_SHIPPING_THRESHOLD_DOP) return 0;
  const zone = SHIPPING_ZONES.find((z) => z.id === zoneId);
  return zone ? zone.feeDop : 250;
}
