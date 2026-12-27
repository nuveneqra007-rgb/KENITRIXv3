'use client';

import Link from 'next/link';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { useState } from 'react';
import { ProductImage } from '@/components/ui/ProductImage';
import { FAQ_ITEMS, getProductByBatchCode, PRODUCTS } from '@/data/products';
import { buildSimpleWhatsappUrl } from '@/lib/whatsapp';

const SAMPLE_CODES = [
  'KX-ON-2609',
  'KX-DYM-2611',
  'KX-ISO-2612',
  'KX-NOW-2610',
] as const;

export function BatchVerifierClient() {
  const [inputCode, setInputCode] = useState('KX-ON-2609');
  const [searchedCode, setSearchedCode] = useState('KX-ON-2609');
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0]!.id);

  const matchedProduct = getProductByBatchCode(searchedCode);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSearchedCode(inputCode.trim().toUpperCase());
  };

  return (
    <div className="space-y-16">
      {/* Interactive Inventory Batch Verification Console */}
      <section className="rounded-[4px] border border-[#272A30] bg-[#111214] p-6 text-[#F4F2EE] sm:p-8 lg:p-10">
        <div className="grid items-start gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Verificador de Lote de Inventario RD
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#A6A29B]">
              Consulta un código de lote registrado en nuestro depósito de Santo
              Domingo para confirmar producto, origen, sello de fábrica y fecha
              de vencimiento.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 flex gap-2.5">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#A6A29B]" />
                <input
                  type="text"
                  value={inputCode}
                  onChange={(e) => setInputCode(e.target.value)}
                  placeholder="Ej. KX-ON-2609"
                  aria-label="Código de lote KINETIX"
                  className="h-12 w-full rounded-[3px] border border-[#272A30] bg-[#191B1F] pr-3 pl-10 font-mono text-base uppercase tracking-wider text-white placeholder:text-[#78716C] focus:border-[#A81D27] focus:outline-none sm:text-sm"
                />
              </div>
              <button
                type="submit"
                className="kx-press h-12 shrink-0 rounded-[3px] bg-[#A81D27] px-5 text-xs font-semibold text-white hover:bg-[#87151E]"
              >
                Consultar
              </button>
            </form>

            {/* Quick clickable example batch codes */}
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="font-mono text-[11px] text-[#78716C]">
                Lotes activos:
              </span>
              {SAMPLE_CODES.map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => {
                    setInputCode(code);
                    setSearchedCode(code);
                  }}
                  className={`kx-press rounded-[2px] border px-2.5 py-1 font-mono text-[11px] tabular-nums ${
                    searchedCode === code
                      ? 'border-white bg-white text-[#111214] font-semibold'
                      : 'border-[#272A30] bg-[#191B1F] text-[#D6D3CE] hover:border-[#78716C]'
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>

            <p className="mt-5 font-mono text-[11px] text-[#78716C]">
              Nota transparente: esta consulta valida códigos registrados en el
              inventario interno de KINETIX Lab RD ({PRODUCTS.length} lotes
              activos).
            </p>
          </div>

          {/* Result Panel */}
          <div className="lg:col-span-6">
            {matchedProduct ? (
              <div className="rounded-[4px] border border-[#157347]/60 bg-[#191B1F] p-5 sm:p-6">
                <div className="flex items-center justify-between gap-2 border-b border-[#272A30] pb-4">
                  <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[#22C55E]">
                    <CheckCircle2 className="h-4 w-4" />
                    <span>LOTE VERIFICADO EN INVENTARIO RD</span>
                  </span>
                  <span className="font-mono text-xs font-bold tabular-nums text-white">
                    {matchedProduct.batchSample.code}
                  </span>
                </div>

                <div className="mt-4 flex items-center gap-4">
                  <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-[3px] bg-[#111214] p-2">
                    <ProductImage
                      src={matchedProduct.cutoutImage ?? matchedProduct.image}
                      alt={matchedProduct.name}
                      onDarkSurface
                      className="h-full w-full"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#A6A29B]">
                      {matchedProduct.brand} · {matchedProduct.sku}
                    </p>
                    <h3 className="mt-0.5 font-display text-lg font-bold text-white">
                      {matchedProduct.name}
                    </h3>
                    <Link
                      href={`/producto/${matchedProduct.slug}`}
                      className="mt-1 inline-flex items-center gap-1 font-mono text-xs text-[#FCA5A5] hover:underline"
                    >
                      <span>Ver ficha completa</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>

                <dl className="mt-5 divide-y divide-[#272A30] border-t border-[#272A30] text-xs">
                  <div className="flex justify-between gap-4 py-2.5">
                    <dt className="text-[#A6A29B]">Origen</dt>
                    <dd className="text-right font-medium text-white">
                      {matchedProduct.batchSample.origin}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 py-2.5">
                    <dt className="text-[#A6A29B]">Vencimiento vigente</dt>
                    <dd className="font-mono font-semibold text-[#22C55E]">
                      {matchedProduct.batchSample.expiresAt}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 py-2.5">
                    <dt className="text-[#A6A29B]">Sello físico</dt>
                    <dd className="text-right text-[#D6D3CE]">
                      {matchedProduct.batchSample.sealType}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 py-2.5">
                    <dt className="text-[#A6A29B]">Conservación</dt>
                    <dd className="text-right text-[#D6D3CE]">
                      {matchedProduct.batchSample.storageSpec}
                    </dd>
                  </div>
                </dl>
              </div>
            ) : (
              <div className="rounded-[4px] border border-[#272A30] bg-[#191B1F] p-6">
                <div className="flex items-start gap-3">
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#F59E0B]" />
                  <div>
                    <h3 className="font-display text-base font-bold text-white">
                      Código &ldquo;{searchedCode || 'vacío'}&rdquo; no encontrado
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#A6A29B]">
                      Verifica que el código no tenga espacios extras o prueba
                      con uno de los lotes activos listados a la izquierda. Si
                      compraste un envase y deseas validar su sello con foto,
                      escríbenos directo.
                    </p>
                    <a
                      href={buildSimpleWhatsappUrl(
                        `Hola KINETIX RD, quiero verificar el código de lote: ${searchedCode}`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="kx-press mt-4 inline-flex h-10 items-center gap-1.5 rounded-[3px] border border-[#3B3F47] px-3.5 text-xs font-semibold text-white hover:border-white"
                    >
                      <ShieldCheck className="h-4 w-4 text-[#22C55E]" />
                      <span>Validar por WhatsApp con foto</span>
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Smooth Grid-Rows Accordion FAQ */}
      <section>
        <h2 className="font-display text-2xl font-bold tracking-tight text-[#121211] sm:text-3xl">
          Preguntas frecuentes sobre originalidad y envíos RD
        </h2>

        <div className="mt-6 divide-y divide-[#DDD8CE] border-y border-[#DDD8CE]">
          {FAQ_ITEMS.map((faq) => {
            const isOpen = openFaqId === faq.id;
            return (
              <div key={faq.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                  className="flex min-h-[58px] w-full items-center justify-between gap-4 py-4 text-left"
                >
                  <span className="font-display text-base font-bold text-[#121211] sm:text-lg">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#57534E] transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                      isOpen ? 'rotate-180 text-[#A81D27]' : ''
                    }`}
                  />
                </button>
                <div className="kx-accordion-panel" data-open={isOpen}>
                  <div className="kx-accordion-inner">
                    <p className="max-w-[68ch] pb-5 text-sm leading-relaxed text-[#57534E]">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
