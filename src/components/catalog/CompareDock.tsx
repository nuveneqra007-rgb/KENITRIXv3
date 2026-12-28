'use client';

import Link from 'next/link';
import { ArrowRight, Plus, Trash2, X } from 'lucide-react';
import { ProductImage } from '@/components/ui/ProductImage';
import { useStore } from '@/context/StoreContext';
import { getProductById } from '@/data/products';
import { getBestValueProduct } from '@/lib/catalog-metrics';
import { formatDop, getCostPerServing } from '@/lib/pricing';
import type { Product } from '@/types/store';

export function CompareDock() {
  const {
    compareIds,
    isCompareOpen,
    openCompare,
    closeCompare,
    removeCompare,
    clearCompare,
    addToCart,
  } = useStore();

  const products = compareIds
    .map((id) => getProductById(id))
    .filter((p): p is Product => Boolean(p));

  if (products.length === 0) return null;

  const bestValue = getBestValueProduct(products);

  return (
    <>
      {/* Floating Monochrome Comparison Bar */}
      {!isCompareOpen ? (
        <div className="pointer-events-none fixed inset-x-0 bottom-4 z-30 flex justify-center px-4">
          <div className="pointer-events-auto flex w-full max-w-[820px] flex-col gap-2.5 rounded-[4px] border border-[#262624] bg-[#0E0E0E] px-4 py-3 text-white shadow-2xl sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 flex-1 flex-col gap-1.5">
              <div className="flex items-center gap-2 overflow-x-auto kx-no-scrollbar">
                {products.map((p) => (
                  <span
                    key={p.id}
                    className="inline-flex items-center gap-2 whitespace-nowrap rounded-[2px] border border-[#262624] bg-[#1A1A18] py-1 pr-2 pl-1.5 text-xs text-white"
                  >
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-[2px] bg-[#F1F1EC] p-0.5">
                      <ProductImage
                        src={p.cutoutImage ?? p.image}
                        alt={p.shortName}
                        className="h-5 w-5"
                      />
                    </span>
                    <span className="max-w-[96px] truncate sm:max-w-[130px]">
                      {p.shortName}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeCompare(p.id)}
                      aria-label={`Quitar ${p.shortName} de la comparación`}
                      className="text-[#8B8B85] transition-colors hover:text-white"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                ))}
              </div>

              {bestValue ? (
                <p className="text-[11.5px] tabular-nums text-[#CECEC6]">
                  Mejor costo/serv:{' '}
                  <strong className="font-semibold text-white">
                    {bestValue.product.shortName} (
                    {formatDop(bestValue.costPerServing)})
                  </strong>
                </p>
              ) : null}
            </div>

            <div className="flex shrink-0 items-center justify-end gap-2">
              <button
                type="button"
                onClick={clearCompare}
                aria-label="Limpiar comparador"
                className="kx-press flex h-9 w-9 items-center justify-center rounded-[3px] border border-[#262624] text-[#8B8B85] hover:border-white/40 hover:text-white"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                disabled={products.length < 2}
                onClick={openCompare}
                className="kx-press flex h-9 items-center gap-1.5 rounded-[3px] bg-white px-3.5 text-xs font-semibold text-[#0E0E0E] hover:bg-[#F1F1EC] disabled:cursor-not-allowed disabled:opacity-45 whitespace-nowrap"
              >
                <span>Comparar ({products.length}/3) →</span>
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {/* Pure Monochrome Side-by-Side Comparison Modal */}
      {isCompareOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Comparador de suplementos"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0E0E0E]/65 p-4"
          onClick={closeCompare}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="kx-dialog-enter flex max-h-[88vh] w-full max-w-[1040px] flex-col overflow-hidden rounded-[4px] border border-[#E6E6E0] bg-[#FBFBF9] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#E6E6E0] bg-white px-5 py-4">
              <div>
                <h2 className="font-display text-lg font-bold tracking-tight text-[#0E0E0E]">
                  Comparador por porción
                </h2>
                <p className="text-xs text-[#5A5A56]">
                  Compara costo por servicio, dosis activa, cafeína y tolerancia
                  lado a lado.
                </p>
              </div>
              <button
                type="button"
                onClick={closeCompare}
                aria-label="Cerrar comparador"
                className="kx-press flex h-10 w-10 items-center justify-center rounded-[3px] text-[#5A5A56] hover:bg-[#F1F1EC] hover:text-[#0E0E0E]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-auto p-5">
              <div className="min-w-[640px] overflow-hidden rounded-[4px] border border-[#E6E6E0] bg-white">
                <table className="w-full border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-[#E6E6E0] bg-[#FBFBF9]">
                      <th className="w-[180px] p-4 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#5A5A56]">
                        Especificación
                      </th>
                      {products.map((product) => (
                        <th
                          key={product.id}
                          className="border-l border-[#E6E6E0] p-4 align-top"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex h-20 w-20 items-center justify-center rounded-[3px] bg-[#F1F1EC] p-2">
                              <ProductImage
                                src={product.cutoutImage ?? product.image}
                                alt={product.name}
                                className="h-full w-full"
                              />
                            </div>
                            <button
                              type="button"
                              onClick={() => removeCompare(product.id)}
                              aria-label={`Quitar ${product.shortName}`}
                              className="p-1 text-[#8B8B85] hover:text-[#0E0E0E]"
                            >
                              <X className="h-4 w-4" />
                            </button>
                          </div>
                          <p className="mt-3 text-[10.5px] font-medium uppercase tracking-[0.06em] text-[#5A5A56]">
                            {product.brand}
                          </p>
                          <Link
                            href={`/producto/${product.slug}`}
                            onClick={closeCompare}
                            className="mt-0.5 block font-display text-sm font-bold text-[#0E0E0E] hover:underline"
                          >
                            {product.shortName}
                          </Link>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E6E6E0]">
                    <tr>
                      <td className="bg-[#FBFBF9] p-3.5 font-medium text-[#5A5A56]">
                        Precio base
                      </td>
                      {products.map((p) => {
                        const v = p.variants[0]!;
                        return (
                          <td
                            key={p.id}
                            className="border-l border-[#E6E6E0] p-3.5 font-display text-sm font-bold tabular-nums text-[#0E0E0E]"
                          >
                            {formatDop(v.priceDop)}{' '}
                            <span className="font-sans text-[11px] font-normal text-[#5A5A56]">
                              ({v.sizeLabel})
                            </span>
                          </td>
                        );
                      })}
                    </tr>
                    <tr>
                      <td className="bg-[#FBFBF9] p-3.5 font-medium text-[#5A5A56]">
                        Costo por porción
                      </td>
                      {products.map((p) => {
                        const v = p.variants[0]!;
                        const cost = getCostPerServing(v.priceDop, v.servings);
                        const isWinner =
                          bestValue !== null &&
                          bestValue.costPerServing === cost &&
                          products.length > 1;
                        return (
                          <td
                            key={p.id}
                            className={`border-l border-[#E6E6E0] p-3.5 tabular-nums ${
                              isWinner ? 'bg-[#F1F1EC]/70' : ''
                            }`}
                          >
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="font-display text-sm font-bold text-[#0E0E0E]">
                                {formatDop(cost)} / serv
                              </span>
                              {isWinner ? (
                                <span className="inline-flex items-center rounded-[2px] bg-[#0E0E0E] px-2 py-0.5 text-[10.5px] font-semibold text-white">
                                  Mejor valor
                                </span>
                              ) : null}
                            </div>
                            <p className="mt-0.5 text-[11px] text-[#5A5A56]">
                              {v.servings} servicios
                            </p>
                          </td>
                        );
                      })}
                    </tr>
                    <tr>
                      <td className="bg-[#FBFBF9] p-3.5 font-medium text-[#5A5A56]">
                        Métrica principal
                      </td>
                      {products.map((p) => (
                        <td
                          key={p.id}
                          className="border-l border-[#E6E6E0] p-3.5 tabular-nums text-[#0E0E0E]"
                        >
                          {p.keyMetricLabel}:{' '}
                          <strong className="font-semibold">
                            {p.keyMetricValue}
                          </strong>
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="bg-[#FBFBF9] p-3.5 font-medium text-[#5A5A56]">
                        Cafeína
                      </td>
                      {products.map((p) => (
                        <td
                          key={p.id}
                          className="border-l border-[#E6E6E0] p-3.5 tabular-nums text-[#0E0E0E]"
                        >
                          {p.caffeineMg === 0
                            ? '0 mg (Libre de estimulantes)'
                            : `${p.caffeineMg} mg por scoop`}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="bg-[#FBFBF9] p-3.5 font-medium text-[#5A5A56]">
                        Tolerancia lactosa
                      </td>
                      {products.map((p) => (
                        <td
                          key={p.id}
                          className="border-l border-[#E6E6E0] p-3.5 text-[#0E0E0E]"
                        >
                          {p.lactoseFree
                            ? 'Libre de lactosa / ligera'
                            : 'Contiene suero lácteo estándar'}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="bg-[#FBFBF9] p-3.5 font-medium text-[#5A5A56]">
                        Acción
                      </td>
                      {products.map((p) => {
                        const v = p.variants[0]!;
                        return (
                          <td
                            key={p.id}
                            className="border-l border-[#E6E6E0] p-3.5"
                          >
                            <button
                              type="button"
                              onClick={() => {
                                addToCart(
                                  {
                                    product: p,
                                    variant: v,
                                    flavor: p.flavors[0] ?? 'Estándar',
                                  },
                                  true
                                );
                                closeCompare();
                              }}
                              className="kx-press flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-[3px] bg-[#0E0E0E] px-3 text-xs font-semibold text-white hover:bg-[#262624]"
                            >
                              <Plus className="h-3.5 w-3.5" />
                              <span>Agregar ({v.sizeLabel})</span>
                              <ArrowRight className="h-3 w-3 opacity-0 hidden" />
                            </button>
                          </td>
                        );
                      })}
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
