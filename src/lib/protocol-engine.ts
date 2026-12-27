import { getProductById } from '@/data/products';
import type {
  DiagnosticInput,
  DiagnosticResult,
  Product,
  ProductVariant,
  RecommendedProtocolItem,
} from '@/types/store';

export function toWeightKg(value: number, unit: 'lb' | 'kg'): number {
  const safe = Number.isFinite(value) && value > 0 ? value : 75;
  return unit === 'lb' ? Math.round((safe / 2.20462) * 10) / 10 : Math.round(safe * 10) / 10;
}

/**
 * Evidence-based daily creatine maintenance dose (~0.07–0.08 g/kg clamped to 3–8 g)
 */
export function calculateCreatineDoseGrams(weightKg: number): number {
  const raw = weightKg * 0.075;
  const roundedHalf = Math.round(raw * 2) / 2;
  return Math.max(3, Math.min(8, roundedHalf));
}

/**
 * Daily protein target range for active strength / athletic training (1.6–2.0 g/kg)
 */
export function calculateProteinRangeGrams(weightKg: number): {
  min: number;
  max: number;
} {
  return {
    min: Math.round(weightKg * 1.6),
    max: Math.round(weightKg * 2.0),
  };
}

export function calculateProductDosageGuidance(
  product: Product,
  variant: ProductVariant,
  weightValue: number,
  weightUnit: 'lb' | 'kg',
  daysPerWeek: number
): {
  primaryLine: string;
  secondaryLine: string;
  estimatedDays: number;
} {
  const kg = toWeightKg(weightValue, weightUnit);

  if (product.category === 'Creatina') {
    const dailyG = calculateCreatineDoseGrams(kg);
    const estimatedDays = Math.max(1, Math.floor(variant.grams / dailyG));
    return {
      primaryLine: `Dosis sugerida para ${kg} kg: ${dailyG} g diarios (todos los días, incluso sin entrenar).`,
      secondaryLine: `El envase de ${variant.sizeLabel} (${variant.grams} g) rinde aproximadamente ${estimatedDays} días reales a tu dosis.`,
      estimatedDays,
    };
  }

  if (product.category === 'Proteína') {
    const { min, max } = calculateProteinRangeGrams(kg);
    const proteinPerScoop = product.id === 'on-gold-standard-whey' ? 24 : 25;
    const pct = Math.round((proteinPerScoop / ((min + max) / 2)) * 100);
    const estimatedDays = variant.servings;
    return {
      primaryLine: `Meta proteica diaria sugerida para ${kg} kg: ${min}–${max} g/día.`,
      secondaryLine: `1 scoop aporta ${proteinPerScoop} g (~${pct} % de tu meta diaria). A 1 scoop diario, ${variant.sizeLabel} dura ${estimatedDays} días.`,
      estimatedDays,
    };
  }

  if (product.category === 'Pre-entreno') {
    const mgPerKg = Math.round((product.caffeineMg / kg) * 10) / 10;
    const sessionsPerMonth = Math.max(1, daysPerWeek);
    const estimatedWeeks = Math.max(1, Math.round(variant.servings / sessionsPerMonth));
    const estimatedDays = estimatedWeeks * 7;
    return {
      primaryLine: `Aporte de cafeína: ${product.caffeineMg} mg (${mgPerKg} mg/kg para ${kg} kg). Tomar 20–30 min antes de entrenar.`,
      secondaryLine: `Entrenando ${daysPerWeek} días/semana, este envase de ${variant.servings} servicios te cubre ~${estimatedWeeks} semanas (${estimatedDays} días). Evítalo dentro de las 6 h antes de dormir.`,
      estimatedDays,
    };
  }

  const estimatedDays = variant.servings;
  return {
    primaryLine: `Protocolo recomendado: ${product.servingSize}. ${product.usageProtocol}`,
    secondaryLine: `Presentación de ${variant.sizeLabel} (${variant.servings} porciones): cobertura exacta para ${estimatedDays} días de uso continuo.`,
    estimatedDays,
  };
}

function mustProduct(id: string): Product {
  const found = getProductById(id);
  if (!found) {
    throw new Error(`Producto faltante en catálogo: ${id}`);
  }
  return found;
}

export function buildDiagnosticProtocol(
  input: DiagnosticInput
): DiagnosticResult {
  const weightKg = toWeightKg(input.weightValue, input.weightUnit);
  const creatineDailyGrams = calculateCreatineDoseGrams(weightKg);
  const proteinRange = calculateProteinRangeGrams(weightKg);
  const nightSafetyApplied = input.trainingTime === 'night';
  const lactoseSafetyApplied = input.digestion === 'lactose-free';

  // Slot 1: Base Creatine
  const creatineProduct =
    input.goal === 'definition' || lactoseSafetyApplied
      ? mustProduct('dymatize-creatine-creapure')
      : input.goal === 'strength'
        ? mustProduct('on-micronized-creatine')
        : mustProduct('on-micronized-creatine');

  const creatineVariant = creatineProduct.variants[0]!;

  // Slot 2: Primary performance / synthesis product
  let secondProduct: Product;
  let secondTiming: string;
  let secondSlotLabel: string;
  let secondReason: string;
  let secondDosageNote: string;

  if (input.goal === 'definition') {
    secondProduct = lactoseSafetyApplied
      ? mustProduct('isopure-zero-carb')
      : mustProduct('dymatize-iso100');
    secondTiming = '19:00 · Post-entreno';
    secondSlotLabel = '02 · Síntesis Limpia';
    secondReason = lactoseSafetyApplied
      ? '0 g carbohidratos y libre de lactosa para cuidar tu déficit y digestión.'
      : 'Proteína aislada hidrolizada con <1 g de azúcar para preservar músculo en definición.';
    secondDosageNote = `1 scoop post-entreno (25 g proteína hacia tu meta de ${proteinRange.min}–${proteinRange.max} g/día).`;
  } else if (input.goal === 'performance-recovery' && !nightSafetyApplied) {
    secondProduct =
      input.daysPerWeek >= 5
        ? mustProduct('ghost-legend-v4')
        : mustProduct('on-gold-standard-pre');
    secondTiming =
      input.trainingTime === 'morning'
        ? '07:30 · Pre-entreno'
        : '17:30 · Pre-entreno';
    secondSlotLabel = '02 · Activación';
    secondReason =
      input.daysPerWeek >= 5
        ? 'Etiqueta transparente (6 g L-Citrulina + 300 mg cafeína) apta para tu horario diurno de alta exigencia.'
        : 'Energía calibrada (175 mg cafeína natural + 3 g creatina) sin caída brusca posterior.';
    secondDosageNote = `1 scoop 20–30 min antes de entrenar (${input.daysPerWeek} veces/semana).`;
  } else {
    // Lean mass, strength, OR night-training safety override (never stimulant at night)
    secondProduct = lactoseSafetyApplied
      ? mustProduct('dymatize-iso100')
      : mustProduct('on-gold-standard-whey');
    secondTiming = nightSafetyApplied
      ? '20:30 · Post-entreno (0 estimulantes)'
      : '19:00 · Post-entreno';
    secondSlotLabel = '02 · Síntesis Proteica';
    secondReason = nightSafetyApplied
      ? 'Al entrenar de noche priorizamos recuperación proteica limpia sin cafeína para proteger tu sueño profundo.'
      : lactoseSafetyApplied
        ? 'Aislado hidrolizado de absorción rápida y tolerancia digestiva superior.'
        : '24 g de proteína de suero con 5.5 g de BCAAs para maximizar la síntesis post-sesión.';
    secondDosageNote = `1 scoop post-entreno (hacia tu objetivo diario de ${proteinRange.min}–${proteinRange.max} g de proteína).`;
  }

  const secondVariant = secondProduct.variants[0]!;

  // Slot 3: Recovery & sleep / joints
  const recoveryProduct =
    nightSafetyApplied || input.goal === 'performance-recovery'
      ? mustProduct('now-magnesium-glycinate')
      : input.goal === 'strength'
        ? mustProduct('on-zma-recovery')
        : mustProduct('nordic-ultimate-omega');

  const recoveryVariant = recoveryProduct.variants[0]!;

  const items: RecommendedProtocolItem[] = [
    {
      slotLabel: '01 · Base Diaria',
      timing: '07:00 · Con agua o comida',
      product: creatineProduct,
      variant: creatineVariant,
      flavor: creatineProduct.flavors[0] ?? 'Sin Sabor',
      dosageNote: `${creatineDailyGrams} g diarios calibrados para ${weightKg} kg (rinde ~${Math.floor(creatineVariant.grams / creatineDailyGrams)} días).`,
      reason:
        creatineProduct.id === 'dymatize-creatine-creapure'
          ? 'Sello alemán Creapure® de máxima pureza y disolución limpia.'
          : 'Monohidrato micronizado estándar de oro para fuerza explosiva y volumen muscular.',
      dailyCostDop: Math.round(
        creatineVariant.priceDop /
          Math.max(1, Math.floor(creatineVariant.grams / creatineDailyGrams))
      ),
    },
    {
      slotLabel: secondSlotLabel,
      timing: secondTiming,
      product: secondProduct,
      variant: secondVariant,
      flavor: secondProduct.flavors[0] ?? 'Estándar',
      dosageNote: secondDosageNote,
      reason: secondReason,
      dailyCostDop: Math.round(secondVariant.priceDop / secondVariant.servings),
    },
    {
      slotLabel: '03 · Recuperación',
      timing:
        recoveryProduct.id === 'nordic-ultimate-omega'
          ? '13:00 · Con comida principal'
          : '22:30 · 45 min antes de dormir',
      product: recoveryProduct,
      variant: recoveryVariant,
      flavor: recoveryProduct.flavors[0] ?? 'Cápsulas',
      dosageNote: `${recoveryProduct.servingSize} (${recoveryVariant.servings} días de cobertura).`,
      reason:
        recoveryProduct.id === 'now-magnesium-glycinate'
          ? 'Magnesio quelado + BioPerine® para relajar musculatura y sostener sueño profundo.'
          : recoveryProduct.id === 'on-zma-recovery'
            ? 'Reposición nocturna de Zinc + Magnesio + B6 tras entrenamientos pesados.'
            : '1,280 mg EPA/DHA para reducir inflamación articular y acelerar la vuelta al entrenamiento.',
      dailyCostDop: Math.round(recoveryVariant.priceDop / recoveryVariant.servings),
    },
  ];

  const regularTotalDop = items.reduce((sum, item) => sum + item.variant.priceDop, 0);
  const savingsDop = Math.round(regularTotalDop * 0.15);
  const discountedTotalDop = regularTotalDop - savingsDop;
  const dailyCombinedCostDop = Math.round(
    items.reduce((sum, item) => sum + item.dailyCostDop, 0) * 0.85
  );

  const summaryTitle =
    input.goal === 'strength'
      ? 'Protocolo Fuerza & Potencia'
      : input.goal === 'definition'
        ? 'Protocolo Definición Limpia'
        : input.goal === 'performance-recovery'
          ? 'Protocolo Rendimiento 24h'
          : 'Protocolo Masa Muscular Limpia';

  const notes: string[] = [
    `Calibrado para ${weightKg} kg entrenando ${input.daysPerWeek} días/semana.`,
  ];
  if (nightSafetyApplied) {
    notes.push(
      'Regla nocturna activa: excluimos estimulantes con cafeína alta porque entrenas después de las 7:00 PM.'
    );
  }
  if (lactoseSafetyApplied) {
    notes.push(
      'Filtro digestivo activo: seleccionamos fórmulas sin lactosa / hidrolizadas.'
    );
  }

  return {
    weightKg,
    creatineDailyGrams,
    proteinDailyTargetMin: proteinRange.min,
    proteinDailyTargetMax: proteinRange.max,
    nightSafetyApplied,
    lactoseSafetyApplied,
    summaryTitle,
    summaryNote: notes.join(' '),
    items,
    regularTotalDop,
    discountedTotalDop,
    savingsDop,
    dailyCombinedCostDop,
  };
}
