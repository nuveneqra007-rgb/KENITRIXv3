import type { Metadata } from 'next';
import { CatalogClient } from '@/components/catalog/CatalogClient';
import { BRANDS } from '@/data/products';
import type { CatalogFilter, GoalTag } from '@/types/store';

export const metadata: Metadata = {
  title: 'Catálogo de Suplementos Originales',
  description:
    'Explora 12 fórmulas originales de Optimum Nutrition, Dymatize, MuscleTech, Isopure, Ghost, Cellucor, NOW y Nordic Naturals con filtros técnicos y comparador lado a lado.',
};

const VALID_CATEGORIES = new Set<CatalogFilter>([
  'Todos',
  'Creatina',
  'Proteína',
  'Pre-entreno',
  'Recuperación',
]);

const VALID_GOALS = new Set<GoalTag>([
  'fuerza',
  'masa-definicion',
  'energia-foco',
  'sueno-recuperacion',
]);

interface CatalogPageProps {
  searchParams: Promise<{
    categoria?: string;
    objetivo?: string;
    marca?: string;
  }>;
}

export default async function CatalogPage({ searchParams }: CatalogPageProps) {
  const sp = await searchParams;

  const initialCategory: CatalogFilter =
    sp.categoria && VALID_CATEGORIES.has(sp.categoria as CatalogFilter)
      ? (sp.categoria as CatalogFilter)
      : 'Todos';

  const initialGoal: GoalTag | 'all' =
    sp.objetivo && VALID_GOALS.has(sp.objetivo as GoalTag)
      ? (sp.objetivo as GoalTag)
      : 'all';

  const initialBrand =
    sp.marca && (BRANDS as readonly string[]).includes(sp.marca)
      ? sp.marca
      : 'all';

  return (
    <CatalogClient
      initialCategory={initialCategory}
      initialGoal={initialGoal}
      initialBrand={initialBrand}
    />
  );
}
