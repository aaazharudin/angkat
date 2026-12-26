'use client';
import { kata, namaProgram } from '@/lib/bahasa';
import { useRouter } from 'next/navigation';
import { mulaiSesi, selesaiSesi, useData, type ItemProgram } from '@/lib/toko';
import { tanya } from '@/lib/ui';
import { mulaiMuat } from './Pemuat';

/** Mulai latihan. Bertanya dulu kalau masih ada latihan yang berjalan. */
export function useMulai() {
  const router = useRouter(),
    { ses } = useData();
  return (nama: string, items: ItemProgram[]) => {
    const mulai = () => {
      mulaiSesi(nama, items);
      mulaiMuat('/sesi');
      router.push('/sesi');
    };
    if (!ses) return mulai();
    tanya(
      kata('Latihan sebelumnya belum selesai'),
      kata(
        '"{nama}" masih berjalan. Kalau kamu mulai yang baru, set yang sudah selesai tetap tersimpan di riwayat.',
        { nama: namaProgram(ses.name) },
      ),
      [
        [
          kata('Lanjutkan latihan tadi'),
          () => {
            mulaiMuat('/sesi');
            router.push('/sesi');
          },
        ],
        [
          kata('Mulai latihan baru'),
          () => {
            selesaiSesi();
            mulai();
          },
        ],
      ],
    );
  };
}
