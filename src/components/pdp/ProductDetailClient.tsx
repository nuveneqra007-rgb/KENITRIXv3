'use client';

import Link from 'next/link';
import {
  Check,
  ChevronRight,
  Plus,
  RefreshCw,
  Scale,
  Truck,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { ProductCard } from '@/components/catalog/ProductCard';
import { ClipTabs, type ClipTabItem } from '@/components/ui/ClipTabs';
import { ProductImage } from '@/components/ui/ProductImage';
import { useStore } from '@/context/StoreContext';
import {
  formatServingsLabel,
  getVariantScale,
  getVolumeSavingsPct,
} from '@/lib/catalog-metrics';
import {
  formatDop,
  getCostPerServing,
  SUBSCRIPTION_DISCOUNT_RATE,
} from '@/lib/pricing';
import { calculateProductDosageGuidance } from '@/lib/protocol-engine';
import type { Product } from '@/types/store';

type PdpTabId = 'clinical' | 'dosage' | 'shipping';

const PDP_TABS: ClipTabItem<PdpTabId>[] = [
  { id: 'clinical', label: 'Perfil Nutricional' },
  { id: 'dosage', label: 'Calculadora de Dosis' },
  { id: 'shipping', label: 'Envío RD & Garantía' },
];

interface ProductDetailClientProps {
  product: Product;
  complementaryProducts: Product[];
}

export function ProductDetailClient({
  product,
  complementaryProducts,
}: ProductDetailClientProps) {
  const { addToCart, compareIds, toggleCompare } = useStore();
  const [variantIdx, setVariantIdx] = useState(0);
  const [flavor, setFlavor] = useState(product.flavors[0] ?? 'Estándar');
  const [purchaseMode, setPurchaseMode] = useState<'once' | 'sub'>('once');
  const [activeTab, setActiveTab] = useState<PdpTabId>('clinical');

  // Dosage Calculator State
  const [weightValue, setWeightValue] = useState(170);
  const [weightUnit, setWeightUnit] = useState<'lb' | 'kg'>('lb');
  const [daysPerWeek, setDaysPerWeek] = useState(4);

  // Sticky Mobile CTA visibility
  const primaryCtaRef = useRef<HTMLDivElement | null>(null);
  const [showStickyMobile, setShowStickyMobile] = useState(false);

  useEffect(() => {
    const el = primaryCtaRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setShowStickyMobile(!entry.isIntersecting);
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const baseVariant = product.variants[0]!;
  const activeVariant = product.variants[variantIdx] ?? baseVariant;
  const isSubscription = purchaseMode === 'sub';
  const subPrice = Math.round(
    activeVariant.priceDop * (1 - SUBSCRIPTION_DISCOUNT_RATE)
  );
  const subSavings = activeVariant.priceDop - subPrice;
  const effectivePrice = isSubscription ? subPrice : activeVariant.priceDop;
  const costPerServing = getCostPerServing(
    effectivePrice,
    activeVariant.servings
  );
  const savingsPct = getVolumeSavingsPct(product, activeVariant);
  const bottleScale = getVariantScale(variantIdx, product.variants.length);
  const isCompared = compareIds.includes(product.id);

  const dosageGuidance = calculateProductDosageGuidance(
    product,
    activeVariant,
    weightValue,
    weightUnit,
    daysPerWeek
  );

  const handleAdd = () => {
    addToCart(
      {
        product,
        variant: activeVariant,
        flavor,
        isSubscription,
      },
      true
    );
  };

  return (
    <div className="bg-[#FBFBF9] pb-24 lg:pb-16">
      <div className="kx-wrap py-8 lg:py-12">
        {/* Breadcrumb */}
        <nav
          aria-label="Ruta de navegación"
          className="flex flex-wrap items-center gap-1.5 text-xs text-[#5A5A56]"
        >
          <Link href="/" className="hover:text-[#0E0E0E]">
            Inicio
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-[#CECEC6]" />
          <Link href="/#catalogo" className="hover:text-[#0E0E0E]">
            Catálogo
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-[#CECEC6]" />
          <Link
            href={`/catalogo?categoria=${encodeURIComponent(product.category)}`}
            className="hover:text-[#0E0E0E]"
          >
            {product.category}
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-[#CECEC6]" />
          <span className="font-medium text-[#0E0E0E]">{product.shortName}</span>
        </nav>

        {/* Main 2-Column Flagship Split */}
        <div className="mt-6 grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left: Unified Monochrome Product Stage */}
          <div className="lg:sticky lg:top-[84px] lg:col-span-6">
            <div className="relative overflow-hidden rounded-[4px] border border-[#E6E6E0] bg-[#F1F1EC]">
              {savingsPct !== null ? (
                <span className="absolute top-4 left-4 z-10 rounded-[2px] border border-[#CECEC6] bg-white px-2.5 py-1 text-[11px] font-medium tabular-nums text-[#0E0E0E]">
                  −{savingsPct}% / serv vs {baseVariant.sizeLabel}
                </span>
              ) : null}

              <div className="relative flex h-[360px] flex-col items-center justify-end px-8 pt-12 pb-10 sm:h-[460px]">
                <div
                  className="flex h-[86%] w-full items-end justify-center"
                  style={{
                    transform: `scale(${bottleScale})`,
                    transformOrigin: 'bottom center',
                    transition: 'transform 280ms cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                >
                  <ProductImage
                    src={product.cutoutImage ?? product.image}
                    alt={product.name}
                    priority
                    className="h-full w-full"
                    imgClassName="max-h-[330px] object-bottom"
                  />
                </div>
                <span
                  aria-hidden="true"
                  className="pointer-events-none -mt-1.5 block h-3 w-[56%] rounded-full"
                  style={{
                    background:
                      'radial-gradient(ellipse at center, rgba(14,14,14,0.22) 0%, rgba(14,14,14,0.06) 52%, rgba(14,14,14,0) 76%)',
                  }}
                />
              </div>

              <div className="grid grid-cols-2 divide-x divide-[#E6E6E0] border-t border-[#E6E6E0] bg-white text-xs tabular-nums">
                <div className="px-5 py-3.5">
                  <p className="text-[10.5px] font-medium uppercase tracking-[0.06em] text-[#8B8B85]">
                    Presentación
                  </p>
                  <p className="mt-0.5 font-semibold text-[#0E0E0E]">
                    {activeVariant.sizeLabel} ·{' '}
                    {formatServingsLabel(activeVariant.servings)}
                  </p>
                </div>
                <div className="px-5 py-3.5">
                  <p className="text-[10.5px] font-medium uppercase tracking-[0.06em] text-[#8B8B85]">
                    Garantía
                  </p>
                  <p className="mt-0.5 font-semibold text-[#0E0E0E]">
                    Original sellado de fábrica
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Conversion Buy Box */}
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#5A5A56]">
              <span className="font-medium uppercase tracking-[0.06em]">
                {product.brand}
              </span>
              <span className="tabular-nums">
                {activeVariant.stock <= 10
                  ? `Quedan ${activeVariant.stock} uds disponibles`
                  : `Disponible en RD (${activeVariant.stock} uds)`}
              </span>
            </div>

            <h1 className="mt-2 font-display text-[clamp(2rem,3.6vw,2.9rem)] leading-[1.03] font-bold tracking-[-0.035em] text-[#0E0E0E]">
              {product.name}
            </h1>

            <p className="mt-2 text-sm font-medium text-[#5A5A56] sm:text-base">
              {product.subtitle}
            </p>

            <p className="mt-4 max-w-[60ch] text-sm leading-relaxed text-[#5A5A56]">
              {product.shortDescription}
            </p>

            {/* Live Pricing & Cost-Per-Serving Bar */}
            <div className="mt-6 flex flex-wrap items-baseline justify-between gap-4 border-y border-[#E6E6E0] py-4">
              <div>
                <div className="flex items-baseline gap-2.5">
                  <span className="font-display text-3xl font-bold tracking-[-0.03em] tabular-nums text-[#0E0E0E]">
                    {formatDop(effectivePrice)}
                  </span>
                  {isSubscription ? (
                    <span className="text-sm tabular-nums text-[#8B8B85] line-through">
                      {formatDop(activeVariant.priceDop)}
                    </span>
                  ) : null}
                </div>
                <p className="mt-1 text-xs tabular-nums text-[#5A5A56]">
                  <strong className="font-semibold text-[#0E0E0E]">
                    {formatDop(costPerServing)} / serv
                  </strong>{' '}
                  · {formatServingsLabel(activeVariant.servings)} (
                  {activeVariant.sizeLabel})
                </p>
              </div>

              <button
                type="button"
                onClick={() => toggleCompare(product.id)}
                aria-pressed={isCompared}
                className={`kx-press inline-flex h-10 items-center gap-1.5 rounded-[3px] border px-3 text-xs font-medium ${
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
            </div>

            {/* Size Selector */}
            {product.variants.length > 1 ? (
              <div className="mt-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#5A5A56]">
                  Presentación
                </p>
                <div className="mt-2.5 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                  {product.variants.map((variant, idx) => {
                    const selected = idx === variantIdx;
                    const unitCost = getCostPerServing(
                      variant.priceDop,
                      variant.servings
                    );
                    const pct = getVolumeSavingsPct(product, variant);
                    return (
                      <button
                        key={variant.id}
                        type="button"
                        onClick={() => setVariantIdx(idx)}
                        className={`kx-press flex flex-col items-start rounded-[3px] border p-3 text-left ${
                          selected
                            ? 'border-[#0E0E0E] bg-[#0E0E0E] text-white'
                            : 'border-[#E6E6E0] bg-white text-[#0E0E0E] hover:border-[#0E0E0E]'
                        }`}
                      >
                        <div className="flex w-full items-center justify-between gap-1">
                          <span className="font-display text-sm font-bold tabular-nums">
                            {variant.sizeLabel}
                          </span>
                          {pct !== null ? (
                            <span
                              className={`text-[10px] font-semibold tabular-nums ${
                                selected ? 'text-[#CECEC6]' : 'text-[#5A5A56]'
                              }`}
                            >
                              −{pct}%
                            </span>
                          ) : null}
                        </div>
                        <span
                          className={`mt-0.5 text-[11px] tabular-nums ${
                            selected ? 'text-[#CECEC6]' : 'text-[#5A5A56]'
                          }`}
                        >
                          {formatDop(unitCost)} / serv · {variant.servings} serv
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              <p className="mt-6 text-xs font-medium tabular-nums text-[#8B8B85]">
                Presentación única: {activeVariant.sizeLabel} (
                {activeVariant.servings} servicios)
              </p>
            )}

            {/* Flavor Selector */}
            {product.flavors.length > 1 ? (
              <div className="mt-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#5A5A56]">
                  Sabor:{' '}
                  <strong className="font-semibold text-[#0E0E0E]">
                    {flavor}
                  </strong>
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {product.flavors.map((itemFlavor) => {
                    const selected = flavor === itemFlavor;
                    return (
                      <button
                        key={itemFlavor}
                        type="button"
                        onClick={() => setFlavor(itemFlavor)}
                        className={`kx-press min-h-[40px] rounded-[3px] border px-3.5 text-xs font-medium ${
                          selected
                            ? 'border-[#0E0E0E] bg-[#0E0E0E] text-white'
                            : 'border-[#E6E6E0] bg-white text-[#5A5A56] hover:border-[#0E0E0E] hover:text-[#0E0E0E]'
                        }`}
                      >
                        {itemFlavor}
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : null}

            {/* Purchase Mode: One-Time vs. 30-Day Replenishment */}
            <div className="mt-6 space-y-2.5">
              <button
                type="button"
                onClick={() => setPurchaseMode('once')}
                className={`kx-press flex w-full items-center justify-between rounded-[4px] border p-4 text-left ${
                  purchaseMode === 'once'
                    ? 'border-[#0E0E0E] bg-white'
                    : 'border-[#E6E6E0] bg-white/60 text-[#5A5A56] hover:border-[#CECEC6]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`flex h-4 w-4 items-center justify-center rounded-full border ${
                      purchaseMode === 'once'
                        ? 'border-[#0E0E0E]'
                        : 'border-[#CECEC6]'
                    }`}
                  >
                    {purchaseMode === 'once' ? (
                      <span className="h-2 w-2 rounded-full bg-[#0E0E0E]" />
                    ) : null}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-[#0E0E0E]">
                      Compra única
                    </p>
                    <p className="text-xs text-[#5A5A56]">
                      Aplica −10 % con 2 productos o −15 % con 3 en bolsa.
                    </p>
                  </div>
                </div>
                <span className="font-display text-sm font-bold tabular-nums text-[#0E0E0E]">
                  {formatDop(activeVariant.priceDop)}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setPurchaseMode('sub')}
                className={`kx-press flex w-full items-center justify-between rounded-[4px] border p-4 text-left ${
                  purchaseMode === 'sub'
                    ? 'border-[#0E0E0E] bg-white'
                    : 'border-[#E6E6E0] bg-white/60 text-[#5A5A56] hover:border-[#CECEC6]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`flex h-4 w-4 items-center justify-center rounded-full border ${
                      purchaseMode === 'sub'
                        ? 'border-[#0E0E0E]'
                        : 'border-[#CECEC6]'
                    }`}
                  >
                    {purchaseMode === 'sub' ? (
                      <span className="h-2 w-2 rounded-full bg-[#0E0E0E]" />
                    ) : null}
                  </span>
                  <div>
                    <p className="flex items-center gap-2 text-sm font-semibold text-[#0E0E0E]">
                      <RefreshCw className="h-3.5 w-3.5 text-[#0E0E0E]" />
                      <span>Reposición cada 30 días (−12 %)</span>
                    </p>
                    <p className="text-xs text-[#5A5A56]">
                      Ahorras {formatDop(subSavings)} hoy · Cambia sabor o pausa
                      por WhatsApp cuando quieras.
                    </p>
                  </div>
                </div>
                <span className="font-display text-sm font-bold tabular-nums text-[#0E0E0E]">
                  {formatDop(subPrice)}
                </span>
              </button>
            </div>

            {/* Primary CTA */}
            <div ref={primaryCtaRef} className="mt-6">
              <button
                type="button"
                onClick={handleAdd}
                className="kx-press flex min-h-[52px] w-full items-center justify-center gap-2 rounded-[3px] bg-[#0E0E0E] px-6 text-sm font-semibold text-white hover:bg-[#262624]"
              >
                <Plus className="h-4 w-4" />
                <span className="tabular-nums">
                  Agregar a la bolsa · {formatDop(effectivePrice)}
                </span>
              </button>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#5A5A56]">
                <span className="inline-flex items-center gap-1.5">
                  <Truck className="h-3.5 w-3.5 text-[#0E0E0E]" />
                  Santo Domingo en 24 h · Gratis desde RD$3,500
                </span>
                <Link
                  href="/#envios"
                  className="font-medium text-[#0E0E0E] underline underline-offset-4 hover:opacity-70"
                >
                  Envíos y pagos RD
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Below the Fold: Nutritional Profile + Dosage Calculator + RD Shipping Tabs */}
        <section className="mt-16 border-t border-[#E6E6E0] pt-12 lg:mt-20">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#0E0E0E]">
              Especificación y Dosificación
            </h2>
            <ClipTabs
              items={PDP_TABS}
              activeId={activeTab}
              onChange={setActiveTab}
              variant="light"
              ariaLabel="Secciones técnicas del producto"
            />
          </div>

          <div
            role="tabpanel"
            aria-label="Detalle técnico seleccionado"
            className="mt-8 rounded-[4px] border border-[#E6E6E0] bg-white p-6 sm:p-8"
          >
            {activeTab === 'clinical' ? (
              <div className="grid gap-10 lg:grid-cols-12">
                <div className="lg:col-span-6">
                  <h3 className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#8B8B85]">
                    Perfil Nutricional por Porción ({product.servingSize})
                  </h3>
                  <dl className="mt-4 divide-y divide-[#E6E6E0] border-y border-[#E6E6E0]">
                    {product.macros.map((macro) => (
                      <div
                        key={macro.label}
                        className="flex items-center justify-between py-3 text-sm"
                      >
                        <dt className="text-[#5A5A56]">{macro.label}</dt>
                        <dd className="font-semibold tabular-nums text-[#0E0E0E]">
                          {macro.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div className="lg:col-span-6">
                  <h3 className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#8B8B85]">
                    Ingredientes Declarados
                  </h3>
                  <ul className="mt-4 space-y-2.5 text-sm text-[#0E0E0E]">
                    {product.ingredients.map((ing) => (
                      <li
                        key={ing}
                        className="flex items-start gap-2.5 border-b border-[#E6E6E0] pb-2.5 last:border-b-0"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0E0E0E]"
                        />
                        <span>{ing}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 rounded-[3px] border border-[#E6E6E0] bg-[#FBFBF9] p-4 text-xs leading-relaxed text-[#5A5A56]">
                    <p className="font-semibold text-[#0E0E0E]">Modo de uso:</p>
                    <p className="mt-1">{product.usageProtocol}</p>
                  </div>
                </div>
              </div>
            ) : null}

            {activeTab === 'dosage' ? (
              <div className="grid items-start gap-8 lg:grid-cols-12">
                <div className="space-y-5 lg:col-span-5">
                  <div>
                    <label
                      htmlFor="kx-pdp-weight"
                      className="block text-[11px] font-semibold uppercase tracking-[0.06em] text-[#5A5A56]"
                    >
                      Tu peso corporal
                    </label>
                    <div className="mt-2 flex gap-2">
                      <input
                        id="kx-pdp-weight"
                        type="number"
                        min={40}
                        max={350}
                        value={weightValue}
                        onChange={(e) =>
                          setWeightValue(Number(e.target.value) || 0)
                        }
                        className="h-11 w-full rounded-[3px] border border-[#E6E6E0] bg-[#FBFBF9] px-3 text-base font-semibold tabular-nums text-[#0E0E0E] focus:border-[#0E0E0E] focus:outline-none"
                      />
                      <div className="inline-flex rounded-[3px] border border-[#E6E6E0] bg-[#F1F1EC] p-0.5">
                        {(['lb', 'kg'] as const).map((unit) => (
                          <button
                            key={unit}
                            type="button"
                            onClick={() => {
                              if (unit === weightUnit) return;
                              setWeightUnit(unit);
                              setWeightValue((prev) =>
                                unit === 'kg'
                                  ? Math.round(prev / 2.20462)
                                  : Math.round(prev * 2.20462)
                              );
                            }}
                            className={`kx-press min-w-[44px] rounded-[2px] text-xs font-semibold uppercase ${
                              weightUnit === unit
                                ? 'bg-[#0E0E0E] text-white'
                                : 'text-[#5A5A56]'
                            }`}
                          >
                            {unit}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#5A5A56]">
                      Días de entrenamiento / semana
                    </p>
                    <div className="mt-2 grid grid-cols-4 gap-2">
                      {[3, 4, 5, 6].map((days) => (
                        <button
                          key={days}
                          type="button"
                          onClick={() => setDaysPerWeek(days)}
                          className={`kx-press min-h-[40px] rounded-[3px] border text-xs font-semibold tabular-nums ${
                            daysPerWeek === days
                              ? 'border-[#0E0E0E] bg-[#0E0E0E] text-white'
                              : 'border-[#E6E6E0] bg-[#FBFBF9] text-[#5A5A56] hover:border-[#0E0E0E]'
                          }`}
                        >
                          {days}d
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="rounded-[4px] border border-[#262624] bg-[#0E0E0E] p-6 text-white lg:col-span-7">
                  <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#262624] pb-4">
                    <h3 className="font-display text-lg font-bold text-white">
                      Cálculo para {activeVariant.sizeLabel}
                    </h3>
                    <span className="text-sm font-semibold tabular-nums text-[#CECEC6]">
                      ~{dosageGuidance.estimatedDays} días de rendimiento
                    </span>
                  </div>

                  <p className="mt-4 text-sm font-medium leading-relaxed text-white">
                    {dosageGuidance.primaryLine}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#CECEC6]">
                    {dosageGuidance.secondaryLine}
                  </p>

                  <p className="mt-5 border-t border-[#262624] pt-3 text-[11px] text-[#8B8B85]">
                    Cálculo orientativo basado en guías deportivas estándar. No
                    sustituye evaluación médica ni nutricional clínica.
                  </p>
                </div>
              </div>
            ) : null}

            {activeTab === 'shipping' ? (
              <div className="grid gap-8 lg:grid-cols-12">
                <div className="lg:col-span-6">
                  <h3 className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#8B8B85]">
                    Garantía de producto original
                  </h3>
                  <ul className="mt-4 space-y-3 text-sm text-[#5A5A56]">
                    <li className="border-b border-[#E6E6E0] pb-3">
                      <strong className="font-semibold text-[#0E0E0E]">
                        Sellado de fábrica:
                      </strong>{' '}
                      {product.batchSample.sealType}.
                    </li>
                    <li className="border-b border-[#E6E6E0] pb-3">
                      <strong className="font-semibold text-[#0E0E0E]">
                        Origen:
                      </strong>{' '}
                      {product.batchSample.origin}.
                    </li>
                    <li>
                      <strong className="font-semibold text-[#0E0E0E]">
                        Conservación:
                      </strong>{' '}
                      {product.batchSample.storageSpec}.
                    </li>
                  </ul>
                </div>

                <div className="lg:col-span-6">
                  <h3 className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#8B8B85]">
                    Despacho en República Dominicana
                  </h3>
                  <ul className="mt-4 space-y-3 text-sm text-[#5A5A56]">
                    <li className="border-b border-[#E6E6E0] pb-3">
                      <strong className="font-semibold text-[#0E0E0E]">
                        Gran Santo Domingo (24 h):
                      </strong>{' '}
                      Mensajería directa con pago contra entrega (efectivo) o
                      transferencia Popular / BHD / Banreservas.
                    </li>
                    <li className="border-b border-[#E6E6E0] pb-3">
                      <strong className="font-semibold text-[#0E0E0E]">
                        Santiago e Interior (24–48 h):
                      </strong>{' '}
                      Envío asegurado por MetroPac o Caribe Tours con número de
                      guía inmediato.
                    </li>
                    <li>
                      <strong className="font-semibold text-[#0E0E0E]">
                        Envío gratis:
                      </strong>{' '}
                      Automático en pedidos desde RD$3,500 en todo el país.
                    </li>
                  </ul>
                </div>
              </div>
            ) : null}
          </div>
        </section>

        {/* Complementary Products */}
        <section className="mt-16 border-t border-[#E6E6E0] pt-12">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-[#0E0E0E]">
                Combina para activar −10 % o −15 %
              </h2>
              <p className="mt-1 text-sm text-[#5A5A56]">
                Fórmulas complementarias disponibles en inventario RD.
              </p>
            </div>
            <Link
              href="/#catalogo"
              className="kx-link-draw text-sm font-semibold text-[#0E0E0E]"
            >
              Ver catálogo completo
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {complementaryProducts.map((comp) => (
              <ProductCard key={comp.id} product={comp} />
            ))}
          </div>
        </section>
      </div>

      {/* Sticky Mobile Conversion Bar */}
      {showStickyMobile ? (
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[#E6E6E0] bg-white/95 px-4 py-3 backdrop-blur-sm lg:hidden">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="truncate text-xs font-bold text-[#0E0E0E]">
                {product.shortName} · {activeVariant.sizeLabel}
              </p>
              <p className="text-xs font-semibold tabular-nums text-[#5A5A56]">
                {formatDop(effectivePrice)} · {formatDop(costPerServing)} / serv
              </p>
            </div>
            <button
              type="button"
              onClick={handleAdd}
              className="kx-press flex h-11 shrink-0 items-center gap-1.5 rounded-[3px] bg-[#0E0E0E] px-4 text-xs font-semibold text-white hover:bg-[#262624]"
            >
              <Plus className="h-4 w-4" />
              <span>Agregar</span>
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
