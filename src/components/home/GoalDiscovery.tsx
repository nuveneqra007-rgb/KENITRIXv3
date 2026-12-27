import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { ProductCard } from '@/components/catalog/ProductCard';
import { GOAL_LABELS, getProductById } from '@/data/products';
import type { GoalTag, Product } from '@/types/store';

const FEATURED_IDS = [
  'on-micronized-creatine',
  'on-gold-standard-whey',
  'ghost-legend-v4',
  'now-magnesium-glycinate',
] as const;

const ORDERED_GOALS: GoalTag[] = [
  'fuerza',
  'masa-definicion',
  'energia-foco',
  'sueno-recuperacion',
];

export function GoalDiscovery() {
  const featured = FEATURED_IDS.map((id) => getProductById(id)).filter(
    (p): p is Product => Boolean(p)
  );

  return (
    <section className="border-b border-[#DDD8CE] bg-[#F4F2EE] py-20 lg:py-28">
      <div className="kx-wrap">
        {/* Top Editorial Split: Real Studio Photograph + Typographic Goal Index */}
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <h2 className="font-display text-[clamp(2rem,3.8vw,3.1rem)] leading-[1.03] font-black tracking-[-0.03em] text-[#121211]">
                Filtra por objetivo, no por promesas de etiqueta.
              </h2>
              <p className="mt-3.5 max-w-[52ch] text-sm leading-relaxed text-[#57534E] sm:text-base">
                Organizamos las 8 marcas internacionales por resultado físico,
                nivel de estimulantes y costo real por servicio.
              </p>
            </div>

            <div className="mt-8 overflow-hidden rounded-[4px] border border-[#DDD8CE] bg-[#EAE6DF]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/editorial/editorial-training-ritual.jpg"
                alt="Atleta preparando batido post-entrenamiento en concreto iluminado"
                loading="lazy"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
          </div>

          <div className="flex flex-col justify-center lg:col-span-6">
            <div className="divide-y divide-[#DDD8CE] border-y border-[#DDD8CE]">
              {ORDERED_GOALS.map((goalKey) => {
                const goal = GOAL_LABELS[goalKey];
                return (
                  <Link
                    key={goalKey}
                    href={`/catalogo?objetivo=${goalKey}`}
                    className="group flex items-start justify-between gap-4 py-5 transition-colors duration-150 hover:bg-white/60 sm:px-3"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        <h3 className="font-display text-xl font-bold tracking-tight text-[#121211] group-hover:text-[#A81D27] transition-colors duration-150">
                          {goal.title}
                        </h3>
                        <span className="font-mono text-[11px] tabular-nums text-[#57534E]">
                          {goal.metric}
                        </span>
                      </div>
                      <p className="mt-1.5 max-w-[46ch] text-sm leading-relaxed text-[#57534E]">
                        {goal.description}
                      </p>
                    </div>
                    <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-[#57534E] transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#A81D27]" />
                  </Link>
                );
              })}
            </div>
          </div>
        </div>

        {/* Flagship 4-Product Selection */}
        <div className="mt-16 lg:mt-20">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h2 className="font-display text-2xl font-bold tracking-[-0.025em] text-[#121211] sm:text-3xl">
              Fórmulas más elegidas en RD
            </h2>
            <Link
              href="/catalogo"
              className="kx-link-draw inline-flex items-center gap-1.5 text-sm font-semibold text-[#121211]"
            >
              <span>Ver las 12 fórmulas y comparador</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
