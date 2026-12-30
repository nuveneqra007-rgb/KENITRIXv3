'use client';

import Link from 'next/link';
import { ArrowUpRight, Clock, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { useEffect, useState, type MouseEvent } from 'react';
import { LEGAL_DOCUMENTS, LEGAL_DOC_ORDER, parseLegalHash, type LegalDocId } from '@/data/legal';
import { buildSimpleWhatsappUrl } from '@/lib/whatsapp';
import { LegalModal } from './LegalModal';

const BUY_LINKS = [
  { href: '/catalogo', label: 'Todos los productos' },
  { href: '/catalogo?categoria=Creatina', label: 'Creatina' },
  { href: '/catalogo?categoria=Prote%C3%ADna', label: 'Proteína' },
  { href: '/catalogo?categoria=Pre-entreno', label: 'Pre-entreno' },
  { href: '/catalogo?categoria=Recuperaci%C3%B3n', label: 'Recuperación' },
] as const;

const RD_COVERAGE_ZONES = [
  {
    region: 'Gran Santo Domingo',
    detail: 'Entrega en 24 h · Pago contra entrega',
  },
  {
    region: 'Santiago & Cibao',
    detail: '24–48 h · MetroPac / Caribe Tours',
  },
  {
    region: 'Punta Cana & Este',
    detail: '24–48 h · Envío asegurado',
  },
  {
    region: 'Todo el país',
    detail: 'Envío gratis desde RD$3,500',
  },
] as const;

const PAYMENT_METHODS = ['Contra entrega', 'Popular', 'BHD', 'Banreservas'] as const;

export function Footer() {
  const [activeLegalDoc, setActiveLegalDoc] = useState<LegalDocId | null>(null);

  const whatsappHref = buildSimpleWhatsappUrl(
    'Hola KINETIX, necesito ayuda para elegir un suplemento en República Dominicana.'
  );

  useEffect(() => {
    const syncFromHash = () => {
      const parsed = parseLegalHash(window.location.hash);
      if (parsed) {
        setActiveLegalDoc(parsed);
      }
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const handleOpenLegal = (doc: LegalDocId) => {
    setActiveLegalDoc(doc);
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', `#${doc}`);
    }
  };

  const handleCloseLegal = () => {
    setActiveLegalDoc(null);
    if (typeof window !== 'undefined' && parseLegalHash(window.location.hash)) {
      window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}`);
    }
  };

  const handleLegalClick = (event: MouseEvent<HTMLAnchorElement>, doc: LegalDocId) => {
    event.preventDefault();
    handleOpenLegal(doc);
  };

  return (
    <>
      <footer
        id="contacto"
        className="relative overflow-hidden border-t border-[#E6E6E0] bg-[#F1F1EC] pt-16 text-[#5A5A56]"
      >
        <div className="kx-wrap">
          {/* Structured 4-Column Architectural Grid in Pure Monochrome Gallery */}
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
            {/* Col 1: Brand & Direct Contact */}
            <div className="lg:col-span-4">
              <Link
                href="/"
                className="font-display inline-block text-lg font-bold tracking-[-0.04em] text-[#0E0E0E]"
              >
                KINETIX
              </Link>

              <p className="mt-4 max-w-[34ch] text-sm leading-relaxed text-[#5A5A56]">
                Suplementación deportiva multi-marca 100% original y sellada de fábrica en
                República Dominicana.
              </p>

              <ul className="mt-5 space-y-2.5 text-[13px] text-[#32322F]">
                <li className="flex items-center gap-2.5">
                  <Phone className="h-3.5 w-3.5 shrink-0 text-[#8B8B85]" aria-hidden="true" />
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tabular-nums transition-colors hover:text-[#0E0E0E]"
                  >
                    +1 (809) 631-4386
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-[#8B8B85]" aria-hidden="true" />
                  <span>Santo Domingo, Distrito Nacional, RD</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Clock className="h-3.5 w-3.5 shrink-0 text-[#8B8B85]" aria-hidden="true" />
                  <span>Lun – Sáb · 8:30 a.m. – 6:00 p.m. AST</span>
                </li>
              </ul>
            </div>

            {/* Col 2: Comprar */}
            <div className="lg:col-span-2">
              <p className="font-display text-xs font-bold tracking-[0.04em] text-[#0E0E0E]">
                Comprar
              </p>
              <ul className="mt-4 space-y-2.5 text-[13.5px]">
                {BUY_LINKS.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="kx-link-draw inline-block text-[#5A5A56] transition-colors duration-150 hover:text-[#0E0E0E]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 3: Ayuda */}
            <div className="lg:col-span-2">
              <p className="font-display text-xs font-bold tracking-[0.04em] text-[#0E0E0E]">
                Ayuda
              </p>
              <ul className="mt-4 space-y-2.5 text-[13.5px]">
                <li>
                  <Link
                    href="/#envios"
                    className="kx-link-draw inline-block text-[#5A5A56] transition-colors duration-150 hover:text-[#0E0E0E]"
                  >
                    Envíos y entregas
                  </Link>
                </li>
                <li>
                  <a
                    href="#devoluciones"
                    onClick={(event) => handleLegalClick(event, 'devoluciones')}
                    className="kx-link-draw inline-block text-[#5A5A56] transition-colors duration-150 hover:text-[#0E0E0E]"
                  >
                    Devoluciones y garantía
                  </a>
                </li>
                <li>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#5A5A56] transition-colors duration-150 hover:text-[#0E0E0E]"
                  >
                    <span>Contacto WhatsApp</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>

            {/* Col 4: Cobertura y Despacho RD */}
            <div id="envios" className="scroll-mt-24 lg:col-span-4">
              <p className="font-display text-xs font-bold tracking-[0.04em] text-[#0E0E0E]">
                Cobertura y despacho en RD
              </p>
              <div className="mt-4 grid grid-cols-1 gap-x-6 gap-y-3.5 sm:grid-cols-2">
                {RD_COVERAGE_ZONES.map((zone) => (
                  <div key={zone.region}>
                    <p className="text-[13px] font-semibold text-[#0E0E0E]">{zone.region}</p>
                    <p className="mt-0.5 text-xs leading-snug text-[#5A5A56] tabular-nums">
                      {zone.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-5">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="kx-press inline-flex h-10 items-center gap-2 rounded-[3px] bg-[#0E0E0E] px-4 text-xs font-semibold text-white hover:bg-[#262624]"
                >
                  <span>Atención directa por WhatsApp</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Legal, Nutritional Notice & Accepted Payments Strip */}
          <div className="mt-14 border-t border-[#E2E2DC] pt-6">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div className="space-y-2.5 text-xs text-[#70706A]">
                <p className="tabular-nums text-[#5A5A56]">
                  © {new Date().getFullYear()} KINETIX RD · Todos los derechos reservados.
                </p>
                <nav
                  aria-label="Enlaces legales"
                  className="flex flex-wrap items-center gap-x-5 gap-y-1.5"
                >
                  {LEGAL_DOC_ORDER.map((docId) => {
                    const legalDoc = LEGAL_DOCUMENTS[docId];
                    return (
                      <a
                        key={docId}
                        href={legalDoc.hash}
                        onClick={(event) => handleLegalClick(event, docId)}
                        className="text-xs font-medium text-[#32322F] transition-colors duration-150 hover:text-[#0E0E0E]"
                      >
                        {legalDoc.shortLabel}
                      </a>
                    );
                  })}
                </nav>
                <p className="max-w-[70ch] text-[11.5px] leading-relaxed text-[#7A7A74]">
                  Aviso nutricional: suplementos deportivos formulados para adultos sanos. No
                  sustituyen una alimentación balanceada ni tratamiento médico.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="mr-1 text-xs font-medium text-[#70706A]">Aceptamos:</span>
                {PAYMENT_METHODS.map((method) => (
                  <span
                    key={method}
                    className="rounded-[2px] border border-[#DDDCD5] bg-[#FBFBF9] px-2.5 py-1 text-[11px] font-semibold text-[#262624]"
                  >
                    {method}
                  </span>
                ))}
                <span className="inline-flex items-center gap-1 rounded-[2px] border border-[#DDDCD5] bg-[#FBFBF9] px-2.5 py-1 text-[11px] font-semibold text-[#0E0E0E]">
                  <ShieldCheck className="h-3 w-3 text-[#0E0E0E]" aria-hidden="true" />
                  <span>Originales</span>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Monumental Subtle Bottom-Bleed KINETIX Gallery Watermark */}
        <div
          aria-hidden="true"
          className="pointer-events-none mt-8 overflow-hidden select-none text-center"
        >
          <span className="font-display block -mb-[0.16em] bg-gradient-to-b from-[#0E0E0E]/[0.075] to-[#0E0E0E]/[0.012] bg-clip-text text-[clamp(4.5rem,17vw,14.5rem)] font-bold tracking-[0.04em] whitespace-nowrap text-transparent leading-none">
            KINETIX
          </span>
        </div>
      </footer>

      <LegalModal
        activeDoc={activeLegalDoc}
        onSelectDoc={handleOpenLegal}
        onClose={handleCloseLegal}
      />
    </>
  );
}
