import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export function StackTeaser() {
  return (
    <section className="bg-[#EAE6DF] py-20 lg:py-24">
      <div className="kx-wrap">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="font-display text-[clamp(2rem,4vw,3.3rem)] leading-[1.01] font-black tracking-[-0.03em] text-[#121211]">
              Arma tu stack completo y ahorra hasta 15 % con envío gratis.
            </h2>
            <p className="mt-4 max-w-[54ch] text-sm leading-relaxed text-[#57534E] sm:text-base">
              Responde 4 datos (objetivo, peso corporal, horario de entreno y
              digestión) para recibir tu protocolo dosificado, o combina 3
              productos manualmente en el Workbench.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/protocolo"
                className="kx-press inline-flex min-h-[50px] items-center justify-center gap-2 rounded-[3px] bg-[#A81D27] px-6 text-sm font-semibold text-white hover:bg-[#87151E]"
              >
                <span>Iniciar Diagnóstico (60 s)</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/protocolo?modo=workbench"
                className="kx-press inline-flex min-h-[50px] items-center justify-center rounded-[3px] border border-[#121211] bg-transparent px-6 text-sm font-semibold text-[#121211] hover:bg-[#111214] hover:text-white"
              >
                Abrir Stack Workbench
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <dl className="divide-y divide-[#C4BDB1] border-y border-[#C4BDB1]">
              <div className="flex items-baseline justify-between py-4">
                <dt className="text-sm font-semibold text-[#121211]">
                  2 productos en bolsa
                </dt>
                <dd className="font-mono text-lg font-bold tabular-nums text-[#121211]">
                  −10 % automático
                </dd>
              </div>
              <div className="flex items-baseline justify-between py-4">
                <dt className="text-sm font-semibold text-[#121211]">
                  3 o más productos
                </dt>
                <dd className="font-mono text-lg font-bold tabular-nums text-[#A81D27]">
                  −15 % + Envío Gratis
                </dd>
              </div>
              <div className="flex items-baseline justify-between py-4">
                <dt className="text-sm font-semibold text-[#121211]">
                  Reposición cada 30 días
                </dt>
                <dd className="font-mono text-lg font-bold tabular-nums text-[#157347]">
                  −12 % sin contrato
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
