import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Raymond Chizanga · Portfolio passport',
    short_name: 'Raymond Chizanga',
    description: 'Founder of DOGHAIR Technologies, Petworking and The Hoard; integrated marketer and product builder.',
    start_url: '/',
    display: 'standalone',
    background_color: '#f8f4eb',
    theme_color: '#4a1d1d',
    icons: [
      { src: '/icon', sizes: '512x512', type: 'image/png' },
      { src: '/apple-icon', sizes: '180x180', type: 'image/png' },
    ],
  }
}
