import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="kx-wrap py-24 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.08em] tabular-nums text-[#8B8B85]">
        404
      </p>
      <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0E0E0E] sm:text-4xl">
        Página no encontrada
      </h1>
      <p className="mx-auto mt-3 max-w-[44ch] text-sm text-[#5A5A56]">
        La fórmula o página que buscas ya no existe o cambió de dirección.
      </p>
      <div className="mt-7 flex justify-center">
        <Link
          href="/#catalogo"
          className="kx-press inline-flex min-h-[46px] items-center justify-center gap-2 rounded-[3px] bg-[#0E0E0E] px-6 text-xs font-semibold text-white hover:bg-[#262624]"
        >
          <span>Explorar catálogo</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
