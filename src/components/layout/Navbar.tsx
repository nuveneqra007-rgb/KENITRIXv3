'use client';

import Link from 'next/link';
import { Menu, Search, ShoppingBag, X } from 'lucide-react';
import { useState } from 'react';
import { useStore } from '@/context/StoreContext';

const NAV_LINKS = [
  { href: '/#catalogo', label: 'Catálogo' },
  { href: '/#envios', label: 'Envíos RD' },
] as const;

export function Navbar() {
  const { totals, openCart, openSearch } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#E6E6E0] bg-[#FBFBF9]/95 backdrop-blur-sm">
        <div className="kx-wrap flex h-16 items-center justify-between gap-6">
          {/* Brand Wordmark */}
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className="font-display text-lg font-bold tracking-[-0.04em] text-[#0E0E0E] whitespace-nowrap shrink-0"
            aria-label="KINETIX Inicio"
          >
            KINETIX
          </Link>

          {/* Primary Navigation — Strictly 2 Links */}
          <nav
            aria-label="Navegación principal"
            className="hidden items-center gap-8 md:flex"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="kx-link-draw py-1 text-sm font-medium text-[#5A5A56] transition-colors duration-150 hover:text-[#0E0E0E] whitespace-nowrap shrink-0"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right Action Controls */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={openSearch}
              aria-label="Buscar suplementos (⌘K)"
              className="kx-press flex h-10 items-center gap-2 rounded-[3px] border border-[#E6E6E0] bg-white px-3 text-xs font-medium text-[#5A5A56] hover:border-[#0E0E0E] hover:text-[#0E0E0E] whitespace-nowrap shrink-0"
            >
              <Search className="h-3.5 w-3.5 shrink-0" />
              <span className="hidden sm:inline">Buscar</span>
              <kbd className="hidden rounded-[2px] border border-[#E6E6E0] bg-[#FBFBF9] px-1.5 py-0.5 text-[10px] font-medium text-[#8B8B85] lg:inline">
                ⌘K
              </kbd>
            </button>

            <button
              type="button"
              onClick={openCart}
              aria-label={`Abrir bolsa (${totals.itemCount} artículos)`}
              className="kx-press flex h-10 items-center gap-2 rounded-[3px] bg-[#0E0E0E] px-3.5 text-xs font-semibold text-white hover:bg-[#262624] whitespace-nowrap shrink-0"
            >
              <ShoppingBag className="h-3.5 w-3.5 shrink-0" />
              <span className="hidden sm:inline">Bolsa</span>
              <span className="inline-flex min-w-[20px] items-center justify-center rounded-[2px] bg-white px-1.5 py-0.5 text-[11px] font-semibold tabular-nums text-[#0E0E0E]">
                {totals.itemCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="kx-mobile-nav"
              aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
              className="kx-press flex h-10 w-10 items-center justify-center rounded-[3px] border border-[#E6E6E0] bg-white text-[#0E0E0E] md:hidden"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Width Navigation Panel */}
      {mobileOpen ? (
        <div
          id="kx-mobile-nav"
          className="fixed inset-x-0 top-16 bottom-0 z-30 flex flex-col justify-between border-t border-[#E6E6E0] bg-[#FBFBF9] p-5 md:hidden"
        >
          <nav
            aria-label="Menú móvil"
            className="flex flex-col divide-y divide-[#E6E6E0]"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[56px] items-center justify-between font-display text-2xl font-bold tracking-tight text-[#0E0E0E]"
              >
                <span>{link.label}</span>
              </Link>
            ))}
            <Link
              href="/checkout"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[56px] items-center justify-between font-display text-2xl font-bold tracking-tight text-[#0E0E0E]"
            >
              <span>Checkout RD</span>
              <span className="text-xs font-medium tabular-nums text-[#5A5A56]">
                {totals.itemCount} uds
              </span>
            </Link>
          </nav>

          <div className="border-t border-[#E6E6E0] pt-4 text-xs text-[#5A5A56]">
            <p className="font-medium text-[#0E0E0E]">
              Envío gratis en RD desde RD$3,500
            </p>
            <p className="mt-1">
              Santo Domingo 24 h · Interior 24–48 h por MetroPac y Caribe Tours
            </p>
          </div>
        </div>
      ) : null}
    </>
  );
}
