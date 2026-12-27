import type { Metadata, Viewport } from 'next';
import { Archivo, Inter, JetBrains_Mono } from 'next/font/google';
import type { ReactNode } from 'react';
import { CartDrawer } from '@/components/cart/CartDrawer';
import { CompareDock } from '@/components/catalog/CompareDock';
import { CommandSearch } from '@/components/layout/CommandSearch';
import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';
import { ToastRegion } from '@/components/layout/ToastRegion';
import { StoreProvider } from '@/context/StoreContext';
import './globals.css';

const archivo = Archivo({
  subsets: ['latin'],
  weight: ['700', '800', '900'],
  variable: '--font-archivo',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || 'https://kenitrix-v3.vercel.app'
  ),
  title: {
    default: 'KINETIX Lab RD — Suplementación Deportiva Original en República Dominicana',
    template: '%s · KINETIX Lab RD',
  },
  description:
    'Casa multi-marca de suplementación deportiva 100 % original en República Dominicana. Creatinas Creapure®, proteínas aisladas, pre-entrenos transparentes y protocolo personalizado con entrega en 24–48 h.',
  manifest: '/manifest.webmanifest',
  icons: {
    icon: '/icon-192.png',
    apple: '/apple-touch-icon.png',
  },
  openGraph: {
    type: 'website',
    locale: 'es_DO',
    title: 'KINETIX Lab RD — Suplementación Deportiva Original',
    description:
      '12 fórmulas originales verificables de Optimum Nutrition, Dymatize, MuscleTech, Isopure, Ghost, Cellucor, NOW y Nordic Naturals. Diagnóstico de protocolo y envío RD.',
    images: [
      {
        url: '/images/editorial/lab-precision-scale.jpg',
        width: 1408,
        height: 768,
        alt: 'KINETIX Lab RD — Laboratorio de Suplementación Original',
      },
    ],
  },
};

export const viewport: Viewport = {
  themeColor: '#111214',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const storeJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Store',
    name: 'KINETIX Lab RD',
    description:
      'Tienda multi-marca de suplementación deportiva original en República Dominicana.',
    priceRange: 'RD$1,450 - RD$7,850',
    areaServed: 'República Dominicana',
    currenciesAccepted: 'DOP',
  };

  return (
    <html
      lang="es"
      className={`${archivo.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[#F4F2EE] text-[#121211]">
        <a
          href="#contenido-principal"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-[3px] focus:bg-[#A81D27] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white"
        >
          Saltar al contenido
        </a>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(storeJsonLd) }}
        />

        <StoreProvider>
          <Navbar />
          <main id="contenido-principal">{children}</main>
          <Footer />
          <CommandSearch />
          <CartDrawer />
          <CompareDock />
          <ToastRegion />
        </StoreProvider>
      </body>
    </html>
  );
}
