import type { Metadata } from 'next';
import { ShieldCheck } from 'lucide-react';
import { BatchVerifierClient } from '@/components/authenticity/BatchVerifierClient';
import { BRANDS } from '@/data/products';

export const metadata: Metadata = {
  title: 'Autenticidad y Verificador de Lotes RD',
  description:
    'Consulta códigos de lote del inventario KINETIX RD, conoce los 4 puntos de inspección física al recibir tu entrega y nuestra garantía contra sellos comprometidos.',
};

const SEAL_STEPS = [
  {
    code: '01',
    title: 'Banda termoencogible exterior',
    detail:
      'Debe cubrir completamente la unión entre la tapa y el cuello del envase sin rasgaduras ni pegamento artesanal.',
  },
  {
    code: '02',
    title: 'Sello de inducción interior',
    detail:
      'Al desenroscar la tapa en casa, la lámina interna debe estar adherida de forma uniforme al borde del frasco.',
  },
  {
    code: '03',
    title: 'Lote y vencimiento impresos con láser',
    detail:
      'Nunca aceptes stickers pegados encima de fechas borradas. Todo envase original trae lote y vencimiento impresos de fábrica.',
  },
  {
    code: '04',
    title: 'Garantía inmediata en entrega',
    detail:
      'En Gran Santo Domingo inspeccionas el sello antes de pagar. Si un envase llega golpeado o con sello flojo, lo reemplazamos sin costo.',
  },
] as const;

export default function AuthenticityPage() {
  return (
    <div className="kx-wrap py-10 lg:py-14">
      {/* Page Header */}
      <div className="grid items-center gap-10 border-b border-[#DDD8CE] pb-12 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <h1 className="font-display text-[clamp(2.1rem,4.5vw,3.5rem)] leading-[0.98] font-black tracking-[-0.03em] text-[#121211]">
            Garantía 100 % Original en República Dominicana.
          </h1>
          <p className="mt-4 max-w-[54ch] text-sm leading-relaxed text-[#57534E] sm:text-base">
            Cada suplemento que sale de KINETIX Lab RD se inspecciona en lote,
            sello térmico y conservación antes de despacharse. Aquí puedes
            verificar códigos de inventario y aprender qué revisar en 30
            segundos al recibir tu pedido.
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {BRANDS.map((brand) => (
              <span
                key={brand}
                className="inline-flex items-center gap-1.5 rounded-[2px] border border-[#DDD8CE] bg-white px-2.5 py-1 font-mono text-[11px] text-[#121211]"
              >
                <ShieldCheck className="h-3.5 w-3.5 text-[#157347]" />
                <span>{brand}</span>
              </span>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-[4px] border border-[#DDD8CE] bg-[#EAE6DF]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/editorial/lab-precision-scale.jpg"
              alt="Inspección de precisión con báscula de acero inoxidable y creatina micronizada"
              className="aspect-[16/10] w-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Interactive Verifier + FAQ */}
      <div className="mt-12">
        <BatchVerifierClient />
      </div>

      {/* 4-Point Physical Inspection Guide */}
      <section className="mt-16 border-t border-[#DDD8CE] pt-12">
        <h2 className="font-display text-2xl font-bold tracking-tight text-[#121211] sm:text-3xl">
          4 puntos que revisar al recibir tu pedido
        </h2>

        <div className="mt-6 divide-y divide-[#DDD8CE] border-y border-[#DDD8CE]">
          {SEAL_STEPS.map((item) => (
            <div
              key={item.code}
              className="grid gap-2 py-5 sm:grid-cols-12 sm:items-baseline sm:gap-6"
            >
              <span className="font-mono text-xs font-bold text-[#A81D27] sm:col-span-1">
                {item.code}
              </span>
              <h3 className="font-display text-base font-bold text-[#121211] sm:col-span-4">
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed text-[#57534E] sm:col-span-7">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
