'use client';

import Link from 'next/link';
import {
  Check,
  ChevronRight,
  Plus,
  RefreshCw,
  Scale,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { ProductCard } from '@/components/catalog/ProductCard';
import { ClipTabs, type ClipTabItem } from '@/components/ui/ClipTabs';
import { ProductImage } from '@/components/ui/ProductImage';
import { useStore } from '@/context/StoreContext';
import {
  formatDop,
  getCostPerServing,
  SUBSCRIPTION_DISCOUNT_RATE,
} from '@/lib/pricing';
import { calculateProductDosageGuidance } from '@/lib/protocol-engine';
import type { Product } from '@/types/store';

type PdpTabId = 'clinical' | 'dosage' | 'shipping';

const PDP_TABS: ClipTabItem<PdpTabId>[] = [
  { id: 'clinical', label: 'Transparencia Clínica' },
  { id: 'dosage', label: 'Calculadora de Dosis' },
  { id: 'shipping', label: 'Envío RD & Lote' },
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

  const activeVariant = product.variants[variantIdx] ?? product.variants[0]!;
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
    <div className="pb-24 lg:pb-16">
      <div className="kx-wrap py-8 lg:py-12">
        {/* Breadcrumb */}
        <nav
          aria-label="Ruta de navegación"
          className="flex flex-wrap items-center gap-1.5 font-mono text-xs text-[#57534E]"
        >
          <Link href="/" className="hover:text-[#121211]">
            Inicio
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-[#C4BDB1]" />
          <Link href="/catalogo" className="hover:text-[#121211]">
            Catálogo
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-[#C4BDB1]" />
          <Link
            href={`/catalogo?categoria=${encodeURIComponent(product.category)}`}
            className="hover:text-[#121211]"
          >
            {product.category}
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-[#C4BDB1]" />
          <span className="text-[#121211]">{product.shortName}</span>
        </nav>

        {/* Main 2-Column Flagship Split */}
        <div className="mt-6 grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left: Commanding Product Stage + Batch Verification Strip */}
          <div className="lg:col-span-6 lg:sticky lg:top-[88px]">
            <div
              className="relative overflow-hidden rounded-[4px] border border-[#DDD8CE]"
              style={{ backgroundColor: product.colorProfile.tint }}
            >
              <div className="flex items-center justify-between border-b border-[#121211]/10 px-5 py-3 font-mono text-[11px] tabular-nums text-[#57534E]">
                <span>{product.sku}</span>
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#157347]">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>Original Sellado</span>
                </span>
              </div>

              <div className="relative flex h-[340px] items-center justify-center p-8 sm:h-[440px]">
                <ProductImage
                  src={product.cutoutImage ?? product.image}
                  alt={product.name}
                  priority
                  className="h-full w-full"
                  imgClassName="max-h-[340px] drop-shadow-[0_24px_30px_rgba(18,18,17,0.18)]"
                />
                <div
                  aria-hidden="true"
                  className="kx-ruler-ticks-light pointer-events-none absolute inset-x-0 bottom-0 h-5 opacity-55"
                />
              </div>

              <div className="grid grid-cols-2 divide-x divide-[#121211]/10 border-t border-[#121211]/10 bg-white/80 font-mono text-[11px] tabular-nums">
                <div className="px-4 py-3">
                  <p className="text-[10px] uppercase text-[#57534E]">
                    Lote vigente RD
                  </p>
                  <p className="mt-0.5 font-semibold text-[#121211]">
                    {product.batchSample.code} · Vence{' '}
                    {product.batchSample.expiresAt}
                  </p>
                </div>
                <div className="px-4 py-3">
                  <p className="text-[10px] uppercase text-[#57534E]">
                    Ventana óptima
                  </p>
                  <p className="mt-0.5 font-semibold text-[#121211]">
                    {product.protocolTimeLabel} · {product.protocolPhaseLabel}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Conversion Buy Box */}
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs uppercase tracking-wider text-[#57534E]">
              <span>{product.brand}</span>
              <span
                className={
                  activeVariant.stock <= 10
                    ? 'font-semibold text-[#B45309]'
                    : 'text-[#157347]'
                }
              >
                {activeVariant.stock <= 10
                  ? `Quedan ${activeVariant.stock} uds en depósito`
                  : `En stock RD (${activeVariant.stock} uds)`}
              </span>
            </div>

            <h1 className="mt-2 font-display text-[clamp(2rem,3.6vw,2.9rem)] leading-[1.03] font-black tracking-[-0.03em] text-[#121211]">
              {product.name}
            </h1>

            <p className="mt-2 text-sm font-medium text-[#57534E] sm:text-base">
              {product.subtitle}
            </p>

            <p className="mt-4 max-w-[60ch] text-sm leading-relaxed text-[#57534E]">
              {product.shortDescription}
            </p>

            {/* Live Pricing & Cost-Per-Serving Bar */}
            <div className="mt-6 flex flex-wrap items-baseline justify-between gap-4 border-y border-[#DDD8CE] py-4">
              <div>
                <div className="flex items-baseline gap-2.5">
                  <span className="font-mono text-3xl font-bold tabular-nums text-[#121211]">
                    {formatDop(effectivePrice)}
                  </span>
                  {isSubscription ? (
                    <span className="font-mono text-sm tabular-nums text-[#78716C] line-through">
                      {formatDop(activeVariant.priceDop)}
                    </span>
                  ) : null}
                </div>
                <p className="mt-1 font-mono text-xs tabular-nums text-[#57534E]">
                  <strong className="text-[#121211]">
                    {formatDop(costPerServing)} por porción
                  </strong>{' '}
                  · {activeVariant.servings} servicios ({activeVariant.sizeLabel})
                </p>
              </div>

              <button
                type="button"
                onClick={() => toggleCompare(product.id)}
                aria-pressed={isCompared}
                className={`kx-press inline-flex h-10 items-center gap-1.5 rounded-[3px] border px-3 font-mono text-xs font-medium ${
                  isCompared
                    ? 'border-[#111214] bg-[#111214] text-white'
                    : 'border-[#DDD8CE] bg-white text-[#57534E] hover:border-[#121211] hover:text-[#121211]'
                }`}
              >
                {isCompared ? (
                  <Check className="h-3.5 w-3.5" />
                ) : (
                  <Scale className="h-3.5 w-3.5" />
                )}
                <span>{isCompared ? 'En comparador' : 'Comparar'}</span>
              </button>
            </div>

            {/* Size Selector */}
            <div className="mt-6">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#57534E]">
                Presentación / Peso
              </p>
              <div className="mt-2.5 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {product.variants.map((variant, idx) => {
                  const selected = idx === variantIdx;
                  const unitCost = getCostPerServing(
                    variant.priceDop,
                    variant.servings
                  );
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => setVariantIdx(idx)}
                      className={`kx-press flex flex-col items-start rounded-[3px] border p-3 text-left ${
                        selected
                          ? 'border-[#111214] bg-[#111214] text-white'
                          : 'border-[#DDD8CE] bg-white text-[#121211] hover:border-[#C4BDB1]'
                      }`}
                    >
                      <span className="font-mono text-sm font-bold tabular-nums">
                        {variant.sizeLabel}
                      </span>
                      <span
                        className={`mt-0.5 font-mono text-[11px] tabular-nums ${
                          selected ? 'text-[#D6D3CE]' : 'text-[#57534E]'
                        }`}
                      >
                        {formatDop(unitCost)}/serv · {variant.servings}d
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Flavor Selector */}
            <div className="mt-5">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#57534E]">
                Sabor / Formato:{' '}
                <strong className="text-[#121211]">{flavor}</strong>
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {product.flavors.map((itemFlavor) => {
                  const selected = flavor === itemFlavor;
                  return (
                    <button
                      key={itemFlavor}
                      type="button"
                      onClick={() => setFlavor(itemFlavor)}
                      className={`kx-press min-h-[40px] rounded-[3px] border px-3.5 text-xs font-semibold ${
                        selected
                          ? 'border-[#111214] bg-[#111214] text-white'
                          : 'border-[#DDD8CE] bg-white text-[#57534E] hover:border-[#121211] hover:text-[#121211]'
                      }`}
                    >
                      {itemFlavor}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Purchase Mode: One-Time vs. 30-Day Replenishment (IM8 / AG1 benchmark) */}
            <div className="mt-6 space-y-2.5">
              <button
                type="button"
                onClick={() => setPurchaseMode('once')}
                className={`kx-press flex w-full items-center justify-between rounded-[4px] border p-4 text-left ${
                  purchaseMode === 'once'
                    ? 'border-[#111214] bg-white'
                    : 'border-[#DDD8CE] bg-white/60 text-[#57534E]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`flex h-4 w-4 items-center justify-center rounded-full border ${
                      purchaseMode === 'once'
                        ? 'border-[#111214]'
                        : 'border-[#C4BDB1]'
                    }`}
                  >
                    {purchaseMode === 'once' ? (
                      <span className="h-2 w-2 rounded-full bg-[#111214]" />
                    ) : null}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-[#121211]">
                      Compra única
                    </p>
                    <p className="text-xs text-[#57534E]">
                      Aplica −10 % con 2 productos o −15 % con 3 en bolsa.
                    </p>
                  </div>
                </div>
                <span className="font-mono text-sm font-bold tabular-nums text-[#121211]">
                  {formatDop(activeVariant.priceDop)}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setPurchaseMode('sub')}
                className={`kx-press flex w-full items-center justify-between rounded-[4px] border p-4 text-left ${
                  purchaseMode === 'sub'
                    ? 'border-[#157347] bg-white'
                    : 'border-[#DDD8CE] bg-white/60 text-[#57534E]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`flex h-4 w-4 items-center justify-center rounded-full border ${
                      purchaseMode === 'sub'
                        ? 'border-[#157347]'
                        : 'border-[#C4BDB1]'
                    }`}
                  >
                    {purchaseMode === 'sub' ? (
                      <span className="h-2 w-2 rounded-full bg-[#157347]" />
                    ) : null}
                  </span>
                  <div>
                    <p className="flex items-center gap-2 text-sm font-semibold text-[#121211]">
                      <RefreshCw className="h-3.5 w-3.5 text-[#157347]" />
                      <span>Reposición cada 30 días (−12 %)</span>
                    </p>
                    <p className="text-xs text-[#57534E]">
                      Ahorras {formatDop(subSavings)} hoy · Cambia sabor o pausa
                      por WhatsApp sin penalidades.
                    </p>
                  </div>
                </div>
                <span className="font-mono text-sm font-bold tabular-nums text-[#157347]">
                  {formatDop(
                    Math.round(
                      activeVariant.priceDop * (1 - SUBSCRIPTION_DISCOUNT_RATE)
                    )
                  )}
                </span>
              </button>
            </div>

            {/* Primary CTA */}
            <div ref={primaryCtaRef} className="mt-6">
              <button
                type="button"
                onClick={handleAdd}
                className="kx-press flex min-h-[54px] w-full items-center justify-center gap-2 rounded-[3px] bg-[#A81D27] px-6 text-sm font-semibold text-white hover:bg-[#87151E]"
              >
                <Plus className="h-4 w-4" />
                <span>
                  Añadir a la bolsa · {formatDop(effectivePrice)}
                </span>
              </button>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#57534E]">
                <span className="inline-flex items-center gap-1.5">
                  <Truck className="h-3.5 w-3.5 text-[#121211]" />
                  Santo Domingo en 24 h · Gratis desde RD$3,500
                </span>
                <Link
                  href="/autenticidad"
                  className="font-medium text-[#121211] underline underline-offset-4 hover:text-[#A81D27]"
                >
                  Garantía de sello original
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Below the Fold: Clinical Transparency + Dosage Calculator + Shipping Tabs */}
        <section className="mt-16 border-t border-[#DDD8CE] pt-12 lg:mt-20">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#121211]">
              Especificación Técnica y Dosificación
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
            className="mt-8 rounded-[4px] border border-[#DDD8CE] bg-white p-6 sm:p-8"
          >
            {activeTab === 'clinical' ? (
              <div className="grid gap-10 lg:grid-cols-12">
                <div className="lg:col-span-6">
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#57534E]">
                    Perfil Nutricional por Porción ({product.servingSize})
                  </h3>
                  <dl className="mt-4 divide-y divide-[#EAE6DF] border-y border-[#EAE6DF]">
                    {product.macros.map((macro) => (
                      <div
                        key={macro.label}
                        className="flex items-center justify-between py-3 text-sm"
                      >
                        <dt className="text-[#57534E]">{macro.label}</dt>
                        <dd className="font-mono font-semibold tabular-nums text-[#121211]">
                          {macro.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div className="lg:col-span-6">
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#57534E]">
                    Ingredientes Declarados (Etiqueta Abierta)
                  </h3>
                  <ul className="mt-4 space-y-2.5 text-sm text-[#121211]">
                    {product.ingredients.map((ing) => (
                      <li
                        key={ing}
                        className="flex items-start gap-2.5 border-b border-[#EAE6DF] pb-2.5 last:border-b-0"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A81D27]"
                        />
                        <span>{ing}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 rounded-[3px] border border-[#DDD8CE] bg-[#F4F2EE] p-4 text-xs leading-relaxed text-[#57534E]">
                    <p className="font-semibold text-[#121211]">
                      Protocolo sugerido:
                    </p>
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
                      className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#57534E]"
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
                        className="h-11 w-full rounded-[3px] border border-[#DDD8CE] bg-[#F4F2EE] px-3 font-mono text-base font-semibold tabular-nums text-[#121211] focus:border-[#121211] focus:outline-none"
                      />
                      <div className="inline-flex rounded-[3px] border border-[#DDD8CE] bg-[#EAE6DF] p-0.5">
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
                            className={`kx-press min-w-[44px] rounded-[2px] font-mono text-xs font-semibold uppercase ${
                              weightUnit === unit
                                ? 'bg-[#111214] text-white'
                                : 'text-[#57534E]'
                            }`}
                          >
                            {unit}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div>
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#57534E]">
                      Días de entrenamiento / semana
                    </p>
                    <div className="mt-2 grid grid-cols-4 gap-2">
                      {[3, 4, 5, 6].map((days) => (
                        <button
                          key={days}
                          type="button"
                          onClick={() => setDaysPerWeek(days)}
                          className={`kx-press min-h-[40px] rounded-[3px] border font-mono text-xs font-semibold tabular-nums ${
                            daysPerWeek === days
                              ? 'border-[#111214] bg-[#111214] text-white'
                              : 'border-[#DDD8CE] bg-[#F4F2EE] text-[#57534E]'
                          }`}
                        >
                          {days}d
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="rounded-[4px] border border-[#272A30] bg-[#111214] p-6 text-[#F4F2EE] lg:col-span-7">
                  <div className="flex items-baseline justify-between gap-4 border-b border-[#272A30] pb-4">
                    <h3 className="font-display text-lg font-bold text-white">
                      Cálculo para {activeVariant.sizeLabel}
                    </h3>
                    <span className="font-mono text-sm font-bold tabular-nums text-[#FCA5A5]">
                      ~{dosageGuidance.estimatedDays} días de rendimiento
                    </span>
                  </div>

                  <p className="mt-4 text-sm font-medium leading-relaxed text-white">
                    {dosageGuidance.primaryLine}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#A6A29B]">
                    {dosageGuidance.secondaryLine}
                  </p>

                  <p className="mt-5 border-t border-[#272A30] pt-3 font-mono text-[11px] text-[#78716C]">
                    Cálculo orientativo basado en guías deportivas estándar. No
                    sustituye evaluación médica ni nutricional clínica.
                  </p>
                </div>
              </div>
            ) : null}

            {activeTab === 'shipping' ? (
              <div className="grid gap-8 lg:grid-cols-12">
                <div className="lg:col-span-6">
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#57534E]">
                    Ficha de Lote en Inventario RD
                  </h3>
                  <dl className="mt-4 divide-y divide-[#EAE6DF] border-y border-[#EAE6DF] text-sm">
                    <div className="flex justify-between gap-4 py-3">
                      <dt className="text-[#57534E]">Código de lote</dt>
                      <dd className="font-mono font-semibold text-[#121211]">
                        {product.batchSample.code}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4 py-3">
                      <dt className="text-[#57534E]">Origen</dt>
                      <dd className="text-right font-medium text-[#121211]">
                        {product.batchSample.origin}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4 py-3">
                      <dt className="text-[#57534E]">Vencimiento</dt>
                      <dd className="font-mono font-semibold text-[#157347]">
                        {product.batchSample.expiresAt}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4 py-3">
                      <dt className="text-[#57534E]">Sello físico</dt>
                      <dd className="text-right text-[#121211]">
                        {product.batchSample.sealType}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="lg:col-span-6">
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#57534E]">
                    Despacho en República Dominicana
                  </h3>
                  <ul className="mt-4 space-y-3 text-sm text-[#57534E]">
                    <li className="border-b border-[#EAE6DF] pb-3">
                      <strong className="text-[#121211]">
                        Gran Santo Domingo (24 h):
                      </strong>{' '}
                      Mensajería directa con pago contra entrega (efectivo) o
                      transferencia Popular / BHD / Banreservas.
                    </li>
                    <li className="border-b border-[#EAE6DF] pb-3">
                      <strong className="text-[#121211]">
                        Santiago e Interior (24–48 h):
                      </strong>{' '}
                      Envío asegurado por MetroPac o Caribe Tours con número de
                      guía inmediato.
                    </li>
                    <li>
                      <strong className="text-[#121211]">Envío gratis:</strong>{' '}
                      Automático en pedidos desde RD$3,500 en todo el país.
                    </li>
                  </ul>
                </div>
              </div>
            ) : null}
          </div>
        </section>

        {/* Complementary Stack Recommendations */}
        <section className="mt-16 border-t border-[#DDD8CE] pt-12">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-[#121211]">
                Combina para activar −10 % o −15 %
              </h2>
              <p className="mt-1 text-sm text-[#57534E]">
                Fórmulas complementarias de otras ventanas del día.
              </p>
            </div>
            <Link
              href="/protocolo?modo=workbench"
              className="kx-link-draw text-sm font-semibold text-[#121211]"
            >
              Abrir Stack Workbench
            </Link>
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {complementaryProducts.map((comp) => (
              <ProductCard key={comp.id} product={comp} />
            ))}
          </div>
        </section>
      </div>

      {/* Sticky Mobile Conversion Bar (only when main CTA leaves viewport) */}
      {showStickyMobile ? (
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[#DDD8CE] bg-white/95 px-4 py-3 backdrop-blur-sm lg:hidden">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="truncate text-xs font-bold text-[#121211]">
                {product.shortName} · {activeVariant.sizeLabel}
              </p>
              <p className="font-mono text-xs font-semibold tabular-nums text-[#57534E]">
                {formatDop(effectivePrice)} · {formatDop(costPerServing)}/serv
              </p>
            </div>
            <button
              type="button"
              onClick={handleAdd}
              className="kx-press flex h-11 shrink-0 items-center gap-1.5 rounded-[3px] bg-[#A81D27] px-4 text-xs font-semibold text-white"
            >
              <Plus className="h-4 w-4" />
              <span>Añadir</span>
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
