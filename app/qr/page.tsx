import type { Metadata } from 'next';
import CetakQr from '@/components/CetakQr';
export const metadata: Metadata = { title: 'Cetak QR alat', robots: { index: false } };
export default function Halaman() {
  return <CetakQr />;
}
