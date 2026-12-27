import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ProductDetailClient } from '@/components/pdp/ProductDetailClient';
import { getProductBySlug, PRODUCTS } from '@/data/products';

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return { title: 'Producto no encontrado' };
  }

  const baseVariant = product.variants[0]!;
  return {
    title: `${product.name} — Original RD`,
    description: `${product.subtitle}. Desde RD$${baseVariant.priceDop.toLocaleString('en-US')} en KINETIX Lab RD con sello verificable y entrega en 24–48 h.`,
    openGraph: {
      title: `${product.name} · KINETIX Lab RD`,
      description: product.shortDescription,
      images: [{ url: product.image, alt: product.name }],
    },
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    notFound();
  }

  const baseVariant = product.variants[0]!;
  const maxPrice = Math.max(...product.variants.map((v) => v.priceDop));
  const minPrice = Math.min(...product.variants.map((v) => v.priceDop));

  const complementary = PRODUCTS.filter(
    (p) => p.id !== product.id && p.stackRole !== product.stackRole
  ).slice(0, 3);

  const productJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    sku: product.sku,
    description: product.shortDescription,
    brand: {
      '@type': 'Brand',
      name: product.brand,
    },
    image: product.image,
    offers: {
      '@type': 'AggregateOffer',
      priceCurrency: 'DOP',
      lowPrice: minPrice,
      highPrice: maxPrice,
      offerCount: product.variants.length,
      availability:
        baseVariant.stock > 0
          ? 'https://schema.org/InStock'
          : 'https://schema.org/OutOfStock',
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <ProductDetailClient
        product={product}
        complementaryProducts={complementary}
      />
    </>
  );
}
