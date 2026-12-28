'use client';

import Link from 'next/link';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  MessageCircle,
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
      `Orden ${orderCode} · KINETIX RD`,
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
      <div className="bg-[#FBFBF9] py-12 lg:py-16">
        <div className="kx-wrap">
          <div className="mx-auto max-w-[680px] rounded-[4px] border border-[#E6E6E0] bg-white p-6 sm:p-10">
            <div className="flex items-center gap-2 text-[#0E0E0E]">
              <CheckCircle2 className="h-5 w-5" />
              <span className="text-xs font-semibold uppercase tracking-[0.06em]">
                Orden generada
              </span>
            </div>

            <h1 className="mt-3 font-display text-3xl font-bold tracking-tight tabular-nums text-[#0E0E0E]">
              Pedido {confirmed.orderCode}
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-[#5A5A56]">
              Tu resumen está listo. Envía esta orden por WhatsApp en 1 clic
              para confirmar ubicación exacta y despachar hacia{' '}
              <strong className="font-semibold text-[#0E0E0E]">
                {confirmed.zoneName}
              </strong>{' '}
              ({confirmed.eta}).
            </p>

            <pre className="mt-6 overflow-x-auto whitespace-pre-wrap rounded-[3px] border border-[#E6E6E0] bg-[#F1F1EC] p-4 font-sans text-xs leading-relaxed tabular-nums text-[#0E0E0E]">
              {confirmed.plainSummary}
            </pre>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href={confirmed.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="kx-press flex min-h-[50px] flex-1 items-center justify-center gap-2 rounded-[3px] bg-[#0E0E0E] px-5 text-sm font-semibold text-white hover:bg-[#262624]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Enviar orden por WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={handleCopySummary}
                className="kx-press flex min-h-[50px] items-center justify-center gap-2 rounded-[3px] border border-[#CECEC6] bg-white px-5 text-xs font-semibold text-[#0E0E0E] hover:border-[#0E0E0E]"
              >
                {copied ? (
                  <Check className="h-4 w-4 text-[#0E0E0E]" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
                <span>{copied ? 'Copiado' : 'Copiar resumen'}</span>
              </button>
            </div>

            <div className="mt-6 border-t border-[#E6E6E0] pt-5">
              <Link
                href="/#catalogo"
                className="kx-link-draw inline-flex items-center gap-1.5 text-xs font-semibold text-[#0E0E0E]"
              >
                <span>Volver al catálogo</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Empty Bag State
  if (items.length === 0) {
    return (
      <div className="bg-[#FBFBF9] py-16">
        <div className="kx-wrap">
          <div className="mx-auto max-w-[520px] rounded-[4px] border border-[#E6E6E0] bg-white p-8 text-center sm:p-10">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-[4px] border border-[#E6E6E0] bg-[#F1F1EC] text-[#5A5A56]">
              <ShoppingBag className="h-5 w-5" />
            </div>
            <h1 className="mt-4 font-display text-2xl font-bold text-[#0E0E0E]">
              No tienes productos en tu bolsa
            </h1>
            <p className="mt-2 text-sm text-[#5A5A56]">
              Agrega fórmulas desde el catálogo para calcular envío y confirmar
              tu pedido en República Dominicana.
            </p>
            <div className="mt-6 flex justify-center">
              <Link
                href="/#catalogo"
                className="kx-press inline-flex min-h-[46px] items-center justify-center gap-2 rounded-[3px] bg-[#0E0E0E] px-6 text-xs font-semibold text-white hover:bg-[#262624]"
              >
                <span>Ver catálogo</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#FBFBF9] py-10 lg:py-14">
      <div className="kx-wrap">
        <div className="border-b border-[#E6E6E0] pb-6">
          <h1 className="font-display text-[clamp(2rem,4vw,3rem)] leading-[1] font-bold tracking-[-0.035em] text-[#0E0E0E]">
            Checkout República Dominicana
          </h1>
          <p className="mt-2 text-sm text-[#5A5A56]">
            Selecciona tu zona de entrega y método de pago. Revisas el envase
            sellado de fábrica al recibir.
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
            <section className="rounded-[4px] border border-[#E6E6E0] bg-white p-6">
              <h2 className="font-display text-lg font-bold text-[#0E0E0E]">
                Datos de entrega
              </h2>

              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="kx-name"
                    className="block text-[11px] font-semibold uppercase tracking-[0.06em] text-[#5A5A56]"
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
                    className="mt-1.5 h-12 w-full rounded-[3px] border border-[#E6E6E0] bg-[#FBFBF9] px-3.5 text-base text-[#0E0E0E] placeholder:text-[#8B8B85] focus:border-[#0E0E0E] focus:outline-none"
                  />
                  {errors.customerName ? (
                    <p className="mt-1 text-xs font-medium text-[#0E0E0E] underline underline-offset-2">
                      {errors.customerName}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="kx-phone"
                    className="block text-[11px] font-semibold uppercase tracking-[0.06em] text-[#5A5A56]"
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
                    className="mt-1.5 h-12 w-full rounded-[3px] border border-[#E6E6E0] bg-[#FBFBF9] px-3.5 text-base tabular-nums text-[#0E0E0E] placeholder:text-[#8B8B85] focus:border-[#0E0E0E] focus:outline-none"
                  />
                  {errors.phone ? (
                    <p className="mt-1 text-xs font-medium text-[#0E0E0E] underline underline-offset-2">
                      {errors.phone}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="kx-city"
                    className="block text-[11px] font-semibold uppercase tracking-[0.06em] text-[#5A5A56]"
                  >
                    Ciudad / Sector
                  </label>
                  <input
                    id="kx-city"
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Ej. Naco, Santo Domingo"
                    className="mt-1.5 h-12 w-full rounded-[3px] border border-[#E6E6E0] bg-[#FBFBF9] px-3.5 text-base text-[#0E0E0E] placeholder:text-[#8B8B85] focus:border-[#0E0E0E] focus:outline-none"
                  />
                  {errors.city ? (
                    <p className="mt-1 text-xs font-medium text-[#0E0E0E] underline underline-offset-2">
                      {errors.city}
                    </p>
                  ) : null}
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="kx-address"
                    className="block text-[11px] font-semibold uppercase tracking-[0.06em] text-[#5A5A56]"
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
                    className="mt-1.5 h-12 w-full rounded-[3px] border border-[#E6E6E0] bg-[#FBFBF9] px-3.5 text-base text-[#0E0E0E] placeholder:text-[#8B8B85] focus:border-[#0E0E0E] focus:outline-none"
                  />
                  {errors.address ? (
                    <p className="mt-1 text-xs font-medium text-[#0E0E0E] underline underline-offset-2">
                      {errors.address}
                    </p>
                  ) : null}
                </div>
              </div>
            </section>

            {/* 2. RD Shipping Zone */}
            <section className="rounded-[4px] border border-[#E6E6E0] bg-white p-6">
              <h2 className="font-display text-lg font-bold text-[#0E0E0E]">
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
                          ? 'border-[#0E0E0E] bg-[#F1F1EC]'
                          : 'border-[#E6E6E0] bg-white hover:border-[#CECEC6]'
                      }`}
                    >
                      <div>
                        <p className="text-sm font-semibold text-[#0E0E0E]">
                          {zone.name}
                        </p>
                        <p className="mt-0.5 text-xs text-[#5A5A56]">
                          {zone.eta} · {zone.carrier}
                        </p>
                      </div>
                      <span className="shrink-0 text-xs font-bold tabular-nums text-[#0E0E0E]">
                        {fee === 0 ? 'GRATIS' : formatDop(fee)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* 3. Payment Method */}
            <section className="rounded-[4px] border border-[#E6E6E0] bg-white p-6">
              <h2 className="font-display text-lg font-bold text-[#0E0E0E]">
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
                          ? 'border-[#0E0E0E] bg-[#F1F1EC]'
                          : 'border-[#E6E6E0] bg-white hover:border-[#CECEC6]'
                      }`}
                    >
                      <div>
                        <p className="text-sm font-semibold text-[#0E0E0E]">
                          {method.title}
                        </p>
                        <p className="mt-0.5 text-xs text-[#5A5A56]">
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
          <aside className="rounded-[4px] border border-[#262624] bg-[#0E0E0E] p-6 text-white lg:sticky lg:top-[84px] lg:col-span-5">
            <h2 className="font-display text-lg font-bold text-white">
              Resumen del pedido ({totals.itemCount})
            </h2>

            <ul className="mt-4 divide-y divide-[#262624] border-y border-[#262624]">
              {items.map((item) => (
                <li
                  key={item.key}
                  className="flex items-center justify-between gap-3 py-3 text-xs"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[2px] bg-[#F1F1EC] p-1">
                      <ProductImage
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate font-semibold text-white">
                        {item.quantity}x {item.name}
                      </p>
                      <p className="text-[11px] text-[#CECEC6]">
                        {item.sizeLabel} · {item.flavor}
                        {item.isSubscription ? ' · Reposición 30d' : ''}
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 font-semibold tabular-nums text-white">
                    {formatDop(item.unitPriceDop * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>

            <dl className="mt-4 space-y-2 text-xs">
              <div className="flex justify-between text-[#CECEC6]">
                <dt>Subtotal</dt>
                <dd className="tabular-nums">{formatDop(totals.subtotalDop)}</dd>
              </div>
              {totals.discountDop > 0 ? (
                <div className="flex justify-between font-semibold text-white">
                  <dt>{totals.appliedDiscountLabel}</dt>
                  <dd className="tabular-nums">
                    −{formatDop(totals.discountDop)}
                  </dd>
                </div>
              ) : null}
              <div className="flex justify-between text-[#CECEC6]">
                <dt>Envío ({activeZone.name})</dt>
                <dd className="font-semibold tabular-nums text-white">
                  {shippingDop === 0 ? 'GRATIS' : formatDop(shippingDop)}
                </dd>
              </div>
              <div className="flex justify-between border-t border-[#262624] pt-3 font-display text-lg font-bold text-white">
                <dt>Total a pagar</dt>
                <dd className="tabular-nums">{formatDop(finalTotalDop)}</dd>
              </div>
            </dl>

            <button
              type="submit"
              className="kx-press mt-6 flex min-h-[52px] w-full items-center justify-center gap-2 rounded-[3px] bg-white px-5 text-sm font-semibold text-[#0E0E0E] hover:bg-[#F1F1EC]"
            >
              <span>Generar orden y confirmar</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <div className="mt-4 space-y-1.5 text-[11px] text-[#CECEC6]">
              <p className="flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-white" />
                <span>Originales sellados de fábrica.</span>
              </p>
              <p className="flex items-center gap-1.5">
                <Truck className="h-3.5 w-3.5 text-[#CECEC6]" />
                <span>{activeZone.eta}</span>
              </p>
            </div>
          </aside>
        </form>
      </div>
    </div>
  );
}
