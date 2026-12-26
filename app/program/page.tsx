import T from '@/components/T';
import type { Metadata } from 'next';
import Paket from '@/components/Paket';
import DaftarProgram from '@/components/DaftarProgram';
import { paketSiap } from '@/lib/paket';
export const metadata: Metadata = {
  title: 'Program latihan',
  description: 'Program gym siap pakai untuk pemula, atau susun program versimu sendiri.',
  alternates: { canonical: '/program' },
};
export default function Halaman() {
  return (
    <>
      <DaftarProgram />
      <section>
        <h2 className="sh">
          <T k="Bingung mulai dari mana? Ikuti ini" />
        </h2>
        <Paket daftar={paketSiap} />
      </section>
    </>
  );
}
