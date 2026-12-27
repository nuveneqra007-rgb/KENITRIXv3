'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, Search, ShoppingBag, X } from 'lucide-react';
import { useState } from 'react';
import { useStore } from '@/context/StoreContext';

const NAV_LINKS = [
  { href: '/catalogo', label: 'Catálogo' },
  { href: '/protocolo', label: 'Protocolo' },
  { href: '/autenticidad', label: 'Autenticidad' },
] as const;

export function Navbar() {
  const pathname = usePathname();
  const { totals, openCart, openSearch } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#DDD8CE] bg-[#F4F2EE]/95 backdrop-blur-sm">
        <div className="kx-wrap flex h-[68px] items-center justify-between gap-4">
          {/* Brand Wordmark */}
          <div className="flex items-center gap-8">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-2.5 text-[#121211]"
              aria-label="KINETIX Inicio"
            >
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-[2px] bg-[#111214] font-display text-sm font-black tracking-tighter text-[#F4F2EE]">
                K
              </span>
              <span className="font-display text-lg font-black tracking-[-0.04em] text-[#121211]">
                KINETIX
              </span>
              <span className="hidden border-l border-[#C4BDB1] pl-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-[#57534E] sm:inline">
                LAB · RD
              </span>
            </Link>

            {/* Primary Navigation */}
            <nav
              aria-label="Navegación principal"
              className="hidden items-center gap-6 md:flex"
            >
              {NAV_LINKS.map((link) => {
                const active =
                  pathname === link.href ||
                  (link.href === '/catalogo' &&
                    pathname.startsWith('/producto/'));
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`kx-link-draw py-1 text-sm font-medium transition-colors duration-150 ${
                      active
                        ? 'text-[#121211] font-semibold'
                        : 'text-[#57534E] hover:text-[#121211]'
                    }`}
                  >
                    {link.label}
                    {active ? (
                      <span
                        aria-hidden="true"
                        className="ml-1.5 inline-block h-1.5 w-1.5 rounded-full bg-[#A81D27] align-middle"
                      />
                    ) : null}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Right Action Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={openSearch}
              aria-label="Buscar suplementos (Ctrl+K)"
              className="kx-press flex h-11 items-center gap-2.5 rounded-[3px] border border-[#DDD8CE] bg-white px-3 text-xs text-[#57534E] hover:border-[#C4BDB1] hover:text-[#121211] sm:h-10 sm:px-3.5"
            >
              <Search className="h-4 w-4 shrink-0" />
              <span className="hidden sm:inline">Buscar fórmulas</span>
              <kbd className="hidden rounded-[2px] border border-[#DDD8CE] bg-[#F4F2EE] px-1.5 py-0.5 font-mono text-[10px] text-[#57534E] lg:inline">
                ⌘K
              </kbd>
            </button>

            <button
              type="button"
              onClick={openCart}
              aria-label={`Abrir bolsa (${totals.itemCount} artículos)`}
              className="kx-press flex h-11 items-center gap-2 rounded-[3px] bg-[#111214] px-3.5 text-xs font-semibold text-[#F4F2EE] hover:bg-[#1F2126] sm:h-10 sm:px-4"
            >
              <ShoppingBag className="h-4 w-4 shrink-0" />
              <span className="hidden sm:inline">Bolsa</span>
              <span className="inline-flex min-w-[20px] items-center justify-center rounded-[2px] bg-[#A81D27] px-1.5 py-0.5 font-mono text-[11px] font-semibold tabular-nums text-white">
                {totals.itemCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="kx-mobile-nav"
              aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
              className="kx-press flex h-11 w-11 items-center justify-center rounded-[3px] border border-[#DDD8CE] bg-white text-[#121211] md:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Width Navigation Panel */}
      {mobileOpen ? (
        <div
          id="kx-mobile-nav"
          className="fixed inset-x-0 top-[68px] bottom-0 z-30 flex flex-col justify-between border-t border-[#DDD8CE] bg-[#F4F2EE] p-5 md:hidden"
        >
          <nav aria-label="Menú móvil" className="flex flex-col divide-y divide-[#DDD8CE]">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[56px] items-center justify-between font-display text-2xl font-bold tracking-tight text-[#121211]"
            >
              <span>Inicio</span>
              <span className="font-mono text-xs text-[#78716C]">/</span>
            </Link>
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[56px] items-center justify-between font-display text-2xl font-bold tracking-tight text-[#121211]"
              >
                <span>{link.label}</span>
                <span className="font-mono text-xs text-[#78716C]">
                  {link.href}
                </span>
              </Link>
            ))}
            <Link
              href="/checkout"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[56px] items-center justify-between font-display text-2xl font-bold tracking-tight text-[#A81D27]"
            >
              <span>Checkout RD</span>
              <span className="font-mono text-xs tabular-nums">
                {totals.itemCount} uds
              </span>
            </Link>
          </nav>

          <div className="border-t border-[#DDD8CE] pt-4 text-xs text-[#57534E]">
            <p className="font-medium text-[#121211]">
              Envío gratis en RD desde RD$3,500
            </p>
            <p className="mt-1">
              Gran Santo Domingo 24 h · Interior por MetroPac y Caribe Tours
            </p>
          </div>
        </div>
      ) : null}
    </>
  );
}
