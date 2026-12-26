import type { MetadataRoute } from 'next';
import { L } from '@/lib/katalog';
export const dynamic = 'force-static';
const url = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3200';
export default function sitemap(): MetadataRoute.Sitemap {
  return ['', '/latihan', '/program', ...L.map(e => '/latihan/' + e.id)].map(p => ({ url: url + p }));
}
