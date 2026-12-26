import type { Metadata } from 'next';
import { Suspense } from 'react';
import UbahProgram from '@/components/UbahProgram';
export const metadata: Metadata = { title: 'Ubah program', robots: { index: false } };
export default function Halaman() {
  return (
    <Suspense>
      <UbahProgram />
    </Suspense>
  );
}
