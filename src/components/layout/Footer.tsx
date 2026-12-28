import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { buildSimpleWhatsappUrl } from '@/lib/whatsapp';

export function Footer() {
  const whatsappHref = buildSimpleWhatsappUrl(
    'Hola KINETIX, necesito ayuda para elegir un suplemento en República Dominicana.'
  );

  return (
    <footer className="border-t border-[#E6E6E0] bg-[#F1F1EC] text-[#0E0E0E]">
      <div className="kx-wrap py-14 lg:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Summary */}
          <div className="lg:col-span-5">
            <Link
              href="/"
              className="font-display text-lg font-bold tracking-[-0.04em] text-[#0E0E0E]"
            >
              KINETIX
            </Link>
            <p className="mt-3 max-w-[36ch] text-sm leading-relaxed text-[#5A5A56]">
              Suplementación deportiva original de marcas líderes en República
              Dominicana. Envases sellados de fábrica y entrega en 24–48 horas.
            </p>
          </div>

          {/* Catalog Links */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#8B8B85]">
              Catálogo
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#5A5A56]">
              <li>
                <Link
                  href="/catalogo?categoria=Creatina"
                  className="kx-link-draw inline-block hover:text-[#0E0E0E]"
                >
                  Creatina
                </Link>
              </li>
              <li>
                <Link
                  href="/catalogo?categoria=Prote%C3%ADna"
                  className="kx-link-draw inline-block hover:text-[#0E0E0E]"
                >
                  Proteína
                </Link>
              </li>
              <li>
                <Link
                  href="/catalogo?categoria=Pre-entreno"
                  className="kx-link-draw inline-block hover:text-[#0E0E0E]"
                >
                  Pre-entreno
                </Link>
              </li>
              <li>
                <Link
                  href="/catalogo?categoria=Recuperaci%C3%B3n"
                  className="kx-link-draw inline-block hover:text-[#0E0E0E]"
                >
                  Recuperación
                </Link>
              </li>
            </ul>
          </div>

          {/* RD Logistics & Contact */}
          <div className="lg:col-span-4">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#8B8B85]">
              Envíos y pagos RD
            </h3>
            <dl className="mt-4 space-y-2.5 text-xs leading-relaxed text-[#5A5A56]">
              <div>
                <dt className="font-semibold text-[#0E0E0E]">
                  Gran Santo Domingo · 24 h
                </dt>
                <dd>Pago contra entrega o transferencia.</dd>
              </div>
              <div>
                <dt className="font-semibold text-[#0E0E0E]">
                  Santiago e interior · 24–48 h
                </dt>
                <dd>MetroPac y Caribe Tours · Gratis desde RD$3,500.</dd>
              </div>
              <div>
                <dt className="font-semibold text-[#0E0E0E]">
                  Transferencia bancaria
                </dt>
                <dd>Banco Popular · BHD · Banreservas</dd>
              </div>
            </dl>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="kx-press mt-5 inline-flex h-10 items-center gap-2 rounded-[3px] bg-[#0E0E0E] px-4 text-xs font-semibold text-white hover:bg-[#262624]"
            >
              <span>Escribir por WhatsApp</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Bottom Legal */}
        <div className="mt-12 flex flex-col justify-between gap-3 border-t border-[#E6E6E0] pt-6 text-xs text-[#8B8B85] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} KINETIX. Distribución de suplementación
            deportiva en República Dominicana.
          </p>
          <p className="tabular-nums">
            Las dosis de referencia no sustituyen criterio médico.
          </p>
        </div>
      </div>
    </footer>
  );
}
