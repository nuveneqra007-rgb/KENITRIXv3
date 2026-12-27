'use client';

import Link from 'next/link';
import {
  ArrowRight,
  Minus,
  Plus,
  RefreshCw,
  ShoppingBag,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import { useMemo } from 'react';
import { ProductImage } from '@/components/ui/ProductImage';
import { useStore } from '@/context/StoreContext';
import { PRODUCTS } from '@/data/products';
import { formatDop, getCostPerServing } from '@/lib/pricing';
import type { StackRole } from '@/types/store';

export function CartDrawer() {
  const {
    items,
    totals,
    isCartOpen,
    closeCart,
    addToCart,
    updateQuantity,
    toggleItemSubscription,
    removeItem,
  } = useStore();

  // Smart contextual upsell: prioritize a missing category first, then missing stackRole
  const suggestedProduct = useMemo(() => {
    const presentIds = new Set(items.map((i) => i.productId));
    const presentCategories = new Set(items.map((i) => i.category));
    const presentRoles = new Set<StackRole>();
    for (const item of items) {
      const prod = PRODUCTS.find((p) => p.id === item.productId);
      if (prod) presentRoles.add(prod.stackRole);
    }

    const priorityRoles: StackRole[] = ['creatine', 'recovery', 'performance'];
    for (const role of priorityRoles) {
      if (!presentRoles.has(role)) {
        const candidate = PRODUCTS.find(
          (p) =>
            p.stackRole === role &&
            !presentIds.has(p.id) &&
            !presentCategories.has(p.category)
        );
        if (candidate) return candidate;
      }
    }

    const missingCategoryCandidate = PRODUCTS.find(
      (p) => !presentIds.has(p.id) && !presentCategories.has(p.category)
    );
    if (missingCategoryCandidate) return missingCategoryCandidate;

    return (
      PRODUCTS.find(
        (p) => !presentIds.has(p.id) && p.id === 'nordic-ultimate-omega'
      ) ??
      PRODUCTS.find((p) => !presentIds.has(p.id)) ??
      null
    );
  }, [items]);

  if (!isCartOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Bolsa de compras KINETIX"
      className="fixed inset-0 z-50 flex justify-end bg-[#111214]/55"
      onClick={closeCart}
    >
      <aside
        onClick={(e) => e.stopPropagation()}
        style={{ transition: 'transform 320ms var(--ease-drawer)' }}
        className="flex h-full w-full max-w-[440px] flex-col border-l border-[#DDD8CE] bg-[#F4F2EE] shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#DDD8CE] bg-white px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-4 w-4 text-[#121211]" />
            <h2 className="font-display text-base font-bold tracking-tight text-[#121211]">
              Tu Bolsa
            </h2>
            <span className="rounded-[2px] bg-[#EAE6DF] px-2 py-0.5 font-mono text-xs font-semibold tabular-nums text-[#121211]">
              {totals.itemCount}
            </span>
          </div>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Cerrar bolsa"
            className="kx-press flex h-10 w-10 items-center justify-center rounded-[3px] text-[#57534E] hover:bg-[#EAE6DF] hover:text-[#121211]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Dual Progress Bar: Free Shipping + Stack Tier */}
        <div className="border-b border-[#DDD8CE] bg-white px-5 py-3.5">
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="flex items-center gap-1.5 font-medium text-[#121211]">
              <Truck className="h-3.5 w-3.5 shrink-0 text-[#A81D27]" />
              {totals.freeShippingUnlocked
                ? 'Envío gratis en toda RD desbloqueado'
                : `Te faltan ${formatDop(totals.remainingForFreeShippingDop)} para Envío Gratis RD`}
            </span>
            <span className="font-mono text-[11px] tabular-nums text-[#57534E]">
              {totals.shippingProgressPct}%
            </span>
          </div>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-[2px] bg-[#EAE6DF]">
            <div
              className="h-full rounded-[2px] transition-[width] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)]"
              style={{
                width: `${totals.shippingProgressPct}%`,
                backgroundColor: totals.freeShippingUnlocked
                  ? '#157347'
                  : '#A81D27',
              }}
            />
          </div>
          {totals.nextStackTierHint ? (
            <p className="mt-2 font-mono text-[11px] text-[#57534E]">
              {totals.nextStackTierHint}
            </p>
          ) : (
            <p className="mt-2 font-mono text-[11px] font-medium text-[#157347]">
              Descuento máximo de stack activo (−15 %).
            </p>
          )}
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-[4px] border border-[#DDD8CE] bg-white text-[#57534E]">
                <ShoppingBag className="h-5 w-5" />
              </div>
              <p className="mt-4 font-display text-lg font-bold text-[#121211]">
                Tu bolsa está vacía
              </p>
              <p className="mt-1.5 max-w-[30ch] text-xs leading-relaxed text-[#57534E]">
                Arma tu protocolo en 60 segundos o explora las 12 fórmulas
                originales con descuento desde 2 unidades.
              </p>
              <div className="mt-6 flex w-full flex-col gap-2.5">
                <Link
                  href="/protocolo"
                  onClick={closeCart}
                  className="kx-press flex min-h-[44px] items-center justify-center gap-2 rounded-[3px] bg-[#A81D27] px-4 text-xs font-semibold text-white hover:bg-[#87151E]"
                >
                  <span>Diseñar mi Protocolo</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/catalogo"
                  onClick={closeCart}
                  className="kx-press flex min-h-[44px] items-center justify-center rounded-[3px] border border-[#C4BDB1] bg-white px-4 text-xs font-semibold text-[#121211] hover:border-[#121211]"
                >
                  Explorar Catálogo
                </Link>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              {items.map((item) => {
                const perServing = getCostPerServing(
                  item.unitPriceDop,
                  item.servings
                );
                return (
                  <div
                    key={item.key}
                    className="rounded-[4px] border border-[#DDD8CE] bg-white p-3.5"
                  >
                    <div className="flex gap-3">
                      <Link
                        href={`/producto/${item.slug}`}
                        onClick={closeCart}
                        className="flex h-16 w-16 shrink-0 items-center justify-center rounded-[3px] bg-[#EAE6DF] p-1.5"
                      >
                        <ProductImage
                          src={item.image}
                          alt={item.name}
                          className="h-full w-full"
                        />
                      </Link>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <Link
                            href={`/producto/${item.slug}`}
                            onClick={closeCart}
                            className="truncate text-sm font-semibold text-[#121211] hover:underline"
                          >
                            {item.name}
                          </Link>
                          <button
                            type="button"
                            onClick={() => removeItem(item.key)}
                            aria-label={`Quitar ${item.name}`}
                            className="kx-press p-1 text-[#78716C] hover:text-[#A81D27]"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <p className="mt-0.5 text-xs text-[#57534E]">
                          {item.sizeLabel} · {item.flavor}
                        </p>

                        <div className="mt-2.5 flex items-center justify-between gap-2">
                          <div className="inline-flex items-center rounded-[3px] border border-[#DDD8CE] bg-[#F4F2EE]">
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.key, -1)}
                              aria-label="Restar unidad"
                              className="kx-press flex h-8 w-8 items-center justify-center text-[#121211] hover:bg-[#EAE6DF]"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="min-w-[26px] text-center font-mono text-xs font-semibold tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.key, 1)}
                              aria-label="Sumar unidad"
                              className="kx-press flex h-8 w-8 items-center justify-center text-[#121211] hover:bg-[#EAE6DF]"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>

                          <div className="text-right">
                            <p className="font-mono text-sm font-semibold tabular-nums text-[#121211]">
                              {formatDop(item.unitPriceDop * item.quantity)}
                            </p>
                            <p className="font-mono text-[10px] tabular-nums text-[#78716C]">
                              {formatDop(perServing)}/porción
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Inline Replenishment Toggle */}
                    <button
                      type="button"
                      onClick={() => toggleItemSubscription(item.key)}
                      className={`kx-press mt-3 flex w-full items-center justify-between rounded-[3px] border px-2.5 py-1.5 text-[11px] font-medium ${
                        item.isSubscription
                          ? 'border-[#157347]/40 bg-[#157347]/8 text-[#157347]'
                          : 'border-[#DDD8CE] bg-[#F4F2EE]/70 text-[#57534E] hover:border-[#C4BDB1]'
                      }`}
                    >
                      <span className="flex items-center gap-1.5">
                        <RefreshCw className="h-3 w-3" />
                        <span>
                          {item.isSubscription
                            ? 'Reposición cada 30 días activa (−12 %)'
                            : 'Cambiar a Reposición cada 30 días (−12 %)'}
                        </span>
                      </span>
                      <span className="font-mono text-[10px] uppercase">
                        {item.isSubscription ? 'Activa' : 'Activar'}
                      </span>
                    </button>
                  </div>
                );
              })}

              {/* Smart Contextual Upsell */}
              {suggestedProduct ? (
                <div className="mt-4 rounded-[4px] border border-[#DDD8CE] bg-[#EAE6DF]/70 p-3.5">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.06em] text-[#57534E]">
                    Complemento recomendado para tu stack
                  </p>
                  <div className="mt-2.5 flex items-center justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[3px] bg-white p-1">
                        <ProductImage
                          src={
                            suggestedProduct.cutoutImage ??
                            suggestedProduct.image
                          }
                          alt={suggestedProduct.shortName}
                          className="h-full w-full"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-xs font-semibold text-[#121211]">
                          {suggestedProduct.shortName}
                        </p>
                        <p className="font-mono text-[11px] tabular-nums text-[#57534E]">
                          {suggestedProduct.variants[0]!.sizeLabel} ·{' '}
                          {formatDop(suggestedProduct.variants[0]!.priceDop)}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        addToCart({
                          product: suggestedProduct,
                          variant: suggestedProduct.variants[0]!,
                          flavor: suggestedProduct.flavors[0] ?? 'Estándar',
                        })
                      }
                      className="kx-press flex h-9 shrink-0 items-center gap-1 rounded-[3px] bg-[#111214] px-3 text-xs font-semibold text-white hover:bg-[#A81D27]"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      <span>Sumar</span>
                    </button>
                  </div>
                </div>
              ) : null}
            </div>
          )}
        </div>

        {/* Footer Totals & Checkout CTA */}
        {items.length > 0 ? (
          <div className="border-t border-[#DDD8CE] bg-white px-5 py-4">
            <dl className="space-y-1.5 text-xs">
              <div className="flex items-center justify-between text-[#57534E]">
                <dt>Subtotal</dt>
                <dd className="font-mono tabular-nums">
                  {formatDop(totals.subtotalDop)}
                </dd>
              </div>
              {totals.discountDop > 0 ? (
                <div className="flex items-center justify-between font-medium text-[#157347]">
                  <dt>{totals.appliedDiscountLabel}</dt>
                  <dd className="font-mono tabular-nums">
                    −{formatDop(totals.discountDop)}
                  </dd>
                </div>
              ) : null}
              <div className="flex items-center justify-between border-t border-[#DDD8CE] pt-2 text-sm font-bold text-[#121211]">
                <dt>Total estimado</dt>
                <dd className="font-mono tabular-nums">
                  {formatDop(totals.discountedSubtotalDop)}
                </dd>
              </div>
            </dl>

            <Link
              href="/checkout"
              onClick={closeCart}
              className="kx-press mt-4 flex min-h-[46px] w-full items-center justify-center gap-2 rounded-[3px] bg-[#A81D27] px-5 text-sm font-semibold text-white hover:bg-[#87151E]"
            >
              <span>Continuar al Checkout RD</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : null}
      </aside>
    </div>
  );
}
