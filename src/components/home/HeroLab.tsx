import Link from 'next/link';
import { ProductImage } from '@/components/ui/ProductImage';
import { getProductById } from '@/data/products';
import { formatDop } from '@/lib/pricing';
import type { Product } from '@/types/store';

interface HeroSpecimen {
  product: Product;
  position: 'left' | 'center' | 'right';
}

export function HeroLab() {
  const leftProduct = getProductById('on-gold-standard-whey');
  const centerProduct = getProductById('on-micronized-creatine');
  const rightProduct = getProductById('dymatize-iso100');

  if (!leftProduct || !centerProduct || !rightProduct) {
    return null;
  }

  const specimens: HeroSpecimen[] = [
    { product: leftProduct, position: 'left' },
    { product: centerProduct, position: 'center' },
    { product: rightProduct, position: 'right' },
  ];

  return (
    <section
      aria-label="Presentación principal KINETIX"
      className="relative overflow-hidden border-b border-[#E6E6E0]"
      style={{
        backgroundImage:
          'linear-gradient(180deg, #FBFBF9 0%, #FBFBF9 54%, #EFEEE9 54%, #EAE9E3 100%)',
      }}
    >
      {/* Single subtle 1px studio horizon line at 54% */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[54%] h-px"
        style={{ backgroundColor: 'rgba(14, 14, 14, 0.065)' }}
      />

      <div className="kx-wrap relative z-10">
        {/* Centered Header */}
        <div className="mx-auto max-w-[720px] pt-12 text-center sm:pt-16">
          <h1 className="kx-headline-reveal font-display text-[clamp(2.45rem,5vw,4rem)] leading-[0.98] font-bold tracking-[-0.045em] text-[#0E0E0E] [text-wrap:balance]">
            Nutrición deportiva real.
          </h1>

          <p className="mx-auto mt-4 max-w-[54ch] text-[15.5px] leading-relaxed text-[#5A5A56]">
            Suplementos originales de marcas líderes en República Dominicana.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
            <a
              href="#catalogo"
              className="kx-press inline-flex h-11 items-center justify-center rounded-[3px] bg-[#0E0E0E] px-6 text-sm font-medium text-white hover:bg-[#262624] whitespace-nowrap"
            >
              Ver catálogo ↓
            </a>
            <a
              href="#catalogo"
              className="border-b-[1.5px] border-[#0E0E0E] pb-0.5 text-sm font-medium text-[#0E0E0E] transition-opacity duration-150 hover:opacity-70 whitespace-nowrap"
            >
              Comparar por porción
            </a>
          </div>
        </div>

        {/* Sculptural Centered Family Still-Life (0 boxes, 0 cards, 3 bottles in depth) */}
        <div className="relative mx-auto mt-8 flex max-w-[820px] items-end justify-center pt-4 sm:mt-10 sm:pt-6">
          {/* Soft radial white studio halo behind the trio */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 h-[260px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full sm:h-[340px] sm:w-[580px]"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(255, 255, 255, 0.92) 0%, rgba(255, 255, 255, 0.45) 45%, rgba(255, 255, 255, 0) 74%)',
            }}
          />

          <div className="relative flex w-full items-end justify-center">
            {/* Left — ON Gold Standard 100% Whey (z-20, behind left shoulder) */}
            <div className="kx-family-left relative z-20 -mr-8 mb-10 sm:-mr-12">
              <Link
                href={`/producto/${leftProduct.slug}`}
                aria-label={`${leftProduct.name} — Ver detalle`}
                className="kx-hero-bottle-hover group relative block"
              >
                <div className="relative h-[165px] w-[124px] sm:h-[245px] sm:w-[192px] md:h-[275px] md:w-[216px]">
                  <ProductImage
                    src={leftProduct.cutoutImage ?? leftProduct.image}
                    alt={leftProduct.name}
                    priority
                    className="h-full w-full"
                    imgClassName="object-bottom scale-[1.26] origin-bottom"
                  />
                </div>
                <span
                  aria-hidden="true"
                  className="pointer-events-none mx-auto -mt-1.5 block h-3 w-[72%] rounded-full"
                  style={{
                    background:
                      'radial-gradient(ellipse at center, rgba(14,14,14,0.22) 0%, rgba(14,14,14,0.08) 48%, rgba(14,14,14,0) 75%)',
                  }}
                />
              </Link>
            </div>

            {/* Center — ON Micronized Creatine (z-30, foreground anchor) */}
            <div className="kx-family-center relative z-30 mb-7">
              <Link
                href={`/producto/${centerProduct.slug}`}
                aria-label={`${centerProduct.name} — Ver detalle`}
                className="kx-hero-bottle-hover group relative block"
              >
                <div className="relative h-[185px] w-[138px] sm:h-[270px] sm:w-[214px] md:h-[305px] md:w-[240px]">
                  <ProductImage
                    src={centerProduct.cutoutImage ?? centerProduct.image}
                    alt={centerProduct.name}
                    priority
                    className="h-full w-full"
                    imgClassName="object-bottom"
                  />
                </div>
                <span
                  aria-hidden="true"
                  className="pointer-events-none mx-auto -mt-1.5 block h-3.5 w-[76%] rounded-full"
                  style={{
                    background:
                      'radial-gradient(ellipse at center, rgba(14,14,14,0.28) 0%, rgba(14,14,14,0.10) 50%, rgba(14,14,14,0) 76%)',
                  }}
                />
              </Link>
            </div>

            {/* Right — Dymatize ISO100 (z-20, behind right shoulder) */}
            <div className="kx-family-right relative z-20 -ml-8 mb-10 sm:-ml-12">
              <Link
                href={`/producto/${rightProduct.slug}`}
                aria-label={`${rightProduct.name} — Ver detalle`}
                className="kx-hero-bottle-hover group relative block"
              >
                <div className="relative h-[165px] w-[124px] sm:h-[245px] sm:w-[192px] md:h-[275px] md:w-[216px]">
                  <ProductImage
                    src={rightProduct.cutoutImage ?? rightProduct.image}
                    alt={rightProduct.name}
                    priority
                    className="h-full w-full"
                    imgClassName="object-bottom"
                  />
                </div>
                <span
                  aria-hidden="true"
                  className="pointer-events-none mx-auto -mt-1.5 block h-3 w-[72%] rounded-full"
                  style={{
                    background:
                      'radial-gradient(ellipse at center, rgba(14,14,14,0.22) 0%, rgba(14,14,14,0.08) 48%, rgba(14,14,14,0) 75%)',
                  }}
                />
              </Link>
            </div>
          </div>
        </div>

        {/* Minimalist Gallery Footnotes at the Horizon */}
        <div className="mx-auto grid max-w-[800px] grid-cols-3 gap-2 pb-6 text-center sm:gap-6">
          {specimens.map(({ product }) => {
            const baseVariant = product.variants[0]!;
            return (
              <Link
                key={product.id}
                href={`/producto/${product.slug}`}
                className="group block py-1"
              >
                <p className="font-display text-[12.5px] font-bold tracking-[-0.015em] text-[#0E0E0E] transition-opacity duration-150 group-hover:opacity-70">
                  {product.shortName}
                </p>
                <p className="mt-0.5 text-[11.5px] tabular-nums text-[#5A5A56]">
                  {product.category} · Desde {formatDop(baseVariant.priceDop)}
                </p>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
