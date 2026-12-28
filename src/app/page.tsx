import { CatalogClient } from '@/components/catalog/CatalogClient';
import { HeroLab } from '@/components/home/HeroLab';

const SHIPPING_PILLARS = [
  {
    title: 'Originales sellados de fábrica',
    description:
      'Importación directa con banda termoencogible intacta, sello interno de inducción y fecha vigente en cada envase.',
  },
  {
    title: 'Santo Domingo 24 h · Interior 24–48 h',
    description:
      'Mensajería directa en el Gran Santo Domingo y envíos asegurados a Santiago e interior por MetroPac y Caribe Tours. Envío gratis desde RD$3,500.',
  },
  {
    title: 'Pago contra entrega o transferencia por WhatsApp',
    description:
      'Efectivo contra entrega en Gran Santo Domingo o transferencia vía Popular, BHD y Banreservas coordinada directo por WhatsApp.',
  },
] as const;

export default function HomePage() {
  return (
    <>
      <HeroLab />

      <section id="catalogo" className="bg-[#FBFBF9] py-12 sm:py-16">
        <div className="kx-wrap">
          <CatalogClient />
        </div>
      </section>

      <section
        id="envios"
        className="border-t border-[#E6E6E0] bg-[#FBFBF9] py-14 sm:py-16"
      >
        <div className="kx-wrap">
          <div className="grid gap-8 md:grid-cols-3 md:gap-10">
            {SHIPPING_PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="border-t border-[#E6E6E0] pt-5 md:border-t-0 md:pt-0"
              >
                <h2 className="font-display text-base font-semibold tracking-[-0.02em] text-[#0E0E0E]">
                  {pillar.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#5A5A56]">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
