'use client';

import Link from 'next/link';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Plus,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { ClipTabs, type ClipTabItem } from '@/components/ui/ClipTabs';
import { ProductImage } from '@/components/ui/ProductImage';
import { useStore } from '@/context/StoreContext';
import { PRODUCTS } from '@/data/products';
import { FREE_SHIPPING_THRESHOLD_DOP, formatDop } from '@/lib/pricing';
import { buildDiagnosticProtocol } from '@/lib/protocol-engine';
import type {
  DiagnosticInput,
  DigestionPreference,
  Product,
  QuizGoal,
  TrainingTime,
} from '@/types/store';

type ProtocolMode = 'diagnostic' | 'workbench';

const MODE_TABS: ClipTabItem<ProtocolMode>[] = [
  { id: 'diagnostic', label: 'Diagnóstico (4 pasos)' },
  { id: 'workbench', label: 'Stack Workbench' },
];

interface WorkbenchSlotState {
  enabled: boolean;
  productId: string;
  variantIdx: number;
  flavor: string;
}

const CREATINE_POOL = PRODUCTS.filter((p) => p.category === 'Creatina');
const PERFORMANCE_POOL = PRODUCTS.filter(
  (p) => p.category === 'Proteína' || p.category === 'Pre-entreno'
);
const RECOVERY_POOL = PRODUCTS.filter((p) => p.category === 'Recuperación');

const SLOT_CONFIGS = [
  {
    index: 0 as const,
    title: 'Base Diaria · Creatina',
    timing: '07:00',
    pool: CREATINE_POOL,
  },
  {
    index: 1 as const,
    title: 'Rendimiento · Proteína o Pre-entreno',
    timing: '17:30 – 19:00',
    pool: PERFORMANCE_POOL,
  },
  {
    index: 2 as const,
    title: 'Recuperación · Sueño o Articulaciones',
    timing: '22:30',
    pool: RECOVERY_POOL,
  },
];

function makeDefaultSlot(pool: Product[], defaultIndex = 0): WorkbenchSlotState {
  const prod = pool[defaultIndex] ?? pool[0]!;
  return {
    enabled: true,
    productId: prod.id,
    variantIdx: 0,
    flavor: prod.flavors[0] ?? 'Estándar',
  };
}

export function ProtocolClient({
  initialMode = 'diagnostic',
}: {
  initialMode?: ProtocolMode;
}) {
  const { addMultipleToCart } = useStore();
  const [mode, setMode] = useState<ProtocolMode>(initialMode);

  // ── DIAGNOSTIC QUIZ STATE ───────────────────────────────────────────────────
  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [goal, setGoal] = useState<QuizGoal>('strength');
  const [weightValue, setWeightValue] = useState<number>(170);
  const [weightUnit, setWeightUnit] = useState<'lb' | 'kg'>('lb');
  const [daysPerWeek, setDaysPerWeek] = useState<3 | 4 | 5 | 6>(4);
  const [trainingTime, setTrainingTime] = useState<TrainingTime>('afternoon');
  const [digestion, setDigestion] = useState<DigestionPreference>('standard');

  const diagnosticResult = useMemo(() => {
    const input: DiagnosticInput = {
      goal,
      weightValue,
      weightUnit,
      daysPerWeek,
      trainingTime,
      digestion,
    };
    return buildDiagnosticProtocol(input);
  }, [goal, weightValue, weightUnit, daysPerWeek, trainingTime, digestion]);

  const handleAddDiagnosticProtocol = () => {
    addMultipleToCart(
      diagnosticResult.items.map((entry) => ({
        product: entry.product,
        variant: entry.variant,
        flavor: entry.flavor,
        fromStack: true,
      })),
      true
    );
  };

  // ── WORKBENCH MANUAL STATE (3 SLOTS) ────────────────────────────────────────
  const [slots, setSlots] = useState<
    [WorkbenchSlotState, WorkbenchSlotState, WorkbenchSlotState]
  >(() => [
    makeDefaultSlot(CREATINE_POOL, 0),
    makeDefaultSlot(PERFORMANCE_POOL, 0),
    makeDefaultSlot(RECOVERY_POOL, 0),
  ]);

  const updateSlot = (
    index: 0 | 1 | 2,
    patch: Partial<WorkbenchSlotState>
  ) => {
    setSlots((prev) => {
      const next: [WorkbenchSlotState, WorkbenchSlotState, WorkbenchSlotState] =
        [prev[0], prev[1], prev[2]];
      next[index] = { ...next[index], ...patch };
      return next;
    });
  };

  const resolvedWorkbench = useMemo(() => {
    const selected = slots
      .map((slot, idx) => {
        if (!slot.enabled) return null;
        const pool = SLOT_CONFIGS[idx]!.pool;
        const product =
          pool.find((p) => p.id === slot.productId) ?? pool[0]!;
        const variant =
          product.variants[slot.variantIdx] ?? product.variants[0]!;
        return {
          product,
          variant,
          flavor: slot.flavor,
        };
      })
      .filter(
        (
          item
        ): item is {
          product: Product;
          variant: Product['variants'][number];
          flavor: string;
        } => Boolean(item)
      );

    const count = selected.length;
    const subtotal = selected.reduce(
      (sum, entry) => sum + entry.variant.priceDop,
      0
    );
    const rate = count >= 3 ? 0.15 : count === 2 ? 0.1 : 0;
    const discount = Math.round(subtotal * rate);
    const total = subtotal - discount;
    const freeShipping = total >= FREE_SHIPPING_THRESHOLD_DOP;

    return { selected, count, subtotal, rate, discount, total, freeShipping };
  }, [slots]);

  const handleAddWorkbench = () => {
    if (resolvedWorkbench.selected.length === 0) return;
    addMultipleToCart(
      resolvedWorkbench.selected.map((entry) => ({
        product: entry.product,
        variant: entry.variant,
        flavor: entry.flavor,
        fromStack: true,
      })),
      true
    );
  };

  return (
    <div className="kx-wrap py-10 lg:py-14">
      {/* Header + Mode Switcher */}
      <div className="flex flex-col justify-between gap-6 border-b border-[#DDD8CE] pb-8 lg:flex-row lg:items-end">
        <div>
          <h1 className="font-display text-[clamp(2.1rem,4.5vw,3.5rem)] leading-[0.98] font-black tracking-[-0.03em] text-[#121211]">
            Laboratorio de Protocolos
          </h1>
          <p className="mt-2.5 max-w-[58ch] text-sm leading-relaxed text-[#57534E] sm:text-base">
            Calcula tu combinación exacta según peso, horario de entreno y
            digestión, o construye tu stack manualmente con hasta 15 % de ahorro
            automático.
          </p>
        </div>

        <ClipTabs
          items={MODE_TABS}
          activeId={mode}
          onChange={setMode}
          variant="light"
          ariaLabel="Modo del laboratorio de protocolos"
        />
      </div>

      {/* ════════════════════════════════════════════════════════════════════════
          MODE 1: 4-STEP CLINICAL DIAGNOSTIC QUIZ
         ════════════════════════════════════════════════════════════════════════ */}
      {mode === 'diagnostic' ? (
        <div className="mt-8">
          {step < 5 ? (
            <div className="mx-auto max-w-[780px] rounded-[4px] border border-[#DDD8CE] bg-white p-6 sm:p-8 lg:p-10">
              {/* Linear Step Indicator */}
              <div className="flex items-center justify-between font-mono text-xs tabular-nums text-[#57534E]">
                <span>Paso {step} de 4</span>
                <span>{step * 25} %</span>
              </div>
              <div className="mt-2 h-1 w-full overflow-hidden rounded-[2px] bg-[#EAE6DF]">
                <div
                  className="h-full bg-[#A81D27] transition-[width] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)]"
                  style={{ width: `${step * 25}%` }}
                />
              </div>

              {/* Step 1: Primary Goal */}
              {step === 1 ? (
                <div className="mt-8">
                  <h2 className="font-display text-2xl font-bold tracking-tight text-[#121211]">
                    ¿Cuál es tu prioridad principal durante las próximas 8
                    semanas?
                  </h2>
                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    {(
                      [
                        {
                          id: 'strength',
                          title: 'Fuerza y Potencia',
                          desc: 'Subir marcas en levantamientos pesados y maximizar reservas de ATP.',
                        },
                        {
                          id: 'lean-mass',
                          title: 'Masa Muscular Limpia',
                          desc: 'Completar meta diaria de proteína y acelerar síntesis post-sesión.',
                        },
                        {
                          id: 'definition',
                          title: 'Definición / Corte',
                          desc: 'Proteger músculo con mínima carga calórica y cero azúcares añadidos.',
                        },
                        {
                          id: 'performance-recovery',
                          title: 'Rendimiento + Sueño',
                          desc: 'Energía sostenida en sesión y recuperación neuromuscular nocturna.',
                        },
                      ] as const
                    ).map((option) => {
                      const active = goal === option.id;
                      return (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() => setGoal(option.id)}
                          className={`kx-press flex flex-col items-start rounded-[4px] border p-4 text-left ${
                            active
                              ? 'border-[#111214] bg-[#111214] text-white'
                              : 'border-[#DDD8CE] bg-[#F4F2EE]/60 text-[#121211] hover:border-[#C4BDB1]'
                          }`}
                        >
                          <span className="font-display text-base font-bold">
                            {option.title}
                          </span>
                          <span
                            className={`mt-1 text-xs leading-relaxed ${
                              active ? 'text-[#D6D3CE]' : 'text-[#57534E]'
                            }`}
                          >
                            {option.desc}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : null}

              {/* Step 2: Weight & Training Frequency */}
              {step === 2 ? (
                <div className="mt-8">
                  <h2 className="font-display text-2xl font-bold tracking-tight text-[#121211]">
                    Peso corporal y frecuencia semanal
                  </h2>
                  <p className="mt-1.5 text-sm text-[#57534E]">
                    Usamos tu peso para calcular tu dosis diaria de creatina
                    (0.075 g/kg) y tu rango objetivo de proteína.
                  </p>

                  <div className="mt-6 grid gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="kx-quiz-weight"
                        className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#57534E]"
                      >
                        Peso actual
                      </label>
                      <div className="mt-2 flex gap-2">
                        <input
                          id="kx-quiz-weight"
                          type="number"
                          min={40}
                          max={350}
                          value={weightValue}
                          onChange={(e) =>
                            setWeightValue(Number(e.target.value) || 0)
                          }
                          className="h-12 w-full rounded-[3px] border border-[#DDD8CE] bg-[#F4F2EE] px-3.5 font-mono text-lg font-bold tabular-nums text-[#121211] focus:border-[#121211] focus:outline-none"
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
                              className={`kx-press min-w-[46px] rounded-[2px] font-mono text-xs font-semibold uppercase ${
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
                        Días de entreno por semana
                      </p>
                      <div className="mt-2 grid grid-cols-4 gap-2">
                        {([3, 4, 5, 6] as const).map((days) => (
                          <button
                            key={days}
                            type="button"
                            onClick={() => setDaysPerWeek(days)}
                            className={`kx-press min-h-[48px] rounded-[3px] border font-mono text-sm font-bold tabular-nums ${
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
                </div>
              ) : null}

              {/* Step 3: Training Time (Clinical Night Caffeine Guardrail) */}
              {step === 3 ? (
                <div className="mt-8">
                  <h2 className="font-display text-2xl font-bold tracking-tight text-[#121211]">
                    ¿En qué horario entrenas habitualmente?
                  </h2>
                  <p className="mt-1.5 text-sm text-[#57534E]">
                    Si entrenas de noche, bloqueamos automáticamente fórmulas
                    con cafeína alta para no arruinar tu sueño profundo.
                  </p>

                  <div className="mt-6 grid gap-3 sm:grid-cols-3">
                    {(
                      [
                        {
                          id: 'morning',
                          time: '06:00 – 11:00',
                          label: 'Mañana',
                          note: 'Apto para pre-entreno con cafeína.',
                        },
                        {
                          id: 'afternoon',
                          time: '12:00 – 18:30',
                          label: 'Tarde',
                          note: 'Margen seguro para estimulantes moderados.',
                        },
                        {
                          id: 'night',
                          time: '19:00 en adelante',
                          label: 'Noche',
                          note: 'Regla cero estimulantes activa.',
                        },
                      ] as const
                    ).map((opt) => {
                      const active = trainingTime === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setTrainingTime(opt.id)}
                          className={`kx-press flex flex-col items-start rounded-[4px] border p-4 text-left ${
                            active
                              ? 'border-[#111214] bg-[#111214] text-white'
                              : 'border-[#DDD8CE] bg-[#F4F2EE]/60 text-[#121211] hover:border-[#C4BDB1]'
                          }`}
                        >
                          <span
                            className={`font-mono text-[11px] tabular-nums ${
                              active ? 'text-[#FCA5A5]' : 'text-[#57534E]'
                            }`}
                          >
                            {opt.time}
                          </span>
                          <span className="mt-1 font-display text-base font-bold">
                            {opt.label}
                          </span>
                          <span
                            className={`mt-1 text-xs ${
                              active ? 'text-[#D6D3CE]' : 'text-[#57534E]'
                            }`}
                          >
                            {opt.note}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : null}

              {/* Step 4: Digestive Preference */}
              {step === 4 ? (
                <div className="mt-8">
                  <h2 className="font-display text-2xl font-bold tracking-tight text-[#121211]">
                    ¿Tienes sensibilidad a la lactosa o buscas digestión ultra
                    ligera?
                  </h2>
                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    {(
                      [
                        {
                          id: 'standard',
                          title: 'Sin restricciones digestivas',
                          desc: 'Tolero proteína de suero estándar (aislado + concentrado).',
                        },
                        {
                          id: 'lactose-free',
                          title: 'Prefiero cero / baja lactosa',
                          desc: 'Priorizar proteínas 100 % aisladas o hidrolizadas (ISO100 / Isopure).',
                        },
                      ] as const
                    ).map((opt) => {
                      const active = digestion === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setDigestion(opt.id)}
                          className={`kx-press flex flex-col items-start rounded-[4px] border p-4 text-left ${
                            active
                              ? 'border-[#111214] bg-[#111214] text-white'
                              : 'border-[#DDD8CE] bg-[#F4F2EE]/60 text-[#121211] hover:border-[#C4BDB1]'
                          }`}
                        >
                          <span className="font-display text-base font-bold">
                            {opt.title}
                          </span>
                          <span
                            className={`mt-1 text-xs leading-relaxed ${
                              active ? 'text-[#D6D3CE]' : 'text-[#57534E]'
                            }`}
                          >
                            {opt.desc}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : null}

              {/* Navigation Controls */}
              <div className="mt-8 flex items-center justify-between border-t border-[#EAE6DF] pt-6">
                <button
                  type="button"
                  disabled={step === 1}
                  onClick={() =>
                    setStep((prev) => (prev > 1 ? ((prev - 1) as 1 | 2 | 3 | 4) : 1))
                  }
                  className="kx-press inline-flex min-h-[44px] items-center gap-1.5 rounded-[3px] border border-[#DDD8CE] px-4 text-xs font-semibold text-[#121211] hover:border-[#121211] disabled:opacity-40"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>Anterior</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setStep((prev) => (prev < 5 ? ((prev + 1) as 2 | 3 | 4 | 5) : 5))
                  }
                  className="kx-press inline-flex min-h-[46px] items-center gap-2 rounded-[3px] bg-[#A81D27] px-6 text-xs font-semibold text-white hover:bg-[#87151E]"
                >
                  <span>
                    {step === 4 ? 'Generar mi Protocolo' : 'Continuar'}
                  </span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          ) : (
            /* Step 5: Generated Personalized 24h Protocol Output */
            <div className="space-y-8">
              <div className="rounded-[4px] border border-[#272A30] bg-[#111214] p-6 text-[#F4F2EE] sm:p-8">
                <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                  <div>
                    <h2 className="font-display text-2xl font-black tracking-tight text-white sm:text-3xl">
                      {diagnosticResult.summaryTitle}
                    </h2>
                    <p className="mt-2 max-w-[64ch] text-sm leading-relaxed text-[#A6A29B]">
                      {diagnosticResult.summaryNote}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="kx-press inline-flex h-10 shrink-0 items-center gap-1.5 rounded-[3px] border border-[#3B3F47] px-3.5 text-xs font-semibold text-[#F4F2EE] hover:border-white"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Recalibrar datos</span>
                  </button>
                </div>

                {/* Biometric Readouts */}
                <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-[#272A30] pt-6 sm:grid-cols-4">
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-wider text-[#A6A29B]">
                      Creatina diaria
                    </dt>
                    <dd className="mt-1 font-mono text-lg font-bold tabular-nums text-white">
                      {diagnosticResult.creatineDailyGrams} g / día
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-wider text-[#A6A29B]">
                      Meta proteica
                    </dt>
                    <dd className="mt-1 font-mono text-lg font-bold tabular-nums text-white">
                      {diagnosticResult.proteinDailyTargetMin}–
                      {diagnosticResult.proteinDailyTargetMax} g
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-wider text-[#A6A29B]">
                      Costo diario protocolo
                    </dt>
                    <dd className="mt-1 font-mono text-lg font-bold tabular-nums text-[#FCA5A5]">
                      {formatDop(diagnosticResult.dailyCombinedCostDop)}/día
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-wider text-[#A6A29B]">
                      Ahorro Stack (−15 %)
                    </dt>
                    <dd className="mt-1 font-mono text-lg font-bold tabular-nums text-[#22C55E]">
                      −{formatDop(diagnosticResult.savingsDop)}
                    </dd>
                  </div>
                </dl>

                {diagnosticResult.nightSafetyApplied ? (
                  <div className="mt-5 flex items-start gap-2.5 rounded-[3px] border border-[#272A30] bg-[#191B1F] p-3.5 text-xs text-[#D6D3CE]">
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#F59E0B]" />
                    <span>
                      Protección de sueño aplicada: al entrenar después de las
                      7:00 PM excluimos pre-entrenos con cafeína alta para no
                      fragmentar tu descanso nocturno.
                    </span>
                  </div>
                ) : null}
              </div>

              {/* 3 Prescribed Protocol Slots */}
              <div className="grid gap-5 lg:grid-cols-3">
                {diagnosticResult.items.map((item) => (
                  <article
                    key={item.product.id}
                    className="flex flex-col overflow-hidden rounded-[4px] border border-[#DDD8CE] bg-white"
                  >
                    <div className="flex items-center justify-between border-b border-[#EAE6DF] bg-[#F4F2EE] px-4 py-2.5 font-mono text-[11px] tabular-nums">
                      <span className="font-semibold text-[#121211]">
                        {item.slotLabel}
                      </span>
                      <span className="text-[#57534E]">{item.timing}</span>
                    </div>

                    <div
                      className="flex h-[180px] items-center justify-center p-5"
                      style={{ backgroundColor: item.product.colorProfile.tint }}
                    >
                      <ProductImage
                        src={item.product.cutoutImage ?? item.product.image}
                        alt={item.product.name}
                        className="h-full w-full"
                        imgClassName="max-h-[145px]"
                      />
                    </div>

                    <div className="flex flex-1 flex-col p-5">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[#57534E]">
                        {item.product.brand}
                      </p>
                      <Link
                        href={`/producto/${item.product.slug}`}
                        className="mt-1 font-display text-lg font-bold tracking-tight text-[#121211] hover:text-[#A81D27]"
                      >
                        {item.product.shortName}
                      </Link>
                      <p className="mt-2 text-xs font-semibold text-[#121211]">
                        {item.dosageNote}
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#57534E]">
                        {item.reason}
                      </p>

                      <div className="mt-auto flex items-baseline justify-between border-t border-[#EAE6DF] pt-4">
                        <span className="font-mono text-xs text-[#57534E]">
                          {item.variant.sizeLabel} · {item.flavor}
                        </span>
                        <span className="font-mono text-sm font-bold tabular-nums text-[#121211]">
                          {formatDop(item.variant.priceDop)}
                        </span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              {/* Unified One-Click Add Bar */}
              <div className="flex flex-col items-start justify-between gap-5 rounded-[4px] border border-[#DDD8CE] bg-white p-6 sm:flex-row sm:items-center">
                <div>
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-2xl font-bold tabular-nums text-[#121211]">
                      {formatDop(diagnosticResult.discountedTotalDop)}
                    </span>
                    <span className="font-mono text-sm tabular-nums text-[#78716C] line-through">
                      {formatDop(diagnosticResult.regularTotalDop)}
                    </span>
                    <span className="rounded-[2px] bg-[#157347]/10 px-2 py-0.5 font-mono text-xs font-semibold text-[#157347]">
                      −15 % + Envío Gratis RD
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#57534E]">
                    Incluye las 3 fórmulas selladas de fábrica. Puedes ajustar
                    sabores o tamaños dentro de tu bolsa.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleAddDiagnosticProtocol}
                  className="kx-press flex min-h-[52px] w-full shrink-0 items-center justify-center gap-2 rounded-[3px] bg-[#A81D27] px-6 text-sm font-semibold text-white hover:bg-[#87151E] sm:w-auto"
                >
                  <Plus className="h-4 w-4" />
                  <span>Añadir Protocolo Completo</span>
                </button>
              </div>
            </div>
          )}
        </div>
      ) : null}

      {/* ════════════════════════════════════════════════════════════════════════
          MODE 2: MANUAL STACK WORKBENCH (3 SLOTS — THE FEED BENCHMARK)
         ════════════════════════════════════════════════════════════════════════ */}
      {mode === 'workbench' ? (
        <div className="mt-8 grid items-start gap-8 lg:grid-cols-12">
          {/* 3 Modular Slots */}
          <div className="space-y-5 lg:col-span-8">
            {SLOT_CONFIGS.map((cfg) => {
              const slot = slots[cfg.index];
              const product =
                cfg.pool.find((p) => p.id === slot.productId) ?? cfg.pool[0]!;
              const variant =
                product.variants[slot.variantIdx] ?? product.variants[0]!;

              return (
                <div
                  key={cfg.title}
                  className={`rounded-[4px] border bg-white p-5 transition-opacity duration-200 ${
                    slot.enabled
                      ? 'border-[#DDD8CE] opacity-100'
                      : 'border-[#DDD8CE] opacity-60'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EAE6DF] pb-3.5">
                    <div>
                      <h2 className="font-display text-base font-bold text-[#121211]">
                        {cfg.title}
                      </h2>
                      <p className="font-mono text-[11px] tabular-nums text-[#57534E]">
                        Ventana: {cfg.timing}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        updateSlot(cfg.index, { enabled: !slot.enabled })
                      }
                      className={`kx-press inline-flex h-9 items-center gap-1.5 rounded-[3px] border px-3 text-xs font-semibold ${
                        slot.enabled
                          ? 'border-[#157347]/40 bg-[#157347]/10 text-[#157347]'
                          : 'border-[#DDD8CE] bg-[#F4F2EE] text-[#57534E]'
                      }`}
                    >
                      {slot.enabled ? <Check className="h-3.5 w-3.5" /> : null}
                      <span>{slot.enabled ? 'Incluido' : 'Omitido'}</span>
                    </button>
                  </div>

                  {slot.enabled ? (
                    <div className="mt-4 grid items-center gap-5 sm:grid-cols-12">
                      <div
                        className="flex h-28 items-center justify-center rounded-[3px] p-3 sm:col-span-3"
                        style={{ backgroundColor: product.colorProfile.tint }}
                      >
                        <ProductImage
                          src={product.cutoutImage ?? product.image}
                          alt={product.name}
                          className="h-full w-full"
                        />
                      </div>

                      <div className="space-y-3 sm:col-span-9">
                        <div className="grid gap-3 sm:grid-cols-2">
                          <div>
                            <label className="block font-mono text-[10px] font-semibold uppercase tracking-wider text-[#57534E]">
                              Fórmula
                            </label>
                            <select
                              value={product.id}
                              onChange={(e) => {
                                const nextProd =
                                  cfg.pool.find((p) => p.id === e.target.value) ??
                                  cfg.pool[0]!;
                                updateSlot(cfg.index, {
                                  productId: nextProd.id,
                                  variantIdx: 0,
                                  flavor: nextProd.flavors[0] ?? 'Estándar',
                                });
                              }}
                              className="mt-1 h-10 w-full rounded-[3px] border border-[#DDD8CE] bg-[#F4F2EE] px-2.5 text-xs font-semibold text-[#121211]"
                            >
                              {cfg.pool.map((p) => (
                                <option key={p.id} value={p.id}>
                                  {p.shortName} ({p.brand})
                                </option>
                              ))}
                            </select>
                          </div>

                          <div>
                            <label className="block font-mono text-[10px] font-semibold uppercase tracking-wider text-[#57534E]">
                              Sabor / Formato
                            </label>
                            <select
                              value={slot.flavor}
                              onChange={(e) =>
                                updateSlot(cfg.index, { flavor: e.target.value })
                              }
                              className="mt-1 h-10 w-full rounded-[3px] border border-[#DDD8CE] bg-[#F4F2EE] px-2.5 text-xs font-medium text-[#121211]"
                            >
                              {product.flavors.map((fl) => (
                                <option key={fl} value={fl}>
                                  {fl}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div className="flex flex-wrap gap-1.5">
                            {product.variants.map((v, vIdx) => (
                              <button
                                key={v.id}
                                type="button"
                                onClick={() =>
                                  updateSlot(cfg.index, { variantIdx: vIdx })
                                }
                                className={`kx-press min-h-[34px] rounded-[2px] border px-2.5 font-mono text-[11px] font-semibold tabular-nums ${
                                  vIdx === slot.variantIdx
                                    ? 'border-[#111214] bg-[#111214] text-white'
                                    : 'border-[#DDD8CE] bg-[#F4F2EE] text-[#57534E]'
                                }`}
                              >
                                {v.sizeLabel}
                              </button>
                            ))}
                          </div>

                          <span className="font-mono text-sm font-bold tabular-nums text-[#121211]">
                            {formatDop(variant.priceDop)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>

          {/* Sticky Live Stack Summary */}
          <aside className="rounded-[4px] border border-[#272A30] bg-[#111214] p-6 text-[#F4F2EE] lg:sticky lg:top-[88px] lg:col-span-4">
            <h2 className="font-display text-xl font-bold text-white">
              Resumen de tu Stack
            </h2>
            <p className="mt-1 font-mono text-xs tabular-nums text-[#A6A29B]">
              {resolvedWorkbench.count} de 3 módulos activos
            </p>

            {/* Tier Progress */}
            <div className="mt-5 grid grid-cols-3 gap-1.5 font-mono text-[10px]">
              <div
                className={`rounded-[2px] px-2 py-1.5 text-center ${
                  resolvedWorkbench.count >= 1
                    ? 'bg-[#191B1F] text-white'
                    : 'bg-[#191B1F]/40 text-[#78716C]'
                }`}
              >
                1 ud · Base
              </div>
              <div
                className={`rounded-[2px] px-2 py-1.5 text-center ${
                  resolvedWorkbench.count >= 2
                    ? 'bg-[#157347] text-white font-semibold'
                    : 'bg-[#191B1F]/40 text-[#78716C]'
                }`}
              >
                2 uds · −10 %
              </div>
              <div
                className={`rounded-[2px] px-2 py-1.5 text-center ${
                  resolvedWorkbench.count >= 3
                    ? 'bg-[#A81D27] text-white font-semibold'
                    : 'bg-[#191B1F]/40 text-[#78716C]'
                }`}
              >
                3 uds · −15 %
              </div>
            </div>

            <ul className="mt-5 divide-y divide-[#272A30] border-y border-[#272A30] text-xs">
              {resolvedWorkbench.selected.map((entry) => (
                <li
                  key={entry.product.id}
                  className="flex items-center justify-between gap-2 py-3"
                >
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-white">
                      {entry.product.shortName}
                    </p>
                    <p className="text-[11px] text-[#A6A29B]">
                      {entry.variant.sizeLabel} · {entry.flavor}
                    </p>
                  </div>
                  <span className="shrink-0 font-mono tabular-nums text-[#D6D3CE]">
                    {formatDop(entry.variant.priceDop)}
                  </span>
                </li>
              ))}
            </ul>

            <dl className="mt-4 space-y-2 text-xs">
              <div className="flex justify-between text-[#A6A29B]">
                <dt>Subtotal</dt>
                <dd className="font-mono tabular-nums">
                  {formatDop(resolvedWorkbench.subtotal)}
                </dd>
              </div>
              {resolvedWorkbench.discount > 0 ? (
                <div className="flex justify-between font-medium text-[#22C55E]">
                  <dt>
                    Descuento Stack (−{Math.round(resolvedWorkbench.rate * 100)} %)
                  </dt>
                  <dd className="font-mono tabular-nums">
                    −{formatDop(resolvedWorkbench.discount)}
                  </dd>
                </div>
              ) : null}
              <div className="flex justify-between border-t border-[#272A30] pt-3 text-base font-bold text-white">
                <dt>Total Stack</dt>
                <dd className="font-mono tabular-nums">
                  {formatDop(resolvedWorkbench.total)}
                </dd>
              </div>
            </dl>

            <p className="mt-3 flex items-center gap-1.5 font-mono text-[11px] text-[#D6D3CE]">
              {resolvedWorkbench.freeShipping ? (
                <>
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#22C55E]" />
                  <span>Envío gratis en toda RD incluido</span>
                </>
              ) : (
                <>
                  <ShieldCheck className="h-3.5 w-3.5 text-[#A6A29B]" />
                  <span>Envío gratis desde RD$3,500</span>
                </>
              )}
            </p>

            <button
              type="button"
              disabled={resolvedWorkbench.count === 0}
              onClick={handleAddWorkbench}
              className="kx-press mt-5 flex min-h-[50px] w-full items-center justify-center gap-2 rounded-[3px] bg-[#A81D27] px-5 text-sm font-semibold text-white hover:bg-[#87151E] disabled:opacity-45"
            >
              <Plus className="h-4 w-4" />
              <span>Añadir Stack ({resolvedWorkbench.count}) a la Bolsa</span>
            </button>
          </aside>
        </div>
      ) : null}
    </div>
  );
}
