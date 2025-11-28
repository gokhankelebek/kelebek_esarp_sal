import { MetadataRoute } from 'next';
import { getProducts } from '@/lib/db';

const baseUrl = 'https://kelebek-esarp.com';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = await getProducts();
  const locales = ['en', 'tr'];

  const productUrls = products.flatMap((product) =>
    locales.map((locale) => ({
      url: `${baseUrl}/${locale}/product/${product.slug}`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    }))
  );

  const staticRoutes = [
    '',
    '/shop',
    '/cart',
  ].flatMap((route) =>
    locales.map((locale) => ({
      url: `${baseUrl}/${locale}${route}`,
      lastModified: new Date(),
      changeFrequency: 'daily' as const,
      priority: route === '' ? 1 : 0.8,
    }))
  );

  return [...staticRoutes, ...productUrls];
}
