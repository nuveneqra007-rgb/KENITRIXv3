'use client';

import Link from 'next/link';
import { Check, LayoutGrid, List, Scale, Search, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { ProductCard } from '@/components/catalog/ProductCard';
import { ProductImage } from '@/components/ui/ProductImage';
import { useStore } from '@/context/StoreContext';
import { PRODUCTS } from '@/data/products';
import {
  formatServingsLabel,
  getVolumeSavingsPct,
} from '@/lib/catalog-metrics';
import { formatDop, getCostPerServing } from '@/lib/pricing';
import type { CatalogFilter, Product } from '@/types/store';

interface CatalogClientProps {
  initialCategory?: CatalogFilter;
}

const CATEGORIES: CatalogFilter[] = [
  'Todos',
  'Creatina',
  'Proteína',
  'Pre-entreno',
  'Recuperación',
];

function CatalogListRow({ product }: { product: Product }) {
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
  const isCompared = compareIds.includes(product.id);
  const hasMultipleVariants = product.variants.length > 1;
  const hasMultipleFlavors = product.flavors.length > 1;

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
    <article className="kx-card-monochrome flex flex-col gap-4 rounded-[4px] border border-[#E6E6E0] bg-white p-4 sm:flex-row sm:items-center sm:justify-between sm:gap-5">
      {/* Left: Thumbnail + Brand/Model + Spec */}
      <div className="flex min-w-0 flex-1 items-center gap-4">
        <Link
          href={`/producto/${product.slug}`}
          className="flex h-20 w-20 shrink-0 items-center justify-center rounded-[3px] bg-[#F1F1EC] p-2"
          aria-label={`Ver detalle de ${product.name}`}
        >
          <ProductImage
            src={product.cutoutImage ?? product.image}
            alt={product.name}
            fallbackLabel={product.shortName}
            className="h-full w-full"
          />
        </Link>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[10.5px] font-medium uppercase tracking-[0.06em] text-[#5A5A56]">
              {product.brand}
            </span>
            {savingsPct !== null ? (
              <span className="rounded-[2px] border border-[#CECEC6] bg-[#FBFBF9] px-1.5 py-0.5 text-[10.5px] font-medium tabular-nums text-[#0E0E0E]">
                −{savingsPct}% / serv vs {baseVariant.sizeLabel}
              </span>
            ) : null}
          </div>
          <Link
            href={`/producto/${product.slug}`}
            className="mt-0.5 block truncate font-display text-[17px] font-bold tracking-[-0.02em] text-[#0E0E0E] hover:opacity-70"
          >
            {product.shortName}
          </Link>
          <p className="mt-0.5 truncate text-xs text-[#5A5A56]">
            {product.puritySpec} · {formatServingsLabel(activeVariant.servings)}
          </p>

          {/* Quick Size / Flavor Controls */}
          <div className="mt-2.5 flex flex-wrap items-center gap-2">
            {hasMultipleVariants ? (
              <div
                role="group"
                aria-label={`Presentación de ${product.shortName}`}
                className="inline-flex rounded-[3px] bg-[#F1F1EC] p-0.5"
              >
                {product.variants.map((variant, idx) => {
                  const selected = idx === variantIdx;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => setVariantIdx(idx)}
                      aria-pressed={selected}
                      className={`kx-press rounded-[2px] px-2.5 py-1 text-[11px] font-medium tabular-nums ${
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
            ) : (
              <span className="text-[11px] font-medium tabular-nums text-[#8B8B85]">
                {activeVariant.sizeLabel} · único
              </span>
            )}

            {hasMultipleFlavors ? (
              <select
                value={flavorIdx}
                onChange={(e) => setFlavorIdx(Number(e.target.value))}
                aria-label={`Sabor de ${product.shortName}`}
                className="h-7 rounded-[2px] border border-[#E6E6E0] bg-white px-2 text-[11px] font-medium text-[#0E0E0E] focus:border-[#0E0E0E] focus:outline-none"
              >
                {product.flavors.map((flav, idx) => (
                  <option key={flav} value={idx}>
                    {flav}
                  </option>
                ))}
              </select>
            ) : null}
          </div>
        </div>
      </div>

      {/* Right: Cost/Serv + Price + Compare + Add */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E6E6E0] pt-3 sm:shrink-0 sm:justify-end sm:border-t-0 sm:pt-0">
        <div className="text-left sm:text-right">
          <p className="font-display text-[20px] leading-none font-bold tracking-[-0.025em] tabular-nums text-[#0E0E0E]">
            {formatDop(activeVariant.priceDop)}
          </p>
          <p className="mt-1 text-xs font-semibold tabular-nums text-[#5A5A56]">
            {formatDop(costPerServing)} / serv
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => toggleCompare(product.id)}
            aria-pressed={isCompared}
            aria-label={
              isCompared
                ? `Quitar ${product.shortName} del comparador`
                : `Comparar ${product.shortName}`
            }
            className={`kx-press inline-flex h-10 items-center gap-1.5 rounded-[3px] border px-3 text-xs font-medium whitespace-nowrap ${
              isCompared
                ? 'border-[#0E0E0E] bg-[#0E0E0E] text-white'
                : 'border-[#E6E6E0] bg-white text-[#5A5A56] hover:border-[#0E0E0E] hover:text-[#0E0E0E]'
            }`}
          >
            {isCompared ? (
              <Check className="h-3.5 w-3.5" />
            ) : (
              <Scale className="h-3.5 w-3.5" />
            )}
            <span>{isCompared ? 'Comparando' : 'Comparar'}</span>
          </button>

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

export function CatalogClient({
  initialCategory = 'Todos',
}: CatalogClientProps) {
  const [category, setCategory] = useState<CatalogFilter>(initialCategory);
  const [search, setSearch] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  // Direct "/" keyboard shortcut to focus catalog search when no input is focused
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== '/' || event.metaKey || event.ctrlKey || event.altKey) {
        return;
      }
      const target = event.target as HTMLElement | null;
      const isEditable =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);
      if (isEditable) return;

      if (searchInputRef.current) {
        event.preventDefault();
        searchInputRef.current.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const categoryCounts = useMemo(() => {
    const counts: Record<CatalogFilter, number> = {
      Todos: PRODUCTS.length,
      Creatina: 0,
      Proteína: 0,
      'Pre-entreno': 0,
      Recuperación: 0,
    };
    for (const product of PRODUCTS) {
      counts[product.category] += 1;
    }
    return counts;
  }, []);

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      if (category !== 'Todos' && product.category !== category) return false;
      if (q) {
        const hay = [
          product.name,
          product.shortName,
          product.brand,
          product.category,
          product.puritySpec,
          product.subtitle,
          ...product.ingredients,
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [category, search]);

  return (
    <div>
      {/* Single Compact Control Bar */}
      <div className="flex flex-col gap-4 border-b border-[#E6E6E0] pb-0 lg:flex-row lg:items-end lg:justify-between">
        {/* Left: Underlined Category Tabs with Superscript Counts */}
        <div
          role="tablist"
          aria-label="Categorías del catálogo"
          className="flex items-center gap-5 overflow-x-auto kx-no-scrollbar sm:gap-7"
        >
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(cat)}
                className={`relative shrink-0 whitespace-nowrap border-b-2 pb-3.5 text-sm transition-colors duration-150 ${
                  active
                    ? 'border-[#0E0E0E] font-semibold text-[#0E0E0E]'
                    : 'border-transparent font-medium text-[#5A5A56] hover:text-[#0E0E0E]'
                }`}
              >
                <span>{cat}</span>
                <sup className="ml-1 text-[10.5px] font-medium tabular-nums text-[#8B8B85]">
                  {categoryCounts[cat]}
                </sup>
              </button>
            );
          })}
        </div>

        {/* Right: Direct Search ("/" shortcut, Escape to clear) + Grilla | Lista Switch */}
        <div className="flex items-center gap-2.5 pb-3">
          <div className="relative flex-1 sm:w-[240px] sm:flex-none">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#8B8B85]" />
            <input
              ref={searchInputRef}
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Escape' && search) {
                  e.preventDefault();
                  e.stopPropagation();
                  setSearch('');
                }
              }}
              placeholder="Buscar fórmula..."
              aria-label="Buscar en catálogo"
              className="h-9 w-full rounded-[3px] border border-[#E6E6E0] bg-white pr-8 pl-8.5 text-xs text-[#0E0E0E] placeholder:text-[#8B8B85] focus:border-[#0E0E0E] focus:outline-none"
            />
            {search ? (
              <button
                type="button"
                onClick={() => setSearch('')}
                aria-label="Limpiar búsqueda"
                className="absolute top-1/2 right-2 flex h-5 w-5 -translate-y-1/2 items-center justify-center text-[#5A5A56] hover:text-[#0E0E0E]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            ) : (
              <kbd className="pointer-events-none absolute top-1/2 right-2.5 hidden -translate-y-1/2 rounded-[2px] border border-[#E6E6E0] bg-[#FBFBF9] px-1.5 py-0.5 text-[10px] font-medium text-[#8B8B85] sm:inline">
                /
              </kbd>
            )}
          </div>

          <div
            role="group"
            aria-label="Modo de vista"
            className="inline-flex shrink-0 overflow-hidden rounded-[3px] border border-[#E6E6E0] bg-white"
          >
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              aria-pressed={viewMode === 'grid'}
              className={`kx-press inline-flex h-9 items-center gap-1.5 px-3 text-xs font-medium whitespace-nowrap ${
                viewMode === 'grid'
                  ? 'bg-[#0E0E0E] text-white'
                  : 'text-[#5A5A56] hover:text-[#0E0E0E]'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              <span>Grilla</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('list')}
              aria-pressed={viewMode === 'list'}
              className={`kx-press inline-flex h-9 items-center gap-1.5 border-l border-[#E6E6E0] px-3 text-xs font-medium whitespace-nowrap ${
                viewMode === 'list'
                  ? 'bg-[#0E0E0E] text-white'
                  : 'text-[#5A5A56] hover:text-[#0E0E0E]'
              }`}
            >
              <List className="h-3.5 w-3.5" />
              <span>Lista</span>
            </button>
          </div>
        </div>
      </div>

      {/* Catalog Results */}
      <div className="mt-7">
        {filteredProducts.length === 0 ? (
          <div className="rounded-[4px] border border-[#E6E6E0] bg-white p-12 text-center">
            <p className="font-display text-lg font-bold text-[#0E0E0E]">
              Sin coincidencias para &ldquo;{search}&rdquo;
            </p>
            <p className="mt-1.5 text-sm text-[#5A5A56]">
              Prueba otra palabra o limpia la búsqueda para ver las 12 fórmulas.
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory('Todos');
                setSearch('');
              }}
              className="kx-press mt-5 inline-flex h-10 items-center justify-center rounded-[3px] bg-[#0E0E0E] px-5 text-xs font-semibold text-white hover:bg-[#262624]"
            >
              Ver todos los productos
            </button>
          </div>
        ) : viewMode === 'grid' ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product, idx) => (
              <ProductCard
                key={product.id}
                product={product}
                priority={idx < 3}
              />
            ))}
          </div>
        ) : (
          <div className="space-y-3">
            {filteredProducts.map((product) => (
              <CatalogListRow key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
