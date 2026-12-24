import type { MetadataRoute } from 'next'
import { SITE_DESCRIPTION, SITE_NAME } from '@/lib/site'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_NAME,
    short_name: SITE_NAME,
    description: SITE_DESCRIPTION,
    start_url: '/',
    display: 'standalone',
    background_color: '#FFFAEE',
    theme_color: '#12151F',
    icons: [
      {
        src: '/favicon.svg?v=cwr106',
        sizes: 'any',
        type: 'image/svg+xml',
      },
      {
        src: '/icon-192.png?v=cwr106',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icon-512.png?v=cwr106',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  }
}
