'use client';

import Link from 'next/link';
import { ArrowRight, Plus, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { ProductImage } from '@/components/ui/ProductImage';
import { useStore } from '@/context/StoreContext';
import { BRANDS, getProductById } from '@/data/products';
import { formatDop, getCostPerServing } from '@/lib/pricing';
import type { Product } from '@/types/store';

interface HeroPillarConfig {
  id: string;
  label: string;
  code: string;
}

interface ResolvedHeroPillar extends HeroPillarConfig {
  product: Product;
}

const HERO_PILLAR_IDS: readonly HeroPillarConfig[] = [
  { id: 'on-micronized-creatine', label: 'Creatina', code: '5 g / día' },
  { id: 'dymatize-iso100', label: 'Proteína', code: '25 g / scoop' },
  { id: 'on-gold-standard-pre', label: 'Pre-entreno', code: '175 mg caf.' },
  { id: 'now-magnesium-glycinate', label: 'Recuperación', code: '200 mg Mg' },
];

export function HeroLab() {
  const { addToCart } = useStore();
  const [activeIdx, setActiveIdx] = useState(0);

  const pillars: ResolvedHeroPillar[] = HERO_PILLAR_IDS.flatMap((entry) => {
    const product = getProductById(entry.id);
    return product ? [{ ...entry, product }] : [];
  });

  const active = pillars[activeIdx] ?? pillars[0]!;
  const variant = active.product.variants[0]!;
  const costPerServing = getCostPerServing(variant.priceDop, variant.servings);

  return (
    <section className="relative flex min-h-[calc(100svh-68px)] flex-col justify-between border-b border-[#DDD8CE] bg-[#F4F2EE]">
      <div className="kx-wrap kx-hero-enter flex flex-1 items-center py-10 lg:py-14">
        <div className="grid w-full items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Crisp Swiss Editorial Proposition */}
          <div className="lg:col-span-6">
            <h1 className="font-display text-[clamp(2.5rem,5.2vw,4.5rem)] leading-[0.97] font-black tracking-[-0.035em] text-[#121211]">
              Suplementación original, dosificada con precisión.
            </h1>

            <p className="mt-5 max-w-[48ch] text-base leading-relaxed text-[#57534E] sm:text-lg">
              Fórmulas multi-marca selladas de fábrica para atletas en República
              Dominicana. Calcula tu protocolo según tu peso y horario, compara
              costo por porción y recibe en 24 horas.
            </p>

            {/* Single Hard Verifiable Fact Strip (clean grid, zero dangling pipes) */}
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-y border-[#DDD8CE] py-3 font-mono text-xs tabular-nums text-[#121211]">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#157347]" />
                12 fórmulas originales
              </span>
              <span>Santo Domingo 24 h</span>
              <span>Envío gratis ≥ RD$3,500</span>
            </div>

            {/* Two Clear Primary Actions */}
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/protocolo"
                className="kx-press inline-flex min-h-[50px] items-center justify-center gap-2 rounded-[3px] bg-[#A81D27] px-6 text-sm font-semibold text-white hover:bg-[#87151E]"
              >
                <span>Diseñar mi Protocolo</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/catalogo"
                className="kx-press inline-flex min-h-[50px] items-center justify-center gap-2 rounded-[3px] border border-[#121211] bg-transparent px-6 text-sm font-semibold text-[#121211] hover:bg-[#111214] hover:text-white"
              >
                <span>Explorar Catálogo</span>
              </Link>
            </div>
          </div>

          {/* Right Column: Live Performance Lab Product Specimen Stage */}
          <div className="lg:col-span-6">
            <div
              className="relative overflow-hidden rounded-[4px] border border-[#DDD8CE] transition-colors duration-300"
              style={{ backgroundColor: active.product.colorProfile.tint }}
            >
              {/* Top Specimen Telemetry Bar */}
              <div className="flex items-center justify-between border-b border-[#121211]/10 px-5 py-3 font-mono text-[11px] tabular-nums text-[#57534E]">
                <span>{active.product.brand}</span>
                <span>LOTE {active.product.batchSample.code}</span>
              </div>

              {/* Commanding Product Cutout Stage */}
              <div className="relative flex h-[310px] items-center justify-center px-8 py-6 sm:h-[370px]">
                {/* Architectural precision ruler at stage floor */}
                <div
                  aria-hidden="true"
                  className="kx-ruler-ticks-light pointer-events-none absolute inset-x-0 bottom-0 h-5 opacity-60"
                />

                <Link
                  key={active.product.id}
                  href={`/producto/${active.product.slug}`}
                  className="kx-stage-enter relative z-10 flex h-full w-full items-center justify-center"
                  aria-label={`Ver ${active.product.name}`}
                >
                  <ProductImage
                    src={active.product.cutoutImage ?? active.product.image}
                    alt={active.product.name}
                    priority
                    className="h-full w-full"
                    imgClassName="max-h-[270px] sm:max-h-[320px] drop-shadow-[0_24px_28px_rgba(18,18,17,0.20)]"
                  />
                </Link>
              </div>

              {/* Active Specimen Readout + Instant Add */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#121211]/10 bg-white/85 px-5 py-4">
                <div className="min-w-0">
                  <Link
                    href={`/producto/${active.product.slug}`}
                    className="font-display text-base font-bold tracking-tight text-[#121211] hover:text-[#A81D27]"
                  >
                    {active.product.shortName}
                  </Link>
                  <p className="mt-0.5 font-mono text-xs tabular-nums text-[#57534E]">
                    {variant.sizeLabel} · {formatDop(variant.priceDop)} ·{' '}
                    <strong className="text-[#121211]">
                      {formatDop(costPerServing)}/porción
                    </strong>
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <Link
                    href={`/producto/${active.product.slug}`}
                    className="kx-press inline-flex h-10 items-center rounded-[3px] border border-[#C4BDB1] bg-white px-3.5 text-xs font-semibold text-[#121211] hover:border-[#121211]"
                  >
                    Ficha técnica
                  </Link>
                  <button
                    type="button"
                    onClick={() =>
                      addToCart({
                        product: active.product,
                        variant,
                        flavor: active.product.flavors[0] ?? 'Estándar',
                      })
                    }
                    className="kx-press inline-flex h-10 items-center gap-1.5 rounded-[3px] bg-[#111214] px-3.5 text-xs font-semibold text-white hover:bg-[#A81D27]"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Añadir</span>
                  </button>
                </div>
              </div>

              {/* 4-Pillar Interactive Specimen Switcher */}
              <div
                role="tablist"
                aria-label="Seleccionar pilar de suplementación"
                className="grid grid-cols-2 border-t border-[#DDD8CE] bg-white sm:grid-cols-4 divide-x divide-y sm:divide-y-0 divide-[#DDD8CE]"
              >
                {pillars.map((pillar, idx) => {
                  const selected = idx === activeIdx;
                  return (
                    <button
                      key={pillar.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveIdx(idx)}
                      className={`kx-press flex min-h-[54px] flex-col items-start justify-center px-3.5 py-2.5 text-left ${
                        selected
                          ? 'bg-[#111214] text-white'
                          : 'bg-white text-[#57534E] hover:bg-[#F4F2EE] hover:text-[#121211]'
                      }`}
                    >
                      <span className="text-xs font-semibold">
                        {pillar.label}
                      </span>
                      <span
                        className={`font-mono text-[10px] tabular-nums ${
                          selected ? 'text-[#D6D3CE]' : 'text-[#78716C]'
                        }`}
                      >
                        {pillar.code}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Quiet Multi-Brand Authority Strip */}
      <div className="border-t border-[#DDD8CE] bg-white/75">
        <div className="kx-wrap flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-3.5">
          {BRANDS.map((brand) => (
            <Link
              key={brand}
              href={`/catalogo?marca=${encodeURIComponent(brand)}`}
              className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-[#57534E] hover:text-[#121211] transition-colors duration-150"
            >
              {brand}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
