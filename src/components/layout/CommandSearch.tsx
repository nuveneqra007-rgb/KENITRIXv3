'use client';

import Link from 'next/link';
import { ArrowRight, Plus, Search, ShieldCheck, Sliders, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { ProductImage } from '@/components/ui/ProductImage';
import { useStore } from '@/context/StoreContext';
import { PRODUCTS } from '@/data/products';
import { formatDop, getCostPerServing } from '@/lib/pricing';

function CommandSearchDialog({ onClose }: { onClose: () => void }) {
  const { addToCart } = useStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 6);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.batchSample.code.toLowerCase().includes(q) ||
        p.ingredients.some((ing) => ing.toLowerCase().includes(q))
    );
  }, [query]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Buscador rápido de suplementos"
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#111214]/65 px-4 pt-[10vh] sm:pt-[14vh]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[660px] overflow-hidden rounded-[6px] border border-[#DDD8CE] bg-[#F4F2EE] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Header */}
        <div className="flex items-center gap-3 border-b border-[#DDD8CE] bg-white px-4 py-3.5">
          <Search className="h-4 w-4 shrink-0 text-[#57534E]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Busca por fórmula, marca, ingrediente o lote (ej. Creapure, ISO100, Magnesio)..."
            className="w-full bg-transparent text-base text-[#121211] placeholder:text-[#78716C] focus:outline-none sm:text-sm"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar buscador"
            className="kx-press flex h-8 w-8 items-center justify-center rounded-[3px] text-[#57534E] hover:bg-[#EAE6DF] hover:text-[#121211]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Quick Route Shortcuts */}
        <div className="flex flex-wrap items-center gap-2 border-b border-[#DDD8CE] bg-[#EAE6DF]/60 px-4 py-2.5 text-xs">
          <Link
            href="/protocolo"
            onClick={onClose}
            className="kx-press inline-flex items-center gap-1.5 rounded-[2px] border border-[#DDD8CE] bg-white px-2.5 py-1 font-medium text-[#121211] hover:border-[#A81D27]"
          >
            <Sliders className="h-3.5 w-3.5 text-[#A81D27]" />
            <span>Diagnóstico de Protocolo</span>
          </Link>
          <Link
            href="/autenticidad"
            onClick={onClose}
            className="kx-press inline-flex items-center gap-1.5 rounded-[2px] border border-[#DDD8CE] bg-white px-2.5 py-1 font-medium text-[#121211] hover:border-[#157347]"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-[#157347]" />
            <span>Verificar Lote RD</span>
          </Link>
          <Link
            href="/catalogo"
            onClick={onClose}
            className="kx-press inline-flex items-center gap-1.5 rounded-[2px] border border-[#DDD8CE] bg-white px-2.5 py-1 font-medium text-[#121211] hover:border-[#121211]"
          >
            <span>Ver catálogo completo (12)</span>
            <ArrowRight className="h-3 w-3" />
          </Link>
        </div>

        {/* Results */}
        <div className="max-h-[55vh] overflow-y-auto divide-y divide-[#DDD8CE]">
          {results.length === 0 ? (
            <div className="px-6 py-10 text-center text-sm text-[#57534E]">
              <p className="font-medium text-[#121211]">
                Sin coincidencias para &ldquo;{query}&rdquo;
              </p>
              <p className="mt-1 text-xs">
                Prueba buscando por categoría (Creatina, Proteína, Pre-entreno,
                Recuperación) o marca.
              </p>
            </div>
          ) : (
            results.map((product) => {
              const baseVariant = product.variants[0]!;
              const perServing = getCostPerServing(
                baseVariant.priceDop,
                baseVariant.servings
              );

              return (
                <div
                  key={product.id}
                  className="flex items-center justify-between gap-3 bg-white px-4 py-3 hover:bg-[#F4F2EE]/80"
                >
                  <Link
                    href={`/producto/${product.slug}`}
                    onClick={onClose}
                    className="flex min-w-0 flex-1 items-center gap-3.5"
                  >
                    <div
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[3px] p-1.5"
                      style={{ backgroundColor: product.colorProfile.tint }}
                    >
                      <ProductImage
                        src={product.cutoutImage ?? product.image}
                        alt={product.name}
                        className="h-full w-full"
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-[#57534E]">
                        <span>{product.brand}</span>
                        <span>·</span>
                        <span>{product.category}</span>
                      </div>
                      <p className="truncate text-sm font-semibold text-[#121211]">
                        {product.shortName}
                      </p>
                      <p className="font-mono text-[11px] tabular-nums text-[#57534E]">
                        Desde {formatDop(baseVariant.priceDop)} ·{' '}
                        {formatDop(perServing)}/porción
                      </p>
                    </div>
                  </Link>

                  <button
                    type="button"
                    onClick={() => {
                      addToCart({
                        product,
                        variant: baseVariant,
                        flavor: product.flavors[0] ?? 'Estándar',
                      });
                      onClose();
                    }}
                    aria-label={`Añadir ${product.shortName} a la bolsa`}
                    className="kx-press flex h-9 shrink-0 items-center gap-1 rounded-[3px] border border-[#DDD8CE] bg-[#F4F2EE] px-2.5 text-xs font-semibold text-[#121211] hover:border-[#121211] hover:bg-[#111214] hover:text-white"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Añadir</span>
                  </button>
                </div>
              );
            })
          )}
        </div>

        {/* Footer Hints */}
        <div className="flex items-center justify-between border-t border-[#DDD8CE] bg-[#F4F2EE] px-4 py-2 font-mono text-[11px] text-[#57534E]">
          <span>{results.length} resultados</span>
          <span>ESC para cerrar</span>
        </div>
      </div>
    </div>
  );
}

/**
 * Keyboard Command Palette (Cmd/Ctrl + K):
 * Mounts directly with 0ms open animation (emil-design-eng rule for high-frequency keyboard actions).
 */
export function CommandSearch() {
  const { isSearchOpen, closeSearch } = useStore();
  if (!isSearchOpen) return null;
  return <CommandSearchDialog onClose={closeSearch} />;
}
