'use client';
import { useRouter } from 'next/navigation';
import { mulaiSesi, selesaiSesi, useData, type ItemProgram } from '@/lib/toko';
import { tanya } from '@/lib/ui';
import { lewatiIstirahat } from './Istirahat';

/** Mulai latihan. Bertanya dulu kalau masih ada latihan yang berjalan. */
export function useMulai() {
  const router = useRouter(),
    { ses } = useData();
  return (nama: string, items: ItemProgram[]) => {
    const mulai = () => {
      mulaiSesi(nama, items);
      lewatiIstirahat();
      router.push('/sesi');
    };
    if (!ses) return mulai();
    tanya(
      'Latihan sebelumnya belum selesai',
      `"${ses.name}" masih berjalan. Kalau kamu mulai yang baru, set yang sudah selesai tetap tersimpan di riwayat.`,
      [
        ['Lanjutkan latihan tadi', () => router.push('/sesi')],
        [
          'Mulai latihan baru',
          () => {
            selesaiSesi();
            mulai();
          },
        ],
      ],
    );
  };
}
