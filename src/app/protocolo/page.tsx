import type { Metadata } from 'next';
import { ProtocolClient } from '@/components/protocol/ProtocolClient';

export const metadata: Metadata = {
  title: 'Diagnóstico de Protocolo & Stack Workbench',
  description:
    'Calcula tu protocolo diario de suplementación según tu peso corporal, horario de entrenamiento y tolerancia digestiva, o arma tu stack con 10 %–15 % de descuento.',
};

interface ProtocolPageProps {
  searchParams: Promise<{ modo?: string }>;
}

export default async function ProtocolPage({ searchParams }: ProtocolPageProps) {
  const sp = await searchParams;
  const initialMode = sp.modo === 'workbench' ? 'workbench' : 'diagnostic';
  return <ProtocolClient initialMode={initialMode} />;
}
