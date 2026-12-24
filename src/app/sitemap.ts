import type { MetadataRoute } from 'next'
import { cacheLife } from 'next/cache'
import { SITE_URL } from '@/lib/site'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  'use cache'
  cacheLife('max')

  const lastModified = new Date('2026-12-23T00:00:00.000Z')

  return [
    {
      url: SITE_URL,
      lastModified,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${SITE_URL}/school`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
  ]
}
