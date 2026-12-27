import { formatDop } from '@/lib/pricing';
import type { CartItem, PaymentMethodId, ShippingZone } from '@/types/store';

export const WHATSAPP_PHONE =
  process.env.NEXT_PUBLIC_WHATSAPP_PHONE || '18096314386';

export interface OrderWhatsappPayload {
  orderCode: string;
  customerName: string;
  phone: string;
  city: string;
  address: string;
  zone: ShippingZone;
  paymentMethod: PaymentMethodId;
  items: CartItem[];
  subtotalDop: number;
  discountDop: number;
  discountLabel: string;
  shippingDop: number;
  totalDop: number;
}

const PAYMENT_LABELS: Record<PaymentMethodId, string> = {
  cod: 'Pago contra entrega (Efectivo)',
  transfer: 'Transferencia bancaria (Popular / BHD / Banreservas)',
  whatsapp: 'Coordinar pago directo por WhatsApp',
};

export function buildWhatsappOrderUrl(payload: OrderWhatsappPayload): string {
  const lines: string[] = [
    `Hola KINETIX RD, confirmo mi orden *${payload.orderCode}*:`,
    '',
    ...payload.items.map((item) => {
      const subTag = item.isSubscription ? ' [Reposición 30d]' : '';
      return `• ${item.quantity}x ${item.name} (${item.sizeLabel} · ${item.flavor})${subTag} — ${formatDop(item.unitPriceDop * item.quantity)}`;
    }),
    '',
    `Subtotal: ${formatDop(payload.subtotalDop)}`,
  ];

  if (payload.discountDop > 0) {
    lines.push(`${payload.discountLabel}: −${formatDop(payload.discountDop)}`);
  }

  lines.push(
    `Envío (${payload.zone.name}): ${payload.shippingDop === 0 ? 'GRATIS' : formatDop(payload.shippingDop)}`,
    `*Total final: ${formatDop(payload.totalDop)}*`,
    '',
    `Cliente: ${payload.customerName}`,
    `Tel: ${payload.phone}`,
    `Destino: ${payload.city} — ${payload.address}`,
    `Pago: ${PAYMENT_LABELS[payload.paymentMethod]}`
  );

  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function buildSimpleWhatsappUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
}

export function createOrderCode(): string {
  const suffix = String(Date.now()).slice(-4);
  return `KX-2026-${suffix}`;
}
