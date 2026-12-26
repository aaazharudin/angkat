import type { Metadata } from 'next';
import Daftar from '@/components/Daftar';
export const metadata: Metadata = {
  title: 'Cari latihan',
  description: 'Cari 680 gerakan gym menurut bagian tubuh, otot, dan alat.',
  alternates: { canonical: '/latihan' },
};
export default function Halaman() {
  return <Daftar />;
}
