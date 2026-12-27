'use client';

import Link from 'next/link';
import { RotateCcw } from 'lucide-react';

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="kx-wrap py-24 text-center">
      <h1 className="font-display text-3xl font-black tracking-tight text-[#121211]">
        Algo falló al cargar esta vista
      </h1>
      <p className="mx-auto mt-3 max-w-[46ch] text-sm text-[#57534E]">
        Tu bolsa y tus datos siguen guardados. Puedes reintentar sin perder tu
        selección.
      </p>
      <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
        <button
          type="button"
          onClick={() => reset()}
          className="kx-press inline-flex min-h-[46px] items-center justify-center gap-2 rounded-[3px] bg-[#A81D27] px-5 text-xs font-semibold text-white"
        >
          <RotateCcw className="h-4 w-4" />
          <span>Reintentar</span>
        </button>
        <Link
          href="/"
          className="kx-press inline-flex min-h-[46px] items-center justify-center rounded-[3px] border border-[#121211] px-5 text-xs font-semibold text-[#121211]"
        >
          Ir al inicio
        </Link>
      </div>
    </div>
  );
}
