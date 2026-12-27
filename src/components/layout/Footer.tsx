import Link from 'next/link';
import { ArrowUpRight, ShieldCheck } from 'lucide-react';
import { buildSimpleWhatsappUrl } from '@/lib/whatsapp';

export function Footer() {
  const whatsappHref = buildSimpleWhatsappUrl(
    'Hola KINETIX RD, necesito asesoría para elegir mi protocolo de suplementación.'
  );

  return (
    <footer className="border-t border-[#272A30] bg-[#111214] text-[#F4F2EE]">
      <div className="kx-wrap py-16 lg:py-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Summary */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-[2px] bg-[#A81D27] font-display text-sm font-black text-white">
                K
              </span>
              <span className="font-display text-lg font-black tracking-[-0.04em]">
                KINETIX
              </span>
              <span className="border-l border-[#272A30] pl-2.5 font-mono text-[11px] uppercase tracking-[0.06em] text-[#A6A29B]">
                LAB · RD
              </span>
            </div>
            <p className="mt-4 max-w-[34ch] text-sm leading-relaxed text-[#A6A29B]">
              Casa multi-marca de suplementación deportiva original en República
              Dominicana. Sello térmico verificable, dosis claras y entrega en
              24–48 horas.
            </p>
            <div className="mt-6 inline-flex items-center gap-2 rounded-[2px] border border-[#272A30] bg-[#191B1F] px-3 py-2 text-xs text-[#D6D3CE]">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#22C55E]" />
              <span>12 fórmulas originales selladas de fábrica</span>
            </div>
          </div>

          {/* Catalog Links */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#A6A29B]">
              Catálogo
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#D6D3CE]">
              <li>
                <Link
                  href="/catalogo?categoria=Creatina"
                  className="kx-link-draw inline-block hover:text-white"
                >
                  Creatinas
                </Link>
              </li>
              <li>
                <Link
                  href="/catalogo?categoria=Prote%C3%ADna"
                  className="kx-link-draw inline-block hover:text-white"
                >
                  Proteínas Whey
                </Link>
              </li>
              <li>
                <Link
                  href="/catalogo?categoria=Pre-entreno"
                  className="kx-link-draw inline-block hover:text-white"
                >
                  Pre-entrenos
                </Link>
              </li>
              <li>
                <Link
                  href="/catalogo?categoria=Recuperaci%C3%B3n"
                  className="kx-link-draw inline-block hover:text-white"
                >
                  Recuperación
                </Link>
              </li>
            </ul>
          </div>

          {/* Lab Tools */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#A6A29B]">
              Herramientas Lab
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#D6D3CE]">
              <li>
                <Link
                  href="/protocolo"
                  className="kx-link-draw inline-block hover:text-white"
                >
                  Diagnóstico de Protocolo (4 pasos)
                </Link>
              </li>
              <li>
                <Link
                  href="/protocolo?modo=workbench"
                  className="kx-link-draw inline-block hover:text-white"
                >
                  Armador de Stack (−10 % / −15 %)
                </Link>
              </li>
              <li>
                <Link
                  href="/autenticidad"
                  className="kx-link-draw inline-block hover:text-white"
                >
                  Verificador de Lotes RD
                </Link>
              </li>
              <li>
                <Link
                  href="/checkout"
                  className="kx-link-draw inline-block hover:text-white"
                >
                  Checkout y Zonas de Envío
                </Link>
              </li>
            </ul>
          </div>

          {/* RD Logistics & Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#A6A29B]">
              Logística & Pagos RD
            </h3>
            <dl className="mt-4 space-y-2.5 text-xs leading-relaxed text-[#A6A29B]">
              <div>
                <dt className="font-semibold text-[#E7E5E4]">
                  Gran Santo Domingo · 24 h
                </dt>
                <dd>Pago contra entrega o transferencia.</dd>
              </div>
              <div>
                <dt className="font-semibold text-[#E7E5E4]">
                  Interior del país · 24–48 h
                </dt>
                <dd>MetroPac y Caribe Tours · Gratis desde RD$3,500.</dd>
              </div>
              <div>
                <dt className="font-semibold text-[#E7E5E4]">
                  Bancos disponibles
                </dt>
                <dd>Popular · BHD · Banreservas</dd>
              </div>
            </dl>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="kx-press mt-5 inline-flex min-h-[42px] items-center gap-2 rounded-[3px] border border-[#272A30] bg-[#191B1F] px-4 text-xs font-semibold text-white hover:border-[#A81D27] hover:bg-[#A81D27]"
            >
              <span>Asesoría directa por WhatsApp</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Bottom Architectural Wordmark & Legal */}
        <div className="mt-14 border-t border-[#272A30] pt-8">
          <div className="flex flex-col justify-between gap-4 text-xs text-[#78716C] sm:flex-row sm:items-center">
            <p>
              © {new Date().getFullYear()} KINETIX Lab RD. Distribución
              multi-marca en República Dominicana.
            </p>
            <p className="font-mono text-[11px] tabular-nums">
              Las referencias de dosis son orientativas y no sustituyen criterio
              médico.
            </p>
          </div>

          <div
            aria-hidden="true"
            className="mt-8 select-none overflow-hidden font-display text-[clamp(3.2rem,14vw,10.5rem)] leading-[0.82] font-black tracking-[-0.05em] text-white/[0.045]"
          >
            KINETIX
          </div>
        </div>
      </div>
    </footer>
  );
}
