'use client';
import { useT } from '@/lib/bahasa';
import { useRouter } from 'next/navigation';
import { programBaru, type ItemProgram } from '@/lib/toko';
import Foto from './Foto';
import { mulaiMuat } from './Pemuat';
import { useMulai } from './useMulai';

export type IsiPaket = { nama: string; ket: string; gambar: string; set: number; items: ItemProgram[] };
export default function Paket({ daftar }: { daftar: IsiPaket[] }) {
  const t = useT(),
    mulai = useMulai(),
    router = useRouter();
  return (
    <div className="scroll" tabIndex={0} role="group" aria-label={t('Program siap pakai')}>
      {daftar.map(p => (
        <article className="pc" key={p.nama}>
          <span className="pic">
            <Foto src={`/gambar/h-${p.gambar}.webp`} />
          </span>
          <div className="in">
            <div>
              <h3>{t(p.nama)}</h3>
              <p style={{ margin: '6px 0' }}>{t(p.ket)}</p>
              <p className="mut">
                {t('{n} gerakan, masing-masing {set} set', { n: p.items.length, set: p.set })}
              </p>
            </div>
            <div className="row">
              <button
                className="pri"
                style={{ flex: 1 }}
                type="button"
                onClick={() => mulai(p.nama, p.items)}
              >
                {t('Mulai')}
              </button>
              <button
                type="button"
                onClick={() => {
                  mulaiMuat('/program/ubah');
                  router.push('/program/ubah?id=' + programBaru(t(p.nama), p.items).id);
                }}
              >
                {t('Sesuaikan')}
              </button>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
