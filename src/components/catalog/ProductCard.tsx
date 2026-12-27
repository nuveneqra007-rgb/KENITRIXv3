'use client';

import Link from 'next/link';
import { Check, Plus, Scale } from 'lucide-react';
import { useState } from 'react';
import { ProductImage } from '@/components/ui/ProductImage';
import { useStore } from '@/context/StoreContext';
import { formatDop, getCostPerServing } from '@/lib/pricing';
import type { Product } from '@/types/store';

interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

export function ProductCard({ product, priority = false }: ProductCardProps) {
  const { addToCart, compareIds, toggleCompare } = useStore();
  const [variantIdx, setVariantIdx] = useState(0);
  const activeVariant = product.variants[variantIdx] ?? product.variants[0]!;
  const costPerServing = getCostPerServing(
    activeVariant.priceDop,
    activeVariant.servings
  );
  const isCompared = compareIds.includes(product.id);

  return (
    <article className="kx-card-interactive group flex flex-col overflow-hidden rounded-[4px] border border-[#DDD8CE] bg-white">
      {/* Product Stage — Calibrated stone tint, zero nested panel box */}
      <div
        className="relative flex aspect-[4/3.6] items-center justify-center overflow-hidden p-6"
        style={{ backgroundColor: product.colorProfile.tint }}
      >
        <Link
          href={`/producto/${product.slug}`}
          className="flex h-full w-full items-center justify-center"
          aria-label={`Ver ficha clínica de ${product.name}`}
        >
          <ProductImage
            src={product.cutoutImage ?? product.image}
            alt={product.name}
            fallbackLabel={product.shortName}
            priority={priority}
            className="h-full w-full"
            imgClassName="kx-product-zoom max-h-[210px] drop-shadow-[0_14px_20px_rgba(18,18,17,0.14)]"
          />
        </Link>

        {/* Quiet Top-Right Compare Toggle */}
        <button
          type="button"
          onClick={() => toggleCompare(product.id)}
          aria-pressed={isCompared}
          aria-label={
            isCompared
              ? `Quitar ${product.shortName} del comparador`
              : `Comparar ${product.shortName}`
          }
          className={`kx-press absolute top-3 right-3 inline-flex h-8 items-center gap-1.5 rounded-[2px] border px-2 font-mono text-[10px] font-medium uppercase tracking-wider ${
            isCompared
              ? 'border-[#111214] bg-[#111214] text-white'
              : 'border-[#DDD8CE] bg-white/90 text-[#57534E] hover:border-[#121211] hover:text-[#121211]'
          }`}
        >
          {isCompared ? (
            <Check className="h-3 w-3" />
          ) : (
            <Scale className="h-3 w-3" />
          )}
          <span>{isCompared ? 'En tabla' : 'Comparar'}</span>
        </button>

        {/* Bottom-Left Subtle Spec Indicator */}
        {product.caffeineMg >= 250 ? (
          <span className="absolute bottom-3 left-3 rounded-[2px] border border-[#B45309]/30 bg-white/90 px-2 py-0.5 font-mono text-[10px] font-semibold tabular-nums text-[#B45309]">
            {product.caffeineMg} mg cafeína
          </span>
        ) : product.lactoseFree && product.category === 'Proteína' ? (
          <span className="absolute bottom-3 left-3 rounded-[2px] border border-[#157347]/30 bg-white/90 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#157347]">
            Sin lactosa
          </span>
        ) : null}
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.06em] text-[#57534E]">
          <span className="truncate">{product.brand}</span>
          <span className="shrink-0 tabular-nums">{product.protocolTimeLabel}</span>
        </div>

        <Link
          href={`/producto/${product.slug}`}
          className="mt-1.5 font-display text-[17px] leading-snug font-bold tracking-[-0.02em] text-[#121211] hover:text-[#A81D27] transition-colors duration-150"
        >
          {product.shortName}
        </Link>

        {/* Key Tabular Spec Strip (The Feed inspiration) */}
        <div className="mt-3 flex items-center justify-between border-y border-[#EAE6DF] py-2 font-mono text-[11px] tabular-nums">
          <span className="text-[#57534E]">{product.keyMetricLabel}</span>
          <span className="font-semibold text-[#121211]">
            {product.keyMetricValue}
          </span>
        </div>

        {/* Size Switcher */}
        {product.variants.length > 1 ? (
          <div className="mt-3 flex flex-wrap gap-1.5" role="group" aria-label="Tamaño">
            {product.variants.map((variant, idx) => {
              const active = idx === variantIdx;
              return (
                <button
                  key={variant.id}
                  type="button"
                  onClick={() => setVariantIdx(idx)}
                  className={`kx-press min-h-[32px] rounded-[2px] border px-2.5 font-mono text-[11px] font-medium tabular-nums ${
                    active
                      ? 'border-[#111214] bg-[#111214] text-white'
                      : 'border-[#DDD8CE] bg-[#F4F2EE] text-[#57534E] hover:border-[#C4BDB1] hover:text-[#121211]'
                  }`}
                >
                  {variant.sizeLabel}
                </button>
              );
            })}
          </div>
        ) : (
          <p className="mt-3 font-mono text-[11px] tabular-nums text-[#57534E]">
            Presentación: {activeVariant.sizeLabel} ({activeVariant.servings} serv.)
          </p>
        )}

        {/* Price + Action */}
        <div className="mt-auto flex items-end justify-between gap-3 pt-4">
          <div>
            <p className="font-mono text-base font-bold tabular-nums text-[#121211]">
              {formatDop(activeVariant.priceDop)}
            </p>
            <p className="font-mono text-[11px] tabular-nums text-[#57534E]">
              {formatDop(costPerServing)}/porción · {activeVariant.servings}d
            </p>
          </div>

          <button
            type="button"
            onClick={() =>
              addToCart({
                product,
                variant: activeVariant,
                flavor: product.flavors[0] ?? 'Estándar',
              })
            }
            aria-label={`Añadir ${product.shortName} ${activeVariant.sizeLabel} a la bolsa`}
            className="kx-press flex h-11 items-center gap-1.5 rounded-[3px] bg-[#111214] px-3.5 text-xs font-semibold text-white hover:bg-[#A81D27]"
          >
            <Plus className="h-4 w-4 shrink-0" />
            <span>Añadir</span>
          </button>
        </div>
      </div>
    </article>
  );
}
