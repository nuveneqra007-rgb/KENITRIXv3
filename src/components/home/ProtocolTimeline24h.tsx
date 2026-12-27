'use client';

import Link from 'next/link';
import { ArrowRight, Plus } from 'lucide-react';
import { useState } from 'react';
import { ClipTabs, type ClipTabItem } from '@/components/ui/ClipTabs';
import { ProductImage } from '@/components/ui/ProductImage';
import { useStore } from '@/context/StoreContext';
import { getProductById } from '@/data/products';
import { formatDop, getCostPerServing } from '@/lib/pricing';
import type { Product, ProtocolWindowId } from '@/types/store';

interface PhaseConfig {
  id: ProtocolWindowId;
  time: string;
  label: string;
  productId: string;
  objective: string;
  dosage: string;
  mechanism: string;
}

const PHASES: PhaseConfig[] = [
  {
    id: 'morning',
    time: '07:00',
    label: 'Base Diaria',
    productId: 'on-micronized-creatine',
    objective: 'Saturación celular de fosfocreatina y fuerza explosiva.',
    dosage: '5 g diarios con agua fría o café',
    mechanism:
      'El monohidrato micronizado mantiene reservas constantes de ATP en el músculo. Funciona por acumulación diaria, no por pico momentáneo.',
  },
  {
    id: 'pre',
    time: '17:30',
    label: 'Activación',
    productId: 'on-gold-standard-pre',
    objective: 'Enfoque mental limpio, retraso de fatiga y bombeo muscular.',
    dosage: '1 scoop · 20–30 min antes de entrenar',
    mechanism:
      '175 mg de cafeína de fuentes naturales junto a Beta-Alanina CarnoSyn® y L-Citrulina para sostener la intensidad sin bajón abrupto.',
  },
  {
    id: 'post',
    time: '19:00',
    label: 'Síntesis',
    productId: 'dymatize-iso100',
    objective: 'Reparación rápida de fibra muscular con digestión ultra ligera.',
    dosage: '1 scoop · 25 g proteína hidrolizada',
    mechanism:
      'Aislado hidrolizado con 2.7 g de Leucina y menos de 1 g de azúcar para activar la síntesis proteica sin inflamación ni lactosa pesada.',
  },
  {
    id: 'night',
    time: '22:30',
    label: 'Descanso',
    productId: 'now-magnesium-glycinate',
    objective: 'Relajación neuromuscular y sueño reparador profundo.',
    dosage: '2 cápsulas vegetales · 45 min antes de dormir',
    mechanism:
      'Magnesio quelado bisglicinato con BioPerine® de alta biodisponibilidad. Alivia calambres y calma el sistema nervioso tras sesiones intensas.',
  },
];

const TAB_ITEMS: ClipTabItem<ProtocolWindowId>[] = PHASES.map((p) => ({
  id: p.id,
  meta: p.time,
  label: p.label,
}));

/**
 * Signature Moment of KINETIX v3 (Obsidian Lab 24h Protocol Stage):
 * Single authored interactive moment on the homepage — zero scattered effects.
 */
export function ProtocolTimeline24h() {
  const { addToCart } = useStore();
  const [activePhaseId, setActivePhaseId] = useState<ProtocolWindowId>('morning');

  const activePhase =
    PHASES.find((p) => p.id === activePhaseId) ?? PHASES[0]!;
  const activeProduct: Product | undefined = getProductById(
    activePhase.productId
  );

  if (!activeProduct) return null;

  const baseVariant = activeProduct.variants[0]!;
  const dailyCost = getCostPerServing(
    baseVariant.priceDop,
    baseVariant.servings
  );
  const activeIndex = PHASES.findIndex((p) => p.id === activePhaseId);

  return (
    <section className="relative overflow-hidden border-b border-[#272A30] bg-[#111214] py-20 text-[#F4F2EE] lg:py-28">
      <div className="kx-wrap">
        {/* Top Row: Heading + Clip-Path 24h Phase Switcher */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-[560px]">
            <h2 className="font-display text-[clamp(2rem,4vw,3.25rem)] leading-[1.02] font-black tracking-[-0.03em] text-white">
              Tu protocolo de 24 horas, cada dosis en su ventana.
            </h2>
            <p className="mt-3.5 text-sm leading-relaxed text-[#A6A29B] sm:text-base">
              Selecciona cada fase del día para ver el suplemento adecuado, su
              función fisiológica y el costo exacto por día en RD.
            </p>
          </div>

          <ClipTabs
            items={TAB_ITEMS}
            activeId={activePhaseId}
            onChange={setActivePhaseId}
            variant="dark"
            ariaLabel="Ventanas del protocolo de 24 horas"
            className="w-full lg:w-auto"
          />
        </div>

        {/* Main Obsidian Stage */}
        <div className="mt-10 grid items-center gap-8 rounded-[4px] border border-[#272A30] bg-[#191B1F] p-6 sm:p-8 lg:mt-12 lg:grid-cols-12 lg:gap-10 lg:p-10">
          {/* Left: Real Alpha Cutout Tub on Precision Calibrated Floor */}
          <div className="relative flex h-[280px] flex-col items-center justify-center overflow-hidden rounded-[4px] border border-[#272A30] bg-[#111214] px-6 py-8 sm:h-[340px] lg:col-span-5">
            {/* Subtle warm overhead studio falloff (no neon/purple) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at 50% 35%, rgba(244,242,238,0.09) 0%, rgba(17,18,20,0) 68%)',
              }}
            />

            <div className="absolute top-4 left-4 right-4 flex items-center justify-between font-mono text-[11px] tabular-nums text-[#A6A29B]">
              <span>{activePhase.time} H</span>
              <span>LOTE {activeProduct.batchSample.code}</span>
            </div>

            <div
              key={activeProduct.id}
              className="kx-stage-enter relative z-10 flex h-full w-full items-center justify-center pt-4"
            >
              <ProductImage
                src={activeProduct.cutoutImage ?? activeProduct.image}
                alt={activeProduct.name}
                onDarkSurface
                className="h-full w-full"
                imgClassName="max-h-[245px] drop-shadow-[0_24px_30px_rgba(0,0,0,0.65)]"
              />
            </div>

            <div
              aria-hidden="true"
              className="kx-ruler-ticks pointer-events-none absolute inset-x-0 bottom-0 h-5"
            />
          </div>

          {/* Right: Clinical Telemetry & Direct Action */}
          <div className="flex flex-col lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#272A30] pb-4">
              <div>
                <p className="font-mono text-xs tabular-nums text-[#D6D3CE]">
                  {activeProduct.brand} · {activePhase.time} ({activePhase.label})
                </p>
                <h3 className="mt-1 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  {activeProduct.name}
                </h3>
              </div>
              <div className="text-left sm:text-right">
                <p className="font-mono text-xl font-bold tabular-nums text-white">
                  {formatDop(dailyCost)}
                  <span className="text-xs font-normal text-[#A6A29B]">
                    /día
                  </span>
                </p>
                <p className="font-mono text-[11px] tabular-nums text-[#A6A29B]">
                  Envase {baseVariant.sizeLabel} ({formatDop(baseVariant.priceDop)})
                </p>
              </div>
            </div>

            <p className="mt-5 text-base font-medium text-[#F4F2EE]">
              {activePhase.objective}
            </p>
            <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-[#A6A29B]">
              {activePhase.mechanism}
            </p>

            {/* Structured Tabular Specs Row */}
            <dl className="mt-6 grid grid-cols-2 gap-4 border-y border-[#272A30] py-4 sm:grid-cols-3">
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-wider text-[#A6A29B]">
                  Dosis de fase
                </dt>
                <dd className="mt-1 font-mono text-xs font-semibold text-white">
                  {activePhase.dosage}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-wider text-[#A6A29B]">
                  {activeProduct.keyMetricLabel}
                </dt>
                <dd className="mt-1 font-mono text-xs font-semibold tabular-nums text-white">
                  {activeProduct.keyMetricValue}
                </dd>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <dt className="font-mono text-[10px] uppercase tracking-wider text-[#A6A29B]">
                  Rendimiento envase
                </dt>
                <dd className="mt-1 font-mono text-xs font-semibold tabular-nums text-white">
                  {baseVariant.servings} porciones
                </dd>
              </div>
            </dl>

            {/* Actions */}
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={() =>
                  addToCart({
                    product: activeProduct,
                    variant: baseVariant,
                    flavor: activeProduct.flavors[0] ?? 'Estándar',
                    fromStack: true,
                  })
                }
                className="kx-press inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[3px] bg-[#A81D27] px-5 text-sm font-semibold text-white hover:bg-[#87151E]"
              >
                <Plus className="h-4 w-4" />
                <span>Añadir esta fase a mi bolsa</span>
              </button>

              <Link
                href="/protocolo"
                className="kx-press inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[3px] border border-[#3B3F47] px-5 text-sm font-semibold text-[#F4F2EE] hover:border-white hover:bg-white hover:text-[#111214]"
              >
                <span>Calibrar según mi peso</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* Continuous 24h Progress Track */}
        <div className="mt-6 flex items-center gap-3 font-mono text-[11px] tabular-nums text-[#A6A29B]">
          <span>00:00</span>
          <div className="relative h-1 flex-1 overflow-hidden rounded-[2px] bg-[#272A30]">
            <div
              className="h-full bg-[#A81D27] transition-[width] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)]"
              style={{ width: `${((activeIndex + 1) / PHASES.length) * 100}%` }}
            />
          </div>
          <span>24:00</span>
        </div>
      </div>
    </section>
  );
}
