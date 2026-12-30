'use client';

import { ArrowUpRight, CheckCircle2, FileText, RotateCcw, ShieldCheck, X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { LEGAL_DOCUMENTS, LEGAL_DOC_ORDER, type LegalDocId } from '@/data/legal';
import { buildSimpleWhatsappUrl } from '@/lib/whatsapp';

interface LegalModalProps {
  activeDoc: LegalDocId | null;
  onSelectDoc: (doc: LegalDocId) => void;
  onClose: () => void;
}

const DOC_ICONS: Record<LegalDocId, typeof FileText> = {
  terminos: FileText,
  privacidad: ShieldCheck,
  devoluciones: RotateCcw,
};

const MOBILE_TAB_LABELS: Record<LegalDocId, string> = {
  terminos: 'Términos',
  privacidad: 'Privacidad',
  devoluciones: 'Devoluciones',
};

export function LegalModal({ activeDoc, onSelectDoc, onClose }: LegalModalProps) {
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (contentRef.current) {
      contentRef.current.scrollTop = 0;
    }
  }, [activeDoc]);

  useEffect(() => {
    if (!activeDoc) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeDoc, onClose]);

  if (!activeDoc) return null;

  const doc = LEGAL_DOCUMENTS[activeDoc];
  const whatsappHref = buildSimpleWhatsappUrl(
    `Hola KINETIX, tengo una consulta sobre ${doc.shortLabel}.`
  );

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="kx-legal-title"
    >
      {/* Monochrome Backdrop */}
      <button
        type="button"
        aria-label="Cerrar documento legal"
        onClick={onClose}
        className="fixed inset-0 bg-[#0E0E0E]/65 backdrop-blur-[3px] transition-opacity"
      />

      {/* Pure Monochrome Gallery Legal Dossier Sheet */}
      <div className="relative z-10 flex h-full w-full max-w-[700px] flex-col border-l border-[#E6E6E0] bg-[#FBFBF9] text-[#0E0E0E] shadow-[-24px_0_70px_rgba(14,14,14,0.28)]">
        {/* Sticky Monochrome Header + Segmented Switcher */}
        <div className="shrink-0 border-b border-[#242422] bg-[#0E0E0E] px-5 pt-5 pb-4 text-[#FBFBF9] sm:px-7">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.12em] text-[#9A9A94] uppercase">
                Documentación Legal · KINETIX RD
              </p>
              <h2
                id="kx-legal-title"
                className="font-display mt-1.5 text-lg font-bold tracking-[-0.025em] text-[#FBFBF9] sm:text-xl"
              >
                {doc.title}
              </h2>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar"
              className="kx-press inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[3px] border border-white/15 bg-white/[0.04] text-[#D8D8D2] hover:border-white/40 hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div
            role="tablist"
            aria-label="Documentos legales de KINETIX RD"
            className="mt-4 flex flex-wrap gap-1.5"
          >
            {LEGAL_DOC_ORDER.map((docId) => {
              const item = LEGAL_DOCUMENTS[docId];
              const Icon = DOC_ICONS[docId];
              const isSelected = docId === doc.id;
              return (
                <button
                  key={docId}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onSelectDoc(docId)}
                  className={`kx-press inline-flex shrink-0 items-center gap-1.5 rounded-[3px] border px-3 py-1.5 text-xs font-semibold sm:px-3.5 ${
                    isSelected
                      ? 'border-white bg-white text-[#0E0E0E]'
                      : 'border-white/15 bg-white/[0.04] text-[#C6C6C0] hover:border-white/35 hover:text-white'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="sm:hidden">{MOBILE_TAB_LABELS[docId]}</span>
                  <span className="hidden sm:inline">{item.shortLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Scrollable Editorial Body */}
        <div ref={contentRef} className="flex-1 overflow-y-auto px-5 py-6 sm:px-7 sm:py-7">
          <div className="border-b border-[#E6E6E0] pb-5">
            <p className="text-sm leading-relaxed text-[#4C4C48]">{doc.subtitle}</p>
            <div className="mt-3.5 flex flex-col gap-1 text-xs font-medium text-[#70706A] sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-3">
              <span>Vigencia: {doc.updatedAt}</span>
              <span aria-hidden="true" className="hidden sm:inline">
                ·
              </span>
              <span>{doc.jurisdiction}</span>
            </div>
          </div>

          {/* Plain-Language Summary Card */}
          <div className="mt-5 rounded-[4px] border border-[#E6E6E0] bg-white p-4 sm:p-5">
            <p className="font-display text-xs font-bold tracking-[0.08em] text-[#0E0E0E] uppercase">
              En resumen
            </p>
            <ul className="mt-3 space-y-2.5">
              {doc.summaryPoints.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-[13.5px] leading-snug text-[#262624]"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#0E0E0E]"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Numbered Legal Clauses */}
          <div className="mt-7 space-y-6">
            {doc.sections.map((section) => (
              <article
                key={section.number}
                className="border-b border-[#E6E6E0] pb-6 last:border-b-0 last:pb-2"
              >
                <div className="flex items-baseline gap-3">
                  <span className="font-display text-xs font-bold tracking-[0.04em] text-[#8B8B85] tabular-nums">
                    {section.number}
                  </span>
                  <h3 className="font-display text-[15.5px] font-bold tracking-[-0.015em] text-[#0E0E0E]">
                    {section.heading}
                  </h3>
                </div>
                <div className="mt-2.5 space-y-2.5 pl-7 text-[13.5px] leading-[1.68] text-[#4C4C48]">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Sticky Footer Action Bar */}
        <div
          style={{ paddingBottom: 'calc(0.875rem + env(safe-area-inset-bottom, 0px))' }}
          className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-[#E6E6E0] bg-white px-5 pt-3.5 sm:px-7"
        >
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0E0E0E] underline decoration-[#CECEC6] underline-offset-4 transition-colors hover:decoration-[#0E0E0E]"
          >
            <span>¿Dudas legales o de pedido? Escríbenos</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={onClose}
            className="kx-press inline-flex h-9 items-center justify-center rounded-[3px] bg-[#0E0E0E] px-5 text-xs font-semibold text-white hover:bg-[#262624]"
          >
            Entendido
          </button>
        </div>
      </div>
    </div>
  );
}
