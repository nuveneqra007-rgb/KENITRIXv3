'use client';

import Link from 'next/link';
import { ArrowRight, Plus, Search, X } from 'lucide-react';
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
        p.shortName.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.ingredients.some((ing) => ing.toLowerCase().includes(q))
    );
  }, [query]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Buscador rápido de suplementos"
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#0E0E0E]/60 px-4 pt-[10vh] sm:pt-[14vh]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[660px] overflow-hidden rounded-[4px] border border-[#E6E6E0] bg-[#FBFBF9] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Header */}
        <div className="flex items-center gap-3 border-b border-[#E6E6E0] bg-white px-4 py-3.5">
          <Search className="h-4 w-4 shrink-0 text-[#5A5A56]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Busca por fórmula, marca o ingrediente (ej. Creapure, ISO100, Magnesio)..."
            className="w-full bg-transparent text-base text-[#0E0E0E] placeholder:text-[#8B8B85] focus:outline-none sm:text-sm"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar buscador"
            className="kx-press flex h-8 w-8 items-center justify-center rounded-[3px] text-[#5A5A56] hover:bg-[#F1F1EC] hover:text-[#0E0E0E]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Quick Category Shortcuts */}
        <div className="flex flex-wrap items-center gap-2 border-b border-[#E6E6E0] bg-[#F1F1EC] px-4 py-2.5 text-xs">
          {(['Creatina', 'Proteína', 'Pre-entreno', 'Recuperación'] as const).map(
            (cat) => (
              <Link
                key={cat}
                href={`/catalogo?categoria=${encodeURIComponent(cat)}`}
                onClick={onClose}
                className="kx-press inline-flex items-center rounded-[2px] border border-[#E6E6E0] bg-white px-2.5 py-1 font-medium text-[#0E0E0E] hover:border-[#0E0E0E]"
              >
                {cat}
              </Link>
            )
          )}
          <Link
            href="/#catalogo"
            onClick={onClose}
            className="kx-press ml-auto inline-flex items-center gap-1 rounded-[2px] border border-[#E6E6E0] bg-white px-2.5 py-1 font-medium text-[#0E0E0E] hover:border-[#0E0E0E]"
          >
            <span>Ver todos (12)</span>
            <ArrowRight className="h-3 w-3" />
          </Link>
        </div>

        {/* Results */}
        <div className="max-h-[55vh] divide-y divide-[#E6E6E0] overflow-y-auto">
          {results.length === 0 ? (
            <div className="px-6 py-10 text-center text-sm text-[#5A5A56]">
              <p className="font-medium text-[#0E0E0E]">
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
                  className="flex items-center justify-between gap-3 bg-white px-4 py-3 hover:bg-[#FBFBF9]"
                >
                  <Link
                    href={`/producto/${product.slug}`}
                    onClick={onClose}
                    className="flex min-w-0 flex-1 items-center gap-3.5"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[3px] bg-[#F1F1EC] p-1.5">
                      <ProductImage
                        src={product.cutoutImage ?? product.image}
                        alt={product.name}
                        className="h-full w-full"
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 text-[10.5px] font-medium uppercase tracking-[0.06em] text-[#5A5A56]">
                        <span>{product.brand}</span>
                        <span aria-hidden="true">·</span>
                        <span>{product.category}</span>
                      </div>
                      <p className="truncate font-display text-sm font-bold text-[#0E0E0E]">
                        {product.shortName}
                      </p>
                      <p className="text-[11.5px] tabular-nums text-[#5A5A56]">
                        Desde {formatDop(baseVariant.priceDop)} ·{' '}
                        {formatDop(perServing)} / serv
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
                    aria-label={`Agregar ${product.shortName} a la bolsa`}
                    className="kx-press flex h-9 shrink-0 items-center gap-1 rounded-[3px] border border-[#E6E6E0] bg-[#FBFBF9] px-2.5 text-xs font-semibold text-[#0E0E0E] hover:border-[#0E0E0E] hover:bg-[#0E0E0E] hover:text-white"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Agregar</span>
                  </button>
                </div>
              );
            })
          )}
        </div>

        {/* Footer Hints */}
        <div className="flex items-center justify-between border-t border-[#E6E6E0] bg-[#FBFBF9] px-4 py-2 text-[11px] tabular-nums text-[#8B8B85]">
          <span>{results.length} resultados</span>
          <span>ESC para cerrar</span>
        </div>
      </div>
    </div>
  );
}

export function CommandSearch() {
  const { isSearchOpen, closeSearch } = useStore();
  if (!isSearchOpen) return null;
  return <CommandSearchDialog onClose={closeSearch} />;
}
