'use client';

import Link from 'next/link';
import { ArrowRight, Plus, Scale, Trash2, X } from 'lucide-react';
import { ProductImage } from '@/components/ui/ProductImage';
import { useStore } from '@/context/StoreContext';
import { getProductById } from '@/data/products';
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

  return (
    <>
      {/* Persistent Bottom Comparison Bar */}
      {!isCompareOpen ? (
        <div className="fixed inset-x-0 bottom-4 z-30 flex justify-center px-4 pointer-events-none">
          <div className="pointer-events-auto flex w-full max-w-[740px] items-center justify-between gap-3 rounded-[4px] border border-[#272A30] bg-[#111214] px-4 py-3 text-[#F4F2EE] shadow-xl">
            <div className="flex min-w-0 items-center gap-3">
              <Scale className="h-4 w-4 shrink-0 text-[#A81D27]" />
              <div className="flex items-center gap-2 overflow-x-auto kx-no-scrollbar">
                {products.map((p) => (
                  <span
                    key={p.id}
                    className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-[2px] border border-[#272A30] bg-[#191B1F] px-2.5 py-1 text-xs"
                  >
                    <span className="max-w-[120px] truncate">{p.shortName}</span>
                    <button
                      type="button"
                      onClick={() => removeCompare(p.id)}
                      aria-label={`Quitar ${p.shortName} de la comparación`}
                      className="text-[#A6A29B] hover:text-white"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                ))}
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={clearCompare}
                aria-label="Limpiar comparador"
                className="kx-press flex h-9 w-9 items-center justify-center rounded-[3px] border border-[#272A30] text-[#A6A29B] hover:text-white"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                disabled={products.length < 2}
                onClick={openCompare}
                className="kx-press flex h-9 items-center gap-1.5 rounded-[3px] bg-[#A81D27] px-3.5 text-xs font-semibold text-white hover:bg-[#87151E] disabled:cursor-not-allowed disabled:opacity-45"
              >
                <span>Comparar ({products.length}/3)</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {/* Full Side-by-Side Swiss Technical Comparison Modal */}
      {isCompareOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Comparador técnico de suplementos"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#111214]/70 p-4"
          onClick={closeCompare}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="kx-dialog-enter max-h-[88vh] w-full max-w-[1040px] overflow-hidden rounded-[6px] border border-[#DDD8CE] bg-[#F4F2EE] shadow-2xl flex flex-col"
          >
            <div className="flex items-center justify-between border-b border-[#DDD8CE] bg-white px-5 py-4">
              <div>
                <h2 className="font-display text-lg font-bold tracking-tight text-[#121211]">
                  Comparador Técnico de Fórmulas
                </h2>
                <p className="text-xs text-[#57534E]">
                  Compara costo por porción, dosis activa, cafeína y tolerancia
                  digestiva lado a lado.
                </p>
              </div>
              <button
                type="button"
                onClick={closeCompare}
                aria-label="Cerrar comparador"
                className="kx-press flex h-10 w-10 items-center justify-center rounded-[3px] text-[#57534E] hover:bg-[#EAE6DF] hover:text-[#121211]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-auto p-5">
              <div className="min-w-[640px] overflow-hidden rounded-[4px] border border-[#DDD8CE] bg-white">
                <table className="w-full border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-[#DDD8CE] bg-[#F4F2EE]">
                      <th className="w-[180px] p-4 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#57534E]">
                        Especificación
                      </th>
                      {products.map((product) => (
                        <th
                          key={product.id}
                          className="border-l border-[#DDD8CE] p-4 align-top"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div
                              className="flex h-20 w-20 items-center justify-center rounded-[3px] p-2"
                              style={{
                                backgroundColor: product.colorProfile.tint,
                              }}
                            >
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
                              className="p-1 text-[#78716C] hover:text-[#A81D27]"
                            >
                              <X className="h-4 w-4" />
                            </button>
                          </div>
                          <p className="mt-3 font-mono text-[10px] uppercase tracking-wider text-[#57534E]">
                            {product.brand}
                          </p>
                          <Link
                            href={`/producto/${product.slug}`}
                            onClick={closeCompare}
                            className="mt-0.5 block font-display text-sm font-bold text-[#121211] hover:underline"
                          >
                            {product.shortName}
                          </Link>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#DDD8CE]">
                    <tr>
                      <td className="bg-[#F4F2EE]/50 p-3.5 font-medium text-[#57534E]">
                        Precio base
                      </td>
                      {products.map((p) => {
                        const v = p.variants[0]!;
                        return (
                          <td
                            key={p.id}
                            className="border-l border-[#DDD8CE] p-3.5 font-mono text-sm font-bold tabular-nums text-[#121211]"
                          >
                            {formatDop(v.priceDop)}{' '}
                            <span className="text-[11px] font-normal text-[#57534E]">
                              ({v.sizeLabel})
                            </span>
                          </td>
                        );
                      })}
                    </tr>
                    <tr>
                      <td className="bg-[#F4F2EE]/50 p-3.5 font-medium text-[#57534E]">
                        Costo por porción
                      </td>
                      {products.map((p) => {
                        const v = p.variants[0]!;
                        return (
                          <td
                            key={p.id}
                            className="border-l border-[#DDD8CE] p-3.5 font-mono font-semibold tabular-nums text-[#A81D27]"
                          >
                            {formatDop(getCostPerServing(v.priceDop, v.servings))}
                            /porción ({v.servings} serv.)
                          </td>
                        );
                      })}
                    </tr>
                    <tr>
                      <td className="bg-[#F4F2EE]/50 p-3.5 font-medium text-[#57534E]">
                        Métrica principal
                      </td>
                      {products.map((p) => (
                        <td
                          key={p.id}
                          className="border-l border-[#DDD8CE] p-3.5 font-mono tabular-nums text-[#121211]"
                        >
                          {p.keyMetricLabel}: <strong>{p.keyMetricValue}</strong>
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="bg-[#F4F2EE]/50 p-3.5 font-medium text-[#57534E]">
                        Cafeína / Estimulantes
                      </td>
                      {products.map((p) => (
                        <td
                          key={p.id}
                          className="border-l border-[#DDD8CE] p-3.5 font-mono tabular-nums"
                        >
                          {p.caffeineMg === 0 ? (
                            <span className="text-[#157347]">
                              0 mg (Libre de estimulantes)
                            </span>
                          ) : (
                            <span
                              className={
                                p.caffeineMg >= 250
                                  ? 'font-semibold text-[#B45309]'
                                  : 'text-[#121211]'
                              }
                            >
                              {p.caffeineMg} mg por scoop
                            </span>
                          )}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="bg-[#F4F2EE]/50 p-3.5 font-medium text-[#57534E]">
                        Tolerancia lactosa
                      </td>
                      {products.map((p) => (
                        <td
                          key={p.id}
                          className="border-l border-[#DDD8CE] p-3.5 text-[#121211]"
                        >
                          {p.lactoseFree
                            ? 'Libre de lactosa / ligera'
                            : 'Contiene suero lácteo estándar'}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="bg-[#F4F2EE]/50 p-3.5 font-medium text-[#57534E]">
                        Ventana óptima
                      </td>
                      {products.map((p) => (
                        <td
                          key={p.id}
                          className="border-l border-[#DDD8CE] p-3.5 font-mono text-[#121211]"
                        >
                          {p.protocolTimeLabel} · {p.protocolPhaseLabel}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="bg-[#F4F2EE]/50 p-3.5 font-medium text-[#57534E]">
                        Acción
                      </td>
                      {products.map((p) => {
                        const v = p.variants[0]!;
                        return (
                          <td
                            key={p.id}
                            className="border-l border-[#DDD8CE] p-3.5"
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
                              className="kx-press flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-[3px] bg-[#111214] px-3 text-xs font-semibold text-white hover:bg-[#A81D27]"
                            >
                              <Plus className="h-3.5 w-3.5" />
                              <span>Añadir ({v.sizeLabel})</span>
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
