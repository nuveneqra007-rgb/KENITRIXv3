import Link from 'next/link';
import { ProductImage } from '@/components/ui/ProductImage';
import { getProductById } from '@/data/products';

const PLASTER_GRAIN_SVG =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='p'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23p)' opacity='0.48'/%3E%3C/svg%3E\")";

export function HeroLab() {
  const leftProduct = getProductById('on-gold-standard-whey');
  const centerProduct = getProductById('on-micronized-creatine');
  const rightProduct = getProductById('dymatize-iso100');

  if (!leftProduct || !centerProduct || !rightProduct) {
    return null;
  }

  return (
    <section
      aria-label="Presentación principal KINETIX"
      className="relative overflow-hidden border-b border-[#E2DDD3] bg-[#EFEBE3]"
    >
      {/* 1. Warm Architectural Cream-Plaster Studio Wall with Directional Daylight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            'radial-gradient(68% 64% at 50% 34%, #F7F4EC 0%, #EFEBE2 50%, #E2DCD0 100%)',
        }}
      />

      {/* 2. Subtle Mineral Limestone / Plaster Micro-Grain */}
      <div
        aria-hidden="true"
        style={{ backgroundImage: PLASTER_GRAIN_SVG }}
        className="pointer-events-none absolute inset-0 z-[1] opacity-[0.038] mix-blend-multiply"
      />

      {/* 3. Sculpted Cream Studio Floor / Plinth (meets the base of the debossed KINETIX wall) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-[25%] sm:h-[24%]"
        style={{
          background:
            'linear-gradient(180deg, #E7E1D6 0%, #F1EDE5 34%, #ECE7DD 72%, #E6E0D5 100%)',
        }}
      >
        {/* Crisp Architectural Wall-to-Floor Crease + Subtle Specular Edge */}
        <div
          style={{
            background:
              'linear-gradient(90deg, rgba(28,25,21,0.03) 0%, rgba(28,25,21,0.095) 28%, rgba(28,25,21,0.095) 72%, rgba(28,25,21,0.03) 100%)',
          }}
          className="h-px w-full"
        />
        <div
          style={{
            background:
              'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.72) 25%, rgba(255,255,255,0.72) 75%, transparent 100%)',
          }}
          className="h-px w-full"
        />
      </div>

      {/* 4. Debossed (Carved-In) Cream Architectural KINETIX Relief Flush on the Wall-Floor Seam */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-[24.2%] z-[3] flex items-end justify-center overflow-hidden select-none sm:bottom-[22.8%]"
      >
        <svg
          viewBox="0 0 1440 270"
          preserveAspectRatio="xMidYMax meet"
          className="h-[118px] w-[114%] max-w-[1440px] sm:h-auto sm:w-[96%]"
          role="presentation"
        >
          <defs>
            {/* Subtle recessed warm-cream cavity tone */}
            <linearGradient id="kx-deboss-cavity" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#DDD6C8" />
              <stop offset="48%" stopColor="#E5DFD3" />
              <stop offset="100%" stopColor="#EBE6DC" />
            </linearGradient>

            {/* Real physical SVG inner shadow cast from top-left daylight into the carved letters */}
            <filter id="kx-deboss-inner" x="-6%" y="-6%" width="112%" height="116%">
              {/* Soft recessed inner shadow */}
              <feFlood floodColor="#2A241C" floodOpacity="0.22" result="shadowColor" />
              <feComposite in="shadowColor" in2="SourceAlpha" operator="out" result="invAlpha" />
              <feOffset dx="3.2" dy="4.6" in="invAlpha" result="offsetShadow" />
              <feGaussianBlur stdDeviation="3.4" in="offsetShadow" result="blurredShadow" />
              <feComposite in="blurredShadow" in2="SourceAlpha" operator="in" result="innerShadow" />

              {/* Crisp tight top-left carved edge */}
              <feFlood floodColor="#2A241C" floodOpacity="0.24" result="edgeColor" />
              <feComposite in="edgeColor" in2="SourceAlpha" operator="out" result="invEdge" />
              <feOffset dx="1.1" dy="1.5" in="invEdge" result="offsetEdge" />
              <feGaussianBlur stdDeviation="0.6" in="offsetEdge" result="softEdge" />
              <feComposite in="softEdge" in2="SourceAlpha" operator="in" result="innerEdge" />

              <feMerge>
                <feMergeNode in="SourceGraphic" />
                <feMergeNode in="innerShadow" />
                <feMergeNode in="innerEdge" />
              </feMerge>
            </filter>
          </defs>

          {/* Bottom-right catch-light bevel lip (catches studio daylight on the carved lower rim) */}
          <text
            x="50.14%"
            y="258"
            textAnchor="middle"
            fontFamily="var(--font-dm-sans), DM Sans, system-ui, sans-serif"
            fontWeight="700"
            fontSize="292"
            letterSpacing="18"
            fill="#FFFFFF"
            fillOpacity="0.82"
          >
            KINETIX
          </text>

          {/* Recessed carved cream-plaster letters with true inner shadow */}
          <text
            x="50%"
            y="255.8"
            textAnchor="middle"
            fontFamily="var(--font-dm-sans), DM Sans, system-ui, sans-serif"
            fontWeight="700"
            fontSize="292"
            letterSpacing="18"
            fill="url(#kx-deboss-cavity)"
            filter="url(#kx-deboss-inner)"
          >
            KINETIX
          </text>
        </svg>
      </div>

      {/* 5. Foreground Content: Pure Centered Headline + 2 Clean CTAs + 3 Grounded Bottles (Zero Captions) */}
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

        {/* Sculptural Centered Family Still-Life Grounded on the Cream Studio Plinth (Zero text below) */}
        <div className="relative mx-auto mt-8 flex max-w-[840px] items-end justify-center pt-5 pb-12 sm:mt-11 sm:pt-8 sm:pb-16">
          {/* Soft warm daylight pool directly behind the center jar */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[46%] left-1/2 h-[240px] w-[320px] -translate-x-1/2 -translate-y-1/2 rounded-full sm:h-[320px] sm:w-[540px]"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(255, 253, 248, 0.72) 0%, rgba(255, 253, 248, 0.28) 46%, rgba(255, 253, 248, 0) 74%)',
            }}
          />

          <div className="relative flex w-full items-end justify-center">
            {/* Left — ON Gold Standard 100% Whey (z-20, seated slightly back on the plinth) */}
            <div className="kx-family-left relative z-20 -mr-10 mb-5 sm:-mr-14 sm:mb-7">
              <Link
                href={`/producto/${leftProduct.slug}`}
                aria-label={`${leftProduct.name} — Ver detalle`}
                className="kx-hero-bottle-hover group relative block"
              >
                <div className="relative h-[168px] w-[168px] sm:h-[246px] sm:w-[246px] md:h-[278px] md:w-[278px]">
                  <ProductImage
                    src={leftProduct.cutoutImage ?? leftProduct.image}
                    alt={leftProduct.name}
                    priority
                    className="h-full w-full"
                    imgClassName="!object-bottom translate-y-[6.2%]"
                  />
                </div>
                {/* Soft studio floor shadow + tight contact occlusion flush with jar base */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-3 left-1/2 -z-10 block h-6 w-[76%] -translate-x-1/2 rounded-full"
                  style={{
                    background:
                      'radial-gradient(ellipse at center, rgba(24,20,16,0.30) 0%, rgba(24,20,16,0.12) 48%, rgba(24,20,16,0) 74%)',
                  }}
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-1 left-1/2 -z-10 block h-2.5 w-[56%] -translate-x-1/2 rounded-full bg-[#181410]/34 blur-[2.5px]"
                />
              </Link>
            </div>

            {/* Center — ON Micronized Creatine (z-30, foreground anchor) */}
            <div className="kx-family-center relative z-30">
              <Link
                href={`/producto/${centerProduct.slug}`}
                aria-label={`${centerProduct.name} — Ver detalle`}
                className="kx-hero-bottle-hover group relative block"
              >
                <div className="relative h-[186px] w-[148px] sm:h-[270px] sm:w-[215px] md:h-[304px] md:w-[242px]">
                  <ProductImage
                    src={centerProduct.cutoutImage ?? centerProduct.image}
                    alt={centerProduct.name}
                    priority
                    className="h-full w-full"
                    imgClassName="!object-bottom"
                  />
                </div>
                {/* Foreground studio cast shadow + razor-tight ambient occlusion flush with jar base */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-3.5 left-1/2 -z-10 block h-7 w-[112%] -translate-x-1/2 rounded-full"
                  style={{
                    background:
                      'radial-gradient(ellipse at center, rgba(24,20,16,0.36) 0%, rgba(24,20,16,0.15) 48%, rgba(24,20,16,0) 74%)',
                  }}
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-1 left-1/2 -z-10 block h-2.5 w-[82%] -translate-x-1/2 rounded-full bg-[#181410]/40 blur-[2.5px]"
                />
              </Link>
            </div>

            {/* Right — Dymatize ISO100 (z-20, seated slightly back on the plinth) */}
            <div className="kx-family-right relative z-20 -ml-7 mb-5 sm:-ml-10 sm:mb-7">
              <Link
                href={`/producto/${rightProduct.slug}`}
                aria-label={`${rightProduct.name} — Ver detalle`}
                className="kx-hero-bottle-hover group relative block"
              >
                <div className="relative h-[164px] w-[127px] sm:h-[244px] sm:w-[189px] md:h-[274px] md:w-[212px]">
                  <ProductImage
                    src={rightProduct.cutoutImage ?? rightProduct.image}
                    alt={rightProduct.name}
                    priority
                    className="h-full w-full"
                    imgClassName="!object-bottom"
                  />
                </div>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-3 left-1/2 -z-10 block h-6 w-[98%] -translate-x-1/2 rounded-full"
                  style={{
                    background:
                      'radial-gradient(ellipse at center, rgba(24,20,16,0.30) 0%, rgba(24,20,16,0.12) 48%, rgba(24,20,16,0) 74%)',
                  }}
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-1 left-1/2 -z-10 block h-2.5 w-[74%] -translate-x-1/2 rounded-full bg-[#181410]/34 blur-[2.5px]"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
