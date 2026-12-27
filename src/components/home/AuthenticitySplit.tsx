import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

const AUDIT_POINTS = [
  {
    spec: 'Sello doble',
    detail:
      'Banda termoencogible intacta alrededor de la tapa y sello interno de inducción sin perforaciones.',
  },
  {
    spec: 'Lote trazable',
    detail:
      'Cada envase incluye código de lote vigente que puedes consultar antes o después de recibir tu entrega.',
  },
  {
    spec: 'Clima controlado',
    detail:
      'Almacenamiento por debajo de 24 °C en Santo Domingo para evitar grumos en creatina y oxidación en Omega-3.',
  },
] as const;

export function AuthenticitySplit() {
  return (
    <section className="border-b border-[#DDD8CE] bg-white py-20 lg:py-28">
      <div className="kx-wrap">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Structured Anti-Counterfeit Commitment */}
          <div className="lg:col-span-6">
            <h2 className="font-display text-[clamp(2rem,3.8vw,3.1rem)] leading-[1.03] font-black tracking-[-0.03em] text-[#121211]">
              Cero réplicas. Verificas cada sello antes de pagar.
            </h2>
            <p className="mt-4 max-w-[52ch] text-sm leading-relaxed text-[#57534E] sm:text-base">
              En el mercado de suplementos en República Dominicana la
              adulteración es un riesgo real. Por eso en KINETIX cada entrega
              pasa tres controles verificables a simple vista.
            </p>

            <dl className="mt-8 divide-y divide-[#DDD8CE] border-y border-[#DDD8CE]">
              {AUDIT_POINTS.map((item) => (
                <div
                  key={item.spec}
                  className="grid gap-1.5 py-4 sm:grid-cols-12 sm:gap-4"
                >
                  <dt className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#121211] sm:col-span-4">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#157347]" />
                    <span>{item.spec}</span>
                  </dt>
                  <dd className="text-sm leading-relaxed text-[#57534E] sm:col-span-8">
                    {item.detail}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/autenticidad"
                className="kx-press inline-flex min-h-[48px] items-center gap-2 rounded-[3px] bg-[#111214] px-5 text-sm font-semibold text-white hover:bg-[#A81D27]"
              >
                <span>Verificar un código de lote</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <span className="font-mono text-xs tabular-nums text-[#57534E]">
                Ej. de prueba: KX-ON-2609 · KX-DYM-2611
              </span>
            </div>
          </div>

          {/* Right: Bespoke Precision Lab Studio Photograph (no caption under image) */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-[4px] border border-[#DDD8CE] bg-[#EAE6DF]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/editorial/lab-precision-scale.jpg"
                alt="Báscula digital de precisión en acero inoxidable junto a dosificador de creatina micronizada y vaso de agua"
                loading="lazy"
                className="aspect-[16/11] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
