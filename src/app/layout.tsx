import type { Metadata, Viewport } from 'next';
import { DM_Sans, Inter } from 'next/font/google';
import type { ReactNode } from 'react';
import { CartDrawer } from '@/components/cart/CartDrawer';
import { CompareDock } from '@/components/catalog/CompareDock';
import { CommandSearch } from '@/components/layout/CommandSearch';
import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';
import { ToastRegion } from '@/components/layout/ToastRegion';
import { StoreProvider } from '@/context/StoreContext';
import './globals.css';

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || 'https://kenitrix-v3.vercel.app'
  ),
  title: {
    default: 'KINETIX — Suplementación Deportiva Original en República Dominicana',
    template: '%s · KINETIX',
  },
  description:
    'Suplementos deportivos originales de marcas líderes en República Dominicana. Creatinas, proteínas aisladas, pre-entrenos y recuperación con entrega en 24–48 h.',
  manifest: '/manifest.webmanifest',
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: '/apple-touch-icon.png',
  },
  openGraph: {
    type: 'website',
    locale: 'es_DO',
    title: 'KINETIX — Nutrición Deportiva Real en República Dominicana',
    description:
      '12 suplementos originales de Optimum Nutrition, Dymatize, MuscleTech, Isopure, Ghost, Cellucor, NOW y Nordic Naturals con envío en 24–48 h.',
    images: [
      {
        url: '/images/editorial/lab-precision-scale.jpg',
        width: 1408,
        height: 768,
        alt: 'KINETIX — Suplementación Deportiva Original',
      },
    ],
  },
};

export const viewport: Viewport = {
  themeColor: '#0E0E0E',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const storeJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Store',
    name: 'KINETIX',
    description:
      'Tienda multi-marca de suplementación deportiva original en República Dominicana.',
    priceRange: 'RD$1,450 - RD$7,850',
    areaServed: 'República Dominicana',
    currenciesAccepted: 'DOP',
  };

  return (
    <html lang="es" className={`${dmSans.variable} ${inter.variable}`}>
      <body className="min-h-screen bg-[#FBFBF9] text-[#0E0E0E]">
        <a
          href="#contenido-principal"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-[3px] focus:bg-[#0E0E0E] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white"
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
