'use client';

import Link from 'next/link';
import { Check, Scale } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { ProductImage } from '@/components/ui/ProductImage';
import { useStore } from '@/context/StoreContext';
import {
  formatServingsLabel,
  getVariantScale,
  getVolumeSavingsPct,
} from '@/lib/catalog-metrics';
import { formatDop, getCostPerServing } from '@/lib/pricing';
import type { Product } from '@/types/store';

interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

export function ProductCard({ product, priority = false }: ProductCardProps) {
  const { addToCart, compareIds, toggleCompare } = useStore();
  const [variantIdx, setVariantIdx] = useState(0);
  const [flavorIdx, setFlavorIdx] = useState(0);
  const [justAdded, setJustAdded] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const baseVariant = product.variants[0]!;
  const activeVariant = product.variants[variantIdx] ?? baseVariant;
  const activeFlavor = product.flavors[flavorIdx] ?? product.flavors[0] ?? 'Estándar';
  const costPerServing = getCostPerServing(
    activeVariant.priceDop,
    activeVariant.servings
  );
  const savingsPct = getVolumeSavingsPct(product, activeVariant);
  const bottleScale = getVariantScale(variantIdx, product.variants.length);
  const isCompared = compareIds.includes(product.id);

  const hasMultipleVariants = product.variants.length > 1;
  const hasMultipleFlavors = product.flavors.length > 1;
  const isFlavorPrimary = !hasMultipleVariants && hasMultipleFlavors;

  const handleAdd = () => {
    addToCart({
      product,
      variant: activeVariant,
      flavor: activeFlavor,
    });
    setJustAdded(true);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setJustAdded(false);
    }, 1100);
  };

  return (
    <article className="kx-card-monochrome flex flex-col overflow-hidden rounded-[4px] border border-[#E6E6E0] bg-white">
      {/* Unified Monochrome Product Stage (#F1F1EC) */}
      <div className="relative flex aspect-[4/3.5] items-center justify-center overflow-hidden bg-[#F1F1EC] px-6 pt-10 pb-6">
        <Link
          href={`/producto/${product.slug}`}
          className="flex h-full w-full items-end justify-center"
          aria-label={`Ver detalle de ${product.name}`}
        >
          <div className="kx-bottle-lift relative flex h-full w-full flex-col items-center justify-end">
            <div
              className="flex h-[88%] w-full items-end justify-center"
              style={{
                transform: `scale(${bottleScale})`,
                transformOrigin: 'bottom center',
                transition: 'transform 280ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              <ProductImage
                src={product.cutoutImage ?? product.image}
                alt={product.name}
                fallbackLabel={product.shortName}
                priority={priority}
                className="h-full w-full"
                imgClassName="max-h-[195px] object-bottom"
              />
            </div>
            {/* Elliptical contact shadow beneath container base */}
            <span
              aria-hidden="true"
              className="pointer-events-none -mt-1 block h-2.5 w-[56%] rounded-full"
              style={{
                background:
                  'radial-gradient(ellipse at center, rgba(14,14,14,0.20) 0%, rgba(14,14,14,0.06) 52%, rgba(14,14,14,0) 76%)',
              }}
            />
          </div>
        </Link>

        {/* Top-Left Mathematical Volume Savings Badge */}
        {savingsPct !== null ? (
          <span className="absolute top-3 left-3 rounded-[2px] border border-[#CECEC6] bg-white px-2 py-1 text-[11px] font-medium tabular-nums text-[#0E0E0E]">
            −{savingsPct}% / serv vs {baseVariant.sizeLabel}
          </span>
        ) : null}

        {/* Top-Right Compare Toggle */}
        <button
          type="button"
          onClick={() => toggleCompare(product.id)}
          aria-pressed={isCompared}
          aria-label={
            isCompared
              ? `Quitar ${product.shortName} del comparador`
              : `Comparar ${product.shortName}`
          }
          className={`kx-press absolute top-3 right-3 inline-flex h-8 items-center gap-1.5 rounded-[2px] border px-2.5 text-[11px] font-medium whitespace-nowrap ${
            isCompared
              ? 'border-[#0E0E0E] bg-[#0E0E0E] text-white'
              : 'border-[#E6E6E0] bg-white/95 text-[#5A5A56] hover:border-[#0E0E0E] hover:text-[#0E0E0E]'
          }`}
        >
          {isCompared ? (
            <Check className="h-3 w-3 shrink-0" />
          ) : (
            <Scale className="h-3 w-3 shrink-0" />
          )}
          <span>{isCompared ? 'Comparando' : 'Comparar'}</span>
        </button>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        {/* Servings & Cost/Serv Metadata Row */}
        <div className="flex items-center justify-between gap-2 border-b border-[#E6E6E0] pb-2.5 text-xs tabular-nums">
          <span className="text-[#5A5A56]">
            {formatServingsLabel(activeVariant.servings)}
          </span>
          <span className="font-semibold text-[#0E0E0E]">
            {formatDop(costPerServing)} / serv
          </span>
        </div>

        {/* Brand + Model + 1-Line Spec */}
        <div className="mt-3">
          <p className="text-[10.5px] font-medium uppercase tracking-[0.06em] text-[#5A5A56]">
            {product.brand}
          </p>
          <Link
            href={`/producto/${product.slug}`}
            className="mt-0.5 block font-display text-[17.5px] leading-snug font-bold tracking-[-0.02em] text-[#0E0E0E] transition-opacity duration-150 hover:opacity-70"
          >
            {product.shortName}
          </Link>
          <p className="mt-1 truncate text-xs text-[#5A5A56]">
            {product.puritySpec}
          </p>
        </div>

        {/* Adaptive Variant / Flavor Controls (Zero Dead States) */}
        <div className="mt-4 space-y-2">
          {isFlavorPrimary ? (
            <>
              <p className="text-[11px] font-medium tabular-nums text-[#8B8B85]">
                {activeVariant.sizeLabel} · único
              </p>
              <div
                role="group"
                aria-label={`Sabor de ${product.shortName}`}
                className="flex flex-wrap gap-1.5"
              >
                {product.flavors.map((flav, idx) => {
                  const selected = idx === flavorIdx;
                  return (
                    <button
                      key={flav}
                      type="button"
                      onClick={() => setFlavorIdx(idx)}
                      aria-pressed={selected}
                      className={`kx-press min-h-[30px] rounded-[2px] px-2.5 text-[11px] font-medium ${
                        selected
                          ? 'bg-[#0E0E0E] text-white'
                          : 'bg-[#F1F1EC] text-[#5A5A56] hover:text-[#0E0E0E]'
                      }`}
                    >
                      {flav}
                    </button>
                  );
                })}
              </div>
            </>
          ) : (
            <>
              {hasMultipleVariants ? (
                <div
                  role="group"
                  aria-label={`Presentación de ${product.shortName}`}
                  className="inline-flex w-full rounded-[3px] bg-[#F1F1EC] p-0.5"
                >
                  {product.variants.map((variant, idx) => {
                    const selected = idx === variantIdx;
                    return (
                      <button
                        key={variant.id}
                        type="button"
                        onClick={() => setVariantIdx(idx)}
                        aria-pressed={selected}
                        className={`kx-press flex-1 rounded-[2px] py-1.5 text-xs font-medium tabular-nums ${
                          selected
                            ? 'bg-[#0E0E0E] text-white'
                            : 'text-[#5A5A56] hover:text-[#0E0E0E]'
                        }`}
                      >
                        {variant.sizeLabel}
                      </button>
                    );
                  })}
                </div>
              ) : null}

              {hasMultipleFlavors ? (
                <div
                  role="group"
                  aria-label={`Sabor de ${product.shortName}`}
                  className="flex flex-wrap gap-1"
                >
                  {product.flavors.map((flav, idx) => {
                    const selected = idx === flavorIdx;
                    return (
                      <button
                        key={flav}
                        type="button"
                        onClick={() => setFlavorIdx(idx)}
                        aria-pressed={selected}
                        className={`kx-press rounded-[2px] border px-2 py-1 text-[11px] font-medium ${
                          selected
                            ? 'border-[#0E0E0E] bg-[#0E0E0E] text-white'
                            : 'border-[#E6E6E0] bg-white text-[#5A5A56] hover:border-[#CECEC6] hover:text-[#0E0E0E]'
                        }`}
                      >
                        {flav}
                      </button>
                    );
                  })}
                </div>
              ) : null}
            </>
          )}
        </div>

        {/* Footer: Price + Add CTA */}
        <div className="mt-auto flex items-center justify-between gap-3 pt-5">
          <p className="font-display text-[21px] leading-none font-bold tracking-[-0.025em] tabular-nums text-[#0E0E0E]">
            {formatDop(activeVariant.priceDop)}
          </p>

          <button
            type="button"
            onClick={handleAdd}
            aria-label={`Agregar ${product.shortName} ${activeVariant.sizeLabel} a la bolsa`}
            className="kx-press flex h-10 min-w-[110px] items-center justify-center rounded-[3px] bg-[#0E0E0E] px-4 text-xs font-semibold text-white hover:bg-[#262624] active:scale-[0.97] whitespace-nowrap"
          >
            {justAdded ? '✓ Agregado' : '+ Agregar'}
          </button>
        </div>
      </div>
    </article>
  );
}
