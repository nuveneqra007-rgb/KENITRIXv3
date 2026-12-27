export type ProductCategory =
  | 'Creatina'
  | 'Proteína'
  | 'Pre-entreno'
  | 'Recuperación';

export type CatalogFilter = 'Todos' | ProductCategory;

export type GoalTag =
  | 'fuerza'
  | 'masa-definicion'
  | 'energia-foco'
  | 'sueno-recuperacion';

export type ProtocolWindowId = 'morning' | 'pre' | 'post' | 'night';

export type CaffeineTier = 'all' | 'none' | 'moderate' | 'high';

export type SortOption =
  | 'recommended'
  | 'cost-per-serving'
  | 'price-asc'
  | 'price-desc';

export type StackRole = 'creatine' | 'performance' | 'recovery';

export interface ProductVariant {
  id: string;
  sizeLabel: string;
  grams: number;
  servings: number;
  priceDop: number;
  stock: number;
}

export interface ProductMacro {
  label: string;
  value: string;
}

export interface ProductBatchInfo {
  code: string;
  origin: string;
  expiresAt: string;
  sealType: string;
  lotDate: string;
  storageSpec: string;
}

export interface ProductColorProfile {
  dot: string;
  tint: string;
  text: string;
}

export interface Product {
  id: string;
  slug: string;
  sku: string;
  brand: string;
  name: string;
  shortName: string;
  subtitle: string;
  category: ProductCategory;
  goalTags: GoalTag[];
  protocolWindow: ProtocolWindowId;
  protocolTimeLabel: string;
  protocolPhaseLabel: string;
  caffeineMg: number;
  lactoseFree: boolean;
  puritySpec: string;
  keyMetricLabel: string;
  keyMetricValue: string;
  shortDescription: string;
  image: string;
  cutoutImage?: string;
  servingSize: string;
  servingGrams: number;
  usageProtocol: string;
  macros: ProductMacro[];
  ingredients: string[];
  flavors: string[];
  variants: ProductVariant[];
  stackRole: StackRole;
  batchSample: ProductBatchInfo;
  colorProfile: ProductColorProfile;
  isFlagship?: boolean;
}

export interface CartItem {
  key: string;
  productId: string;
  slug: string;
  variantId: string;
  name: string;
  brand: string;
  category: ProductCategory;
  sizeLabel: string;
  flavor: string;
  servings: number;
  unitPriceDop: number;
  quantity: number;
  image: string;
  isSubscription: boolean;
  fromStack?: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export type ShippingZoneId = 'gsd' | 'santiago' | 'interior';

export interface ShippingZone {
  id: ShippingZoneId;
  name: string;
  eta: string;
  carrier: string;
  feeDop: number;
  supportsCod: boolean;
}

export type PaymentMethodId = 'cod' | 'transfer' | 'whatsapp';

export type QuizGoal =
  | 'strength'
  | 'lean-mass'
  | 'definition'
  | 'performance-recovery';

export type TrainingTime = 'morning' | 'afternoon' | 'night';

export type DigestionPreference = 'standard' | 'lactose-free';

export interface DiagnosticInput {
  goal: QuizGoal;
  weightValue: number;
  weightUnit: 'lb' | 'kg';
  daysPerWeek: 3 | 4 | 5 | 6;
  trainingTime: TrainingTime;
  digestion: DigestionPreference;
}

export interface RecommendedProtocolItem {
  slotLabel: string;
  timing: string;
  product: Product;
  variant: ProductVariant;
  flavor: string;
  dosageNote: string;
  reason: string;
  dailyCostDop: number;
}

export interface DiagnosticResult {
  weightKg: number;
  creatineDailyGrams: number;
  proteinDailyTargetMin: number;
  proteinDailyTargetMax: number;
  nightSafetyApplied: boolean;
  lactoseSafetyApplied: boolean;
  summaryTitle: string;
  summaryNote: string;
  items: RecommendedProtocolItem[];
  regularTotalDop: number;
  discountedTotalDop: number;
  savingsDop: number;
  dailyCombinedCostDop: number;
}
