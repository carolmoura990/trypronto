import type { MetadataRoute } from 'next'

const BASE_URL = (
  process.env.NEXT_PUBLIC_APP_URL ??
  process.env.NEXT_PUBLIC_SITE_URL ??
  'https://trypronto.app'
).replace(/\/$/, '')

const ROUTE_PRIORITIES: Record<string, number> = {
  '/': 1.0,
  '/es': 0.9,
  '/es/precios': 0.8,
  '/es/para': 0.85,
  '/register': 0.7,
  '/login': 0.5,
}

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    '/',
    '/login',
    '/register',
    '/privacy',
    '/terms',
    '/refund',
    '/es',
    '/es/para',
    '/es/precios',
  ]

  return routes.map((route) => ({
    url: `${BASE_URL}${route}`,
    changeFrequency: (['/', '/es', '/es/para'].includes(route)
      ? 'weekly'
      : 'monthly') as MetadataRoute.Sitemap[number]['changeFrequency'],
    priority: ROUTE_PRIORITIES[route] ?? 0.6,
    lastModified: new Date(),
  }))
}
