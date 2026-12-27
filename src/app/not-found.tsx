import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="kx-wrap py-24 text-center">
      <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#A81D27]">
        404
      </p>
      <h1 className="mt-2 font-display text-3xl font-black tracking-tight text-[#121211] sm:text-4xl">
        Ruta no encontrada en KINETIX Lab
      </h1>
      <p className="mx-auto mt-3 max-w-[44ch] text-sm text-[#57534E]">
        La fórmula o página que buscas ya no existe o cambió de dirección.
      </p>
      <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
        <Link
          href="/catalogo"
          className="kx-press inline-flex min-h-[46px] items-center justify-center gap-2 rounded-[3px] bg-[#111214] px-5 text-xs font-semibold text-white hover:bg-[#A81D27]"
        >
          <span>Explorar Catálogo</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          href="/protocolo"
          className="kx-press inline-flex min-h-[46px] items-center justify-center rounded-[3px] border border-[#121211] px-5 text-xs font-semibold text-[#121211]"
        >
          Diseñar mi Protocolo
        </Link>
      </div>
    </div>
  );
}
