'use client';
import { useT } from '@/lib/bahasa';
import { useState } from 'react';
import { ALAT, R } from '@/lib/data';
import { cari } from '@/lib/katalog';
import { ubah, useData } from '@/lib/toko';
import { Ico } from './Ico';
import { Kartu } from './Kartu';

let batasTerakhir = 40; // supaya posisi daftar tetap saat kembali dari satu gerakan
export default function Daftar() {
  const t = useT(),
    { f, fav } = useData(),
    [batas, setB] = useState(batasTerakhir),
    setBatas = (n: number) => {
      batasTerakhir = n;
      setB(n);
    };
  const hasil = cari(f.q, f.r, f.a, fav),
    saring = (x: Partial<typeof f>) => {
      ubah(d => {
        Object.assign(d.f, x);
      });
      setBatas(40);
    };
  return (
    <>
      <div className="find">
        <h1>{t('Cari latihan')}</h1>
        <div className="t">
          <div className="sr">
            <Ico n="cari" />
            <input
              type="search"
              placeholder={t('Cari gerakan')}
              aria-label={t('Cari gerakan atau otot')}
              value={f.q}
              onChange={e => saring({ q: e.target.value })}
            />
          </div>
          <select aria-label={t('Alat')} value={f.a} onChange={e => saring({ a: e.target.value })}>
            <option value="">{t('Semua alat')}</option>
            {Object.entries(ALAT).map(([k, v]) => (
              <option key={k} value={k}>
                {t(v)}
              </option>
            ))}
          </select>
        </div>
        <div className="scroll">
          {[['', 'Semua'], ['fav', 'Favorit'], ...Object.entries(R).map(([k, r]) => [k, r[0]])].map(
            ([k, n]) => (
              <button
                className="chip"
                type="button"
                key={k}
                data-r={k}
                aria-pressed={f.r === k}
                onClick={() => saring({ r: k })}
              >
                {t(n)}
              </button>
            ),
          )}
        </div>
      </div>
      <p id="hit" className="mut" style={{ margin: '4px 0 14px' }} role="status">
        {hasil.length
          ? t('{n} gerakan', { n: hasil.length })
          : f.r === 'fav' && !fav.length
            ? t('Belum ada favorit. Buka satu gerakan, lalu ketuk tanda hati untuk menyimpannya di sini.')
            : t('Gerakannya belum ketemu. Coba kata lain, atau ganti pilihan alat dan bagian tubuhnya.')}
      </p>
      <div className="cards">
        {hasil.slice(0, batas).map(e => (
          <Kartu key={e.id} e={e} />
        ))}
      </div>
      {hasil.length > batas && (
        <div style={{ textAlign: 'center', marginTop: 28 }}>
          <button className="big" type="button" onClick={() => setBatas(batas + 40)}>
            {t('Lihat gerakan lainnya')}
          </button>
        </div>
      )}
    </>
  );
}
