import type { MetadataRoute } from 'next';
export const dynamic = 'force-static';
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Angkat: panduan gerakan gym',
    short_name: 'Angkat',
    description: 'Cara benar dan salah 680 gerakan gym dalam 3D.',
    lang: 'id',
    id: '/',
    start_url: '/',
    display: 'standalone',
    background_color: '#121418',
    theme_color: '#121418',
    icons: [
      { src: '/ikon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/ikon-512.png', sizes: '512x512', type: 'image/png' },
      { src: '/ikon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
}
