'use client';
import { namaProgram, useT } from '@/lib/bahasa';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { by } from '@/lib/katalog';
import { programBaru, useData } from '@/lib/toko';
import { Ico } from './Ico';
import { Pic } from './Kartu';
import { mulaiMuat } from './Pemuat';
import { useMulai } from './useMulai';

export default function DaftarProgram() {
  const t = useT(),
    { prog } = useData(),
    router = useRouter(),
    mulai = useMulai();
  return (
    <>
      <div className="sh wait">
        <h1>{t('Programmu')}</h1>
        <button
          className="pri"
          type="button"
          onClick={() => {
            mulaiMuat('/program/ubah');
            router.push('/program/ubah?id=' + programBaru(null, []).id);
          }}
        >
          <Ico n="tambah" />
          {t('Buat')}
        </button>
      </div>
      {prog.length ? (
        <div className="progs">
          {prog.map(p => (
            <div className="prog" key={p.id}>
              <div>
                <h3>{namaProgram(p.name)}</h3>
                <p className="mut">
                  {p.items.length
                    ? t('{n} gerakan, total {set} set', {
                        n: p.items.length,
                        set: p.items.reduce((a, x) => a + x.set, 0),
                      })
                    : t('Masih kosong. Tekan Ubah untuk mengisi.')}
                </p>
              </div>
              <div className="strip">
                {p.items.slice(0, 5).map((x, i) => by[x.id] && <Pic key={i} n={by[x.id]!.n} />)}
              </div>
              <div className="row">
                {p.items.length > 0 && (
                  <button
                    className="pri"
                    style={{ flex: 1 }}
                    type="button"
                    onClick={() => mulai(p.name, p.items)}
                  >
                    {t('Mulai')}
                  </button>
                )}
                <Link className="btn" href={'/program/ubah?id=' + p.id}>
                  {t('Ubah')}
                </Link>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="empty">
          <div>
            <h2>{t('Bikin program versimu')}</h2>
            <p className="mut" style={{ fontSize: 16 }}>
              {t('Susun dari nol, atau tekan "Sesuaikan" pada program di bawah dan ubah sesukamu.')}
            </p>
          </div>
          <Pic n={by['barbell-deadlift']!.n} />
        </div>
      )}
    </>
  );
}
