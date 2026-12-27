import type { Metadata } from 'next';
import { CheckoutClient } from '@/components/checkout/CheckoutClient';

export const metadata: Metadata = {
  title: 'Checkout República Dominicana',
  description:
    'Finaliza tu pedido KINETIX RD con cálculo automático de envío por zona (Gran Santo Domingo, Santiago e Interior), pago contra entrega, transferencia o WhatsApp.',
};

export default function CheckoutPage() {
  return <CheckoutClient />;
}
