import { getCostPerServing } from '@/lib/pricing';
import type { Product, ProductVariant } from '@/types/store';

/**
 * Computes real mathematical volume savings percentage per serving compared to
 * the product's base (smallest) variant. Returns null if savings < 5%.
 */
export function getVolumeSavingsPct(
  product: Product,
  activeVariant: ProductVariant
): number | null {
  const baseVariant = product.variants[0];
  if (!baseVariant || baseVariant.id === activeVariant.id) return null;

  const baseCost = getCostPerServing(baseVariant.priceDop, baseVariant.servings);
  const activeCost = getCostPerServing(
    activeVariant.priceDop,
    activeVariant.servings
  );

  if (baseCost <= 0 || activeCost >= baseCost) return null;

  const pct = Math.round((1 - activeCost / baseCost) * 100);
  return pct >= 5 ? pct : null;
}

/**
 * Returns the visual scale factor (anchored at bottom center) representing
 * container volume across size variants: 0.93 / 1.0 / 1.06.
 */
export function getVariantScale(
  variantIdx: number,
  totalVariants: number
): number {
  if (totalVariants <= 1) return 1;
  if (totalVariants === 2) {
    return variantIdx === 0 ? 0.93 : 1.06;
  }
  if (variantIdx <= 0) return 0.93;
  if (variantIdx >= totalVariants - 1) return 1.06;
  return 1;
}

/**
 * Formats serving count and adds approximate duration in months when >= 60 servings.
 */
export function formatServingsLabel(servings: number): string {
  if (servings >= 60) {
    const months = Math.round(servings / 30);
    return `${servings} servicios · ${months} meses`;
  }
  return `${servings} servicios`;
}

export interface BestValueResult {
  product: Product;
  costPerServing: number;
}

/**
 * Finds the product with the lowest base cost per serving in a comparison set.
 */
export function getBestValueProduct(
  products: Product[]
): BestValueResult | null {
  if (products.length === 0) return null;

  let best: BestValueResult | null = null;
  for (const product of products) {
    const baseVariant = product.variants[0];
    if (!baseVariant) continue;
    const cost = getCostPerServing(baseVariant.priceDop, baseVariant.servings);
    if (!best || cost < best.costPerServing) {
      best = { product, costPerServing: cost };
    }
  }
  return best;
}
