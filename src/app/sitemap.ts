import type { MetadataRoute } from 'next';
import { PRODUCTS } from '@/data/products';

const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://kenitrix-v3.vercel.app';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/`, changeFrequency: 'weekly', priority: 1 },
    { url: `${BASE_URL}/catalogo`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${BASE_URL}/protocolo`, changeFrequency: 'monthly', priority: 0.9 },
    {
      url: `${BASE_URL}/autenticidad`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
  ];

  const productRoutes: MetadataRoute.Sitemap = PRODUCTS.map((product) => ({
    url: `${BASE_URL}/producto/${product.slug}`,
    changeFrequency: 'weekly',
    priority: 0.85,
  }));

  return [...staticRoutes, ...productRoutes];
}
