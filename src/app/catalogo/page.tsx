import type { Metadata } from 'next';
import { CatalogClient } from '@/components/catalog/CatalogClient';
import type { CatalogFilter } from '@/types/store';

export const metadata: Metadata = {
  title: 'Catálogo de Suplementos Originales',
  description:
    'Explora 12 fórmulas originales de Optimum Nutrition, Dymatize, MuscleTech, Isopure, Ghost, Cellucor, NOW y Nordic Naturals con comparador por porción.',
};

const VALID_CATEGORIES = new Set<CatalogFilter>([
  'Todos',
  'Creatina',
  'Proteína',
  'Pre-entreno',
  'Recuperación',
]);

interface CatalogPageProps {
  searchParams: Promise<{
    categoria?: string;
  }>;
}

export default async function CatalogPage({ searchParams }: CatalogPageProps) {
  const sp = await searchParams;

  const initialCategory: CatalogFilter =
    sp.categoria && VALID_CATEGORIES.has(sp.categoria as CatalogFilter)
      ? (sp.categoria as CatalogFilter)
      : 'Todos';

  return (
    <section className="bg-[#FBFBF9] py-10 sm:py-14">
      <div className="kx-wrap">
        <h1 className="mb-8 font-display text-[clamp(2rem,4vw,3rem)] leading-[1] font-bold tracking-[-0.035em] text-[#0E0E0E]">
          Catálogo
        </h1>
        <CatalogClient initialCategory={initialCategory} />
      </div>
    </section>
  );
}
