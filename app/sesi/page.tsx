import type { Metadata } from 'next';
import SesiLatihan from '@/components/SesiLatihan';
export const metadata: Metadata = { title: 'Latihan berjalan', robots: { index: false } };
export default function Halaman() {
  return <SesiLatihan />;
}
