'use client';

import Link from 'next/link';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  MessageCircle,
  ShieldCheck,
  ShoppingBag,
  Truck,
} from 'lucide-react';
import { useState } from 'react';
import { ProductImage } from '@/components/ui/ProductImage';
import { useStore } from '@/context/StoreContext';
import { SHIPPING_ZONES } from '@/data/products';
import { formatDop, getShippingCostDop } from '@/lib/pricing';
import { buildWhatsappOrderUrl, createOrderCode } from '@/lib/whatsapp';
import type { PaymentMethodId, ShippingZoneId } from '@/types/store';

interface ConfirmedOrder {
  orderCode: string;
  whatsappUrl: string;
  plainSummary: string;
  totalDop: number;
  zoneName: string;
  eta: string;
}

export function CheckoutClient() {
  const { items, totals, clearCart } = useStore();

  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('Santo Domingo');
  const [address, setAddress] = useState('');
  const [zoneId, setZoneId] = useState<ShippingZoneId>('gsd');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodId>('cod');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmed, setConfirmed] = useState<ConfirmedOrder | null>(null);
  const [copied, setCopied] = useState(false);

  const activeZone =
    SHIPPING_ZONES.find((z) => z.id === zoneId) ?? SHIPPING_ZONES[0]!;
  const shippingDop = getShippingCostDop(zoneId, totals.discountedSubtotalDop);
  const finalTotalDop = totals.discountedSubtotalDop + shippingDop;

  const handleSelectZone = (nextId: ShippingZoneId) => {
    setZoneId(nextId);
    const nextZone = SHIPPING_ZONES.find((z) => z.id === nextId);
    if (nextZone && !nextZone.supportsCod && paymentMethod === 'cod') {
      setPaymentMethod('transfer');
    }
    if (nextId === 'gsd') setCity('Santo Domingo');
    if (nextId === 'santiago') setCity('Santiago');
  };

  const handleConfirm = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (customerName.trim().length < 3) {
      nextErrors.customerName = 'Escribe tu nombre completo para la entrega.';
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) {
      nextErrors.phone = 'Ingresa un teléfono o WhatsApp válido (10 dígitos).';
    }
    if (city.trim().length < 2) {
      nextErrors.city = 'Indica tu ciudad o sector.';
    }
    if (address.trim().length < 8) {
      nextErrors.address =
        'Agrega calle, edificio o punto de referencia para el mensajero.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    const orderCode = createOrderCode();

    const whatsappUrl = buildWhatsappOrderUrl({
      orderCode,
      customerName: customerName.trim(),
      phone: phone.trim(),
      city: city.trim(),
      address: address.trim(),
      zone: activeZone,
      paymentMethod,
      items,
      subtotalDop: totals.subtotalDop,
      discountDop: totals.discountDop,
      discountLabel: totals.appliedDiscountLabel,
      shippingDop,
      totalDop: finalTotalDop,
    });

    const plainSummary = [
      `Orden ${orderCode} · KINETIX Lab RD`,
      ...items.map(
        (i) =>
          `- ${i.quantity}x ${i.name} (${i.sizeLabel} / ${i.flavor}) — ${formatDop(i.unitPriceDop * i.quantity)}`
      ),
      `Envío (${activeZone.name}): ${shippingDop === 0 ? 'GRATIS' : formatDop(shippingDop)}`,
      `Total: ${formatDop(finalTotalDop)}`,
      `Entrega: ${customerName.trim()} · ${city.trim()}, ${address.trim()}`,
    ].join('\n');

    setConfirmed({
      orderCode,
      whatsappUrl,
      plainSummary,
      totalDop: finalTotalDop,
      zoneName: activeZone.name,
      eta: activeZone.eta,
    });
    clearCart();
  };

  const handleCopySummary = async () => {
    if (!confirmed) return;
    try {
      await navigator.clipboard.writeText(confirmed.plainSummary);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API unavailable
    }
  };

  // Confirmation View
  if (confirmed) {
    return (
      <div className="kx-wrap py-12 lg:py-16">
        <div className="mx-auto max-w-[680px] rounded-[4px] border border-[#DDD8CE] bg-white p-6 sm:p-10">
          <div className="flex items-center gap-2.5 text-[#157347]">
            <CheckCircle2 className="h-6 w-6" />
            <span className="font-mono text-xs font-semibold uppercase tracking-wider">
              Orden generada correctamente
            </span>
          </div>

          <h1 className="mt-3 font-display text-3xl font-black tracking-tight text-[#121211]">
            Pedido {confirmed.orderCode}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
            Tu resumen está listo. Envía esta orden por WhatsApp en 1 clic para
            confirmar ubicación exacta y despachar hacia{' '}
            <strong className="text-[#121211]">{confirmed.zoneName}</strong> (
            {confirmed.eta}).
          </p>

          <pre className="mt-6 overflow-x-auto rounded-[3px] border border-[#DDD8CE] bg-[#F4F2EE] p-4 font-mono text-xs leading-relaxed text-[#121211]">
            {confirmed.plainSummary}
          </pre>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a
              href={confirmed.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="kx-press flex min-h-[50px] flex-1 items-center justify-center gap-2 rounded-[3px] bg-[#157347] px-5 text-sm font-semibold text-white hover:bg-[#125E3A]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Enviar orden confirmada a WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={handleCopySummary}
              className="kx-press flex min-h-[50px] items-center justify-center gap-2 rounded-[3px] border border-[#C4BDB1] bg-white px-5 text-xs font-semibold text-[#121211] hover:border-[#121211]"
            >
              {copied ? (
                <Check className="h-4 w-4 text-[#157347]" />
              ) : (
                <Copy className="h-4 w-4" />
              )}
              <span>{copied ? 'Copiado' : 'Copiar resumen'}</span>
            </button>
          </div>

          <div className="mt-6 border-t border-[#EAE6DF] pt-5">
            <Link
              href="/catalogo"
              className="kx-link-draw inline-flex items-center gap-1.5 text-xs font-semibold text-[#121211]"
            >
              <span>Volver al catálogo</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Empty Bag State
  if (items.length === 0) {
    return (
      <div className="kx-wrap py-16">
        <div className="mx-auto max-w-[520px] rounded-[4px] border border-[#DDD8CE] bg-white p-8 text-center sm:p-10">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-[4px] border border-[#DDD8CE] bg-[#F4F2EE] text-[#57534E]">
            <ShoppingBag className="h-5 w-5" />
          </div>
          <h1 className="mt-4 font-display text-2xl font-bold text-[#121211]">
            No tienes productos en tu bolsa
          </h1>
          <p className="mt-2 text-sm text-[#57534E]">
            Agrega fórmulas desde el catálogo o genera tu protocolo de 3
            productos con 15 % de descuento.
          </p>
          <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
            <Link
              href="/protocolo"
              className="kx-press inline-flex min-h-[46px] items-center justify-center gap-2 rounded-[3px] bg-[#A81D27] px-5 text-xs font-semibold text-white hover:bg-[#87151E]"
            >
              <span>Diseñar Protocolo</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/catalogo"
              className="kx-press inline-flex min-h-[46px] items-center justify-center rounded-[3px] border border-[#121211] px-5 text-xs font-semibold text-[#121211]"
            >
              Ver Catálogo
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="kx-wrap py-10 lg:py-14">
      <div className="border-b border-[#DDD8CE] pb-6">
        <h1 className="font-display text-[clamp(2rem,4vw,3.1rem)] leading-[1] font-black tracking-[-0.03em] text-[#121211]">
          Checkout República Dominicana
        </h1>
        <p className="mt-2 text-sm text-[#57534E]">
          Selecciona tu zona de entrega y método de pago. Verificas el sello
          térmico intacto al recibir.
        </p>
      </div>

      <form
        onSubmit={handleConfirm}
        noValidate
        className="mt-8 grid items-start gap-8 lg:grid-cols-12"
      >
        {/* Left: Delivery Details + RD Zone + Payment */}
        <div className="space-y-6 lg:col-span-7">
          {/* 1. Customer & Address */}
          <section className="rounded-[4px] border border-[#DDD8CE] bg-white p-6">
            <h2 className="font-display text-lg font-bold text-[#121211]">
              Datos de entrega
            </h2>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label
                  htmlFor="kx-name"
                  className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#57534E]"
                >
                  Nombre completo
                </label>
                <input
                  id="kx-name"
                  type="text"
                  autoComplete="name"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Ej. Carlos Ramírez"
                  className="mt-1.5 h-12 w-full rounded-[3px] border border-[#DDD8CE] bg-[#F4F2EE] px-3.5 text-base text-[#121211] focus:border-[#121211] focus:outline-none"
                />
                {errors.customerName ? (
                  <p className="mt-1 text-xs text-[#A81D27]">
                    {errors.customerName}
                  </p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor="kx-phone"
                  className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#57534E]"
                >
                  WhatsApp / Teléfono RD
                </label>
                <input
                  id="kx-phone"
                  type="tel"
                  autoComplete="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="809-000-0000"
                  className="mt-1.5 h-12 w-full rounded-[3px] border border-[#DDD8CE] bg-[#F4F2EE] px-3.5 font-mono text-base tabular-nums text-[#121211] focus:border-[#121211] focus:outline-none"
                />
                {errors.phone ? (
                  <p className="mt-1 text-xs text-[#A81D27]">{errors.phone}</p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor="kx-city"
                  className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#57534E]"
                >
                  Ciudad / Sector
                </label>
                <input
                  id="kx-city"
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Ej. Naco, Santo Domingo"
                  className="mt-1.5 h-12 w-full rounded-[3px] border border-[#DDD8CE] bg-[#F4F2EE] px-3.5 text-base text-[#121211] focus:border-[#121211] focus:outline-none"
                />
                {errors.city ? (
                  <p className="mt-1 text-xs text-[#A81D27]">{errors.city}</p>
                ) : null}
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="kx-address"
                  className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#57534E]"
                >
                  Dirección o terminal MetroPac / Caribe Tours
                </label>
                <input
                  id="kx-address"
                  type="text"
                  autoComplete="street-address"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Calle, torre/casa o parada preferida"
                  className="mt-1.5 h-12 w-full rounded-[3px] border border-[#DDD8CE] bg-[#F4F2EE] px-3.5 text-base text-[#121211] focus:border-[#121211] focus:outline-none"
                />
                {errors.address ? (
                  <p className="mt-1 text-xs text-[#A81D27]">
                    {errors.address}
                  </p>
                ) : null}
              </div>
            </div>
          </section>

          {/* 2. RD Shipping Zone */}
          <section className="rounded-[4px] border border-[#DDD8CE] bg-white p-6">
            <h2 className="font-display text-lg font-bold text-[#121211]">
              Zona de envío
            </h2>
            <div className="mt-4 space-y-2.5">
              {SHIPPING_ZONES.map((zone) => {
                const selected = zone.id === zoneId;
                const fee = totals.freeShippingUnlocked ? 0 : zone.feeDop;
                return (
                  <button
                    key={zone.id}
                    type="button"
                    onClick={() => handleSelectZone(zone.id)}
                    className={`kx-press flex w-full items-center justify-between gap-4 rounded-[3px] border p-4 text-left ${
                      selected
                        ? 'border-[#111214] bg-[#F4F2EE]'
                        : 'border-[#DDD8CE] bg-white hover:border-[#C4BDB1]'
                    }`}
                  >
                    <div>
                      <p className="text-sm font-semibold text-[#121211]">
                        {zone.name}
                      </p>
                      <p className="mt-0.5 text-xs text-[#57534E]">
                        {zone.eta} · {zone.carrier}
                      </p>
                    </div>
                    <span
                      className={`shrink-0 font-mono text-xs font-bold tabular-nums ${
                        fee === 0 ? 'text-[#157347]' : 'text-[#121211]'
                      }`}
                    >
                      {fee === 0 ? 'GRATIS' : formatDop(fee)}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* 3. Payment Method */}
          <section className="rounded-[4px] border border-[#DDD8CE] bg-white p-6">
            <h2 className="font-display text-lg font-bold text-[#121211]">
              Método de pago
            </h2>
            <div className="mt-4 space-y-2.5">
              {(
                [
                  {
                    id: 'cod',
                    title: 'Pago contra entrega (Efectivo)',
                    note: activeZone.supportsCod
                      ? 'Disponible en Gran Santo Domingo. Revisas el sello antes de pagar.'
                      : 'Disponible solo en Gran Santo Domingo.',
                    disabled: !activeZone.supportsCod,
                  },
                  {
                    id: 'transfer',
                    title: 'Transferencia bancaria RD',
                    note: 'Banco Popular · BHD · Banreservas (te enviamos la cuenta al confirmar).',
                    disabled: false,
                  },
                  {
                    id: 'whatsapp',
                    title: 'Coordinar pago directo por WhatsApp',
                    note: 'Ideal si necesitas combinar transferencia + ubicación exacta.',
                    disabled: false,
                  },
                ] as const
              ).map((method) => {
                const selected = paymentMethod === method.id;
                return (
                  <button
                    key={method.id}
                    type="button"
                    disabled={method.disabled}
                    onClick={() => setPaymentMethod(method.id)}
                    className={`kx-press flex w-full items-start justify-between gap-4 rounded-[3px] border p-4 text-left disabled:cursor-not-allowed disabled:opacity-45 ${
                      selected
                        ? 'border-[#111214] bg-[#F4F2EE]'
                        : 'border-[#DDD8CE] bg-white hover:border-[#C4BDB1]'
                    }`}
                  >
                    <div>
                      <p className="text-sm font-semibold text-[#121211]">
                        {method.title}
                      </p>
                      <p className="mt-0.5 text-xs text-[#57534E]">
                        {method.note}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        </div>

        {/* Right: Sticky Order Summary */}
        <aside className="rounded-[4px] border border-[#272A30] bg-[#111214] p-6 text-[#F4F2EE] lg:sticky lg:top-[88px] lg:col-span-5">
          <h2 className="font-display text-lg font-bold text-white">
            Resumen del pedido ({totals.itemCount})
          </h2>

          <ul className="mt-4 divide-y divide-[#272A30] border-y border-[#272A30]">
            {items.map((item) => (
              <li
                key={item.key}
                className="flex items-center justify-between gap-3 py-3 text-xs"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[2px] bg-[#191B1F] p-1">
                    <ProductImage
                      src={item.image}
                      alt={item.name}
                      onDarkSurface
                      className="h-full w-full"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-white">
                      {item.quantity}x {item.name}
                    </p>
                    <p className="text-[11px] text-[#A6A29B]">
                      {item.sizeLabel} · {item.flavor}
                      {item.isSubscription ? ' · Reposición 30d' : ''}
                    </p>
                  </div>
                </div>
                <span className="shrink-0 font-mono tabular-nums text-[#D6D3CE]">
                  {formatDop(item.unitPriceDop * item.quantity)}
                </span>
              </li>
            ))}
          </ul>

          <dl className="mt-4 space-y-2 text-xs">
            <div className="flex justify-between text-[#A6A29B]">
              <dt>Subtotal</dt>
              <dd className="font-mono tabular-nums">
                {formatDop(totals.subtotalDop)}
              </dd>
            </div>
            {totals.discountDop > 0 ? (
              <div className="flex justify-between font-medium text-[#22C55E]">
                <dt>{totals.appliedDiscountLabel}</dt>
                <dd className="font-mono tabular-nums">
                  −{formatDop(totals.discountDop)}
                </dd>
              </div>
            ) : null}
            <div className="flex justify-between text-[#A6A29B]">
              <dt>Envío ({activeZone.name})</dt>
              <dd
                className={`font-mono tabular-nums ${
                  shippingDop === 0 ? 'font-semibold text-[#22C55E]' : ''
                }`}
              >
                {shippingDop === 0 ? 'GRATIS' : formatDop(shippingDop)}
              </dd>
            </div>
            <div className="flex justify-between border-t border-[#272A30] pt-3 text-lg font-bold text-white">
              <dt>Total a pagar</dt>
              <dd className="font-mono tabular-nums">
                {formatDop(finalTotalDop)}
              </dd>
            </div>
          </dl>

          <button
            type="submit"
            className="kx-press mt-6 flex min-h-[52px] w-full items-center justify-center gap-2 rounded-[3px] bg-[#A81D27] px-5 text-sm font-semibold text-white hover:bg-[#87151E]"
          >
            <span>Generar orden y confirmar</span>
            <ArrowRight className="h-4 w-4" />
          </button>

          <div className="mt-4 space-y-1.5 text-[11px] text-[#A6A29B]">
            <p className="flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-[#22C55E]" />
              <span>100 % sellado de fábrica con lote verificable.</span>
            </p>
            <p className="flex items-center gap-1.5">
              <Truck className="h-3.5 w-3.5 text-[#A6A29B]" />
              <span>{activeZone.eta}</span>
            </p>
          </div>
        </aside>
      </form>
    </div>
  );
}
