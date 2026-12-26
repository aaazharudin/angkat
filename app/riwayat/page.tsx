import type { Metadata } from 'next';
import Riwayat from '@/components/Riwayat';
export const metadata: Metadata = { title: 'Progresmu', robots: { index: false } };
export default function Halaman() {
  return <Riwayat />;
}
