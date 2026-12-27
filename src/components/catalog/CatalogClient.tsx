'use client';

import { RotateCcw, Search, SlidersHorizontal, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { ProductCard } from '@/components/catalog/ProductCard';
import { BRANDS, GOAL_LABELS, PRODUCTS } from '@/data/products';
import { getCostPerServing } from '@/lib/pricing';
import type {
  CaffeineTier,
  CatalogFilter,
  GoalTag,
  SortOption,
} from '@/types/store';

interface CatalogClientProps {
  initialCategory?: CatalogFilter;
  initialGoal?: GoalTag | 'all';
  initialBrand?: string;
}

const CATEGORIES: CatalogFilter[] = [
  'Todos',
  'Creatina',
  'Proteína',
  'Pre-entreno',
  'Recuperación',
];

const GOALS: { id: GoalTag | 'all'; label: string }[] = [
  { id: 'all', label: 'Todos los objetivos' },
  { id: 'fuerza', label: GOAL_LABELS.fuerza.short },
  { id: 'masa-definicion', label: GOAL_LABELS['masa-definicion'].short },
  { id: 'energia-foco', label: GOAL_LABELS['energia-foco'].short },
  { id: 'sueno-recuperacion', label: GOAL_LABELS['sueno-recuperacion'].short },
];

export function CatalogClient({
  initialCategory = 'Todos',
  initialGoal = 'all',
  initialBrand = 'all',
}: CatalogClientProps) {
  const [category, setCategory] = useState<CatalogFilter>(initialCategory);
  const [goal, setGoal] = useState<GoalTag | 'all'>(initialGoal);
  const [brand, setBrand] = useState<string>(initialBrand);
  const [caffeine, setCaffeine] = useState<CaffeineTier>('all');
  const [lactoseFreeOnly, setLactoseFreeOnly] = useState(false);
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState<SortOption>('recommended');
  const [filtersOpenMobile, setFiltersOpenMobile] = useState(false);

  const hasActiveFilters =
    category !== 'Todos' ||
    goal !== 'all' ||
    brand !== 'all' ||
    caffeine !== 'all' ||
    lactoseFreeOnly ||
    search.trim().length > 0;

  const resetAll = () => {
    setCategory('Todos');
    setGoal('all');
    setBrand('all');
    setCaffeine('all');
    setLactoseFreeOnly(false);
    setSearch('');
    setSort('recommended');
  };

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();

    const list = PRODUCTS.filter((product) => {
      if (category !== 'Todos' && product.category !== category) return false;
      if (goal !== 'all' && !product.goalTags.includes(goal)) return false;
      if (brand !== 'all' && product.brand !== brand) return false;
      if (lactoseFreeOnly && !product.lactoseFree) return false;

      if (caffeine === 'none' && product.caffeineMg > 0) return false;
      if (
        caffeine === 'moderate' &&
        (product.caffeineMg === 0 || product.caffeineMg > 200)
      ) {
        return false;
      }
      if (caffeine === 'high' && product.caffeineMg < 250) return false;

      if (q) {
        const hay = [
          product.name,
          product.brand,
          product.category,
          product.subtitle,
          product.batchSample.code,
          ...product.ingredients,
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...list];
    if (sort === 'cost-per-serving') {
      sorted.sort((a, b) => {
        const va = a.variants[0]!;
        const vb = b.variants[0]!;
        return (
          getCostPerServing(va.priceDop, va.servings) -
          getCostPerServing(vb.priceDop, vb.servings)
        );
      });
    } else if (sort === 'price-asc') {
      sorted.sort((a, b) => a.variants[0]!.priceDop - b.variants[0]!.priceDop);
    } else if (sort === 'price-desc') {
      sorted.sort((a, b) => b.variants[0]!.priceDop - a.variants[0]!.priceDop);
    }

    return sorted;
  }, [category, goal, brand, caffeine, lactoseFreeOnly, search, sort]);

  return (
    <div className="kx-wrap py-10 lg:py-14">
      {/* Page Header */}
      <div className="flex flex-col justify-between gap-6 border-b border-[#DDD8CE] pb-8 lg:flex-row lg:items-end">
        <div>
          <h1 className="font-display text-[clamp(2.1rem,4.5vw,3.5rem)] leading-[0.98] font-black tracking-[-0.03em] text-[#121211]">
            Catálogo de Fórmulas
          </h1>
          <p className="mt-2.5 max-w-[56ch] text-sm leading-relaxed text-[#57534E] sm:text-base">
            12 suplementos multi-marca originales. Filtra por objetivo, marca,
            nivel de cafeína o selecciona hasta 3 fórmulas para compararlas lado
            a lado.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 font-mono text-xs tabular-nums text-[#57534E]">
          <span>
            Mostrando <strong className="text-[#121211]">{filteredProducts.length}</strong> de{' '}
            {PRODUCTS.length}
          </span>
          <span aria-hidden="true" className="text-[#C4BDB1]">
            |
          </span>
          <span>2 uds −10 % · 3 uds −15 %</span>
        </div>
      </div>

      {/* Category Strip + Search + Sort Controls */}
      <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div
          role="tablist"
          aria-label="Filtrar por categoría"
          className="flex flex-wrap items-center gap-1.5"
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
                className={`kx-press min-h-[40px] rounded-[3px] border px-3.5 text-xs font-semibold ${
                  active
                    ? 'border-[#111214] bg-[#111214] text-white'
                    : 'border-[#DDD8CE] bg-white text-[#57534E] hover:border-[#C4BDB1] hover:text-[#121211]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
          <div className="relative flex-1 sm:w-[260px]">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#78716C]" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar fórmula o ingrediente..."
              aria-label="Buscar en catálogo"
              className="h-11 w-full rounded-[3px] border border-[#DDD8CE] bg-white pr-3 pl-9 text-base text-[#121211] placeholder:text-[#78716C] focus:border-[#121211] focus:outline-none sm:h-10 sm:text-xs"
            />
          </div>

          <div className="flex items-center gap-2">
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortOption)}
              aria-label="Ordenar catálogo"
              className="h-11 flex-1 rounded-[3px] border border-[#DDD8CE] bg-white px-3 text-base font-medium text-[#121211] focus:border-[#121211] focus:outline-none sm:h-10 sm:flex-none sm:text-xs"
            >
              <option value="recommended">Orden: Recomendados</option>
              <option value="cost-per-serving">Menor costo / porción</option>
              <option value="price-asc">Precio: menor a mayor</option>
              <option value="price-desc">Precio: mayor a menor</option>
            </select>

            <button
              type="button"
              onClick={() => setFiltersOpenMobile((prev) => !prev)}
              aria-expanded={filtersOpenMobile}
              className="kx-press inline-flex h-11 items-center gap-1.5 rounded-[3px] border border-[#DDD8CE] bg-white px-3 text-xs font-semibold text-[#121211] lg:hidden"
            >
              <SlidersHorizontal className="h-4 w-4" />
              <span>Filtros</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content: Precision Filter Rail + Product Grid */}
      <div className="mt-8 grid items-start gap-8 lg:grid-cols-12">
        {/* Filter Sidebar */}
        <aside
          aria-label="Filtros técnicos"
          className={`${
            filtersOpenMobile ? 'block' : 'hidden'
          } rounded-[4px] border border-[#DDD8CE] bg-white p-5 lg:col-span-3 lg:block`}
        >
          <div className="flex items-center justify-between border-b border-[#EAE6DF] pb-3">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#121211]">
              Filtros Técnicos
            </h2>
            {hasActiveFilters ? (
              <button
                type="button"
                onClick={resetAll}
                className="inline-flex items-center gap-1 text-xs font-medium text-[#A81D27] hover:underline"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Limpiar</span>
              </button>
            ) : null}
          </div>

          {/* Goal Filter */}
          <div className="mt-4">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#57534E]">
              Objetivo físico
            </p>
            <div className="mt-2 space-y-1">
              {GOALS.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setGoal(g.id)}
                  className={`flex w-full items-center justify-between rounded-[2px] px-2.5 py-2 text-left text-xs font-medium transition-colors duration-150 ${
                    goal === g.id
                      ? 'bg-[#111214] text-white'
                      : 'text-[#57534E] hover:bg-[#F4F2EE] hover:text-[#121211]'
                  }`}
                >
                  <span>{g.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Caffeine Filter */}
          <div className="mt-5 border-t border-[#EAE6DF] pt-4">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#57534E]">
              Nivel de cafeína
            </p>
            <div className="mt-2 grid grid-cols-2 gap-1.5">
              {(
                [
                  { id: 'all', label: 'Todos' },
                  { id: 'none', label: '0 mg (Libre)' },
                  { id: 'moderate', label: '150–175 mg' },
                  { id: 'high', label: '300 mg' },
                ] as const
              ).map((tier) => (
                <button
                  key={tier.id}
                  type="button"
                  onClick={() => setCaffeine(tier.id)}
                  className={`kx-press min-h-[34px] rounded-[2px] border px-2 font-mono text-[11px] tabular-nums ${
                    caffeine === tier.id
                      ? 'border-[#111214] bg-[#111214] text-white'
                      : 'border-[#DDD8CE] bg-[#F4F2EE] text-[#57534E] hover:text-[#121211]'
                  }`}
                >
                  {tier.label}
                </button>
              ))}
            </div>
          </div>

          {/* Lactose-Free Toggle */}
          <div className="mt-5 border-t border-[#EAE6DF] pt-4">
            <label className="flex cursor-pointer items-center justify-between gap-3 text-xs font-medium text-[#121211]">
              <span>Solo sin lactosa / ligera</span>
              <input
                type="checkbox"
                checked={lactoseFreeOnly}
                onChange={(e) => setLactoseFreeOnly(e.target.checked)}
                className="h-4 w-4 accent-[#A81D27]"
              />
            </label>
          </div>

          {/* Brand Select */}
          <div className="mt-5 border-t border-[#EAE6DF] pt-4">
            <label
              htmlFor="kx-brand-filter"
              className="block font-mono text-[10px] font-semibold uppercase tracking-wider text-[#57534E]"
            >
              Marca original
            </label>
            <select
              id="kx-brand-filter"
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              className="mt-2 h-10 w-full rounded-[3px] border border-[#DDD8CE] bg-[#F4F2EE] px-2.5 text-xs font-medium text-[#121211] focus:border-[#121211] focus:outline-none"
            >
              <option value="all">Todas las marcas ({BRANDS.length})</option>
              {BRANDS.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="lg:col-span-9">
          {hasActiveFilters ? (
            <div className="mb-4 flex flex-wrap items-center gap-2 text-xs">
              {category !== 'Todos' ? (
                <button
                  type="button"
                  onClick={() => setCategory('Todos')}
                  className="inline-flex items-center gap-1 rounded-[2px] border border-[#DDD8CE] bg-white px-2.5 py-1 text-[#121211]"
                >
                  <span>{category}</span>
                  <X className="h-3 w-3 text-[#57534E]" />
                </button>
              ) : null}
              {goal !== 'all' ? (
                <button
                  type="button"
                  onClick={() => setGoal('all')}
                  className="inline-flex items-center gap-1 rounded-[2px] border border-[#DDD8CE] bg-white px-2.5 py-1 text-[#121211]"
                >
                  <span>{GOAL_LABELS[goal].title}</span>
                  <X className="h-3 w-3 text-[#57534E]" />
                </button>
              ) : null}
              {brand !== 'all' ? (
                <button
                  type="button"
                  onClick={() => setBrand('all')}
                  className="inline-flex items-center gap-1 rounded-[2px] border border-[#DDD8CE] bg-white px-2.5 py-1 text-[#121211]"
                >
                  <span>{brand}</span>
                  <X className="h-3 w-3 text-[#57534E]" />
                </button>
              ) : null}
              {caffeine !== 'all' ? (
                <button
                  type="button"
                  onClick={() => setCaffeine('all')}
                  className="inline-flex items-center gap-1 rounded-[2px] border border-[#DDD8CE] bg-white px-2.5 py-1 text-[#121211]"
                >
                  <span>Cafeína: {caffeine}</span>
                  <X className="h-3 w-3 text-[#57534E]" />
                </button>
              ) : null}
              {lactoseFreeOnly ? (
                <button
                  type="button"
                  onClick={() => setLactoseFreeOnly(false)}
                  className="inline-flex items-center gap-1 rounded-[2px] border border-[#DDD8CE] bg-white px-2.5 py-1 text-[#121211]"
                >
                  <span>Sin lactosa</span>
                  <X className="h-3 w-3 text-[#57534E]" />
                </button>
              ) : null}
            </div>
          ) : null}

          {filteredProducts.length === 0 ? (
            <div className="rounded-[4px] border border-[#DDD8CE] bg-white p-12 text-center">
              <p className="font-display text-lg font-bold text-[#121211]">
                Ninguna fórmula coincide con estos filtros
              </p>
              <p className="mt-1.5 text-sm text-[#57534E]">
                Ajusta la categoría, cafeína o marca para ver las opciones
                disponibles en inventario RD.
              </p>
              <button
                type="button"
                onClick={resetAll}
                className="kx-press mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-[3px] bg-[#111214] px-5 text-xs font-semibold text-white hover:bg-[#A81D27]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Restablecer filtros</span>
              </button>
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {filteredProducts.map((product, idx) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  priority={idx < 3}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
