'use client';
import { desimal, kata, useT } from '@/lib/bahasa';
import Link from 'next/link';
import { useState } from 'react';
import { by } from '@/lib/katalog';
import { progres, tgl, useData } from '@/lib/toko';
import { Pic } from './Kartu';

const teks = (n: number) => desimal(Math.round(n * 100) / 100);

/** Perubahan tiap gerakan, dari catatan pertama sampai yang terakhir. */
export default function ProgresGerakan() {
  const t = useT(),
    d = useData(),
    [semua, setSemua] = useState(false),
    daftar = progres(d).filter(x => by[x.id]);
  if (!daftar.length) return null;
  return (
    <section>
      <h2 className="sh">{t('Progres tiap gerakan')}</h2>
      {daftar.slice(0, semua ? undefined : 5).map(({ id, pakaiKg, nilai, mulai }) => {
        const e = by[id]!,
          satuan = pakaiKg ? 'kg' : kata(e.u === 'rep' ? 'rep' : e.u === 'dtk' ? 'detik' : 'menit'),
          awal = nilai[0],
          kini = nilai.at(-1)!,
          beda = kini - awal;
        return (
          <div className="it" key={id}>
            <Pic n={e.n} />
            <div>
              <Link href={'/latihan/' + id} prefetch={false}>
                <h3>{e.name}</h3>
              </Link>
              <p className="prg">
                {nilai.length > 1 && <>{teks(awal)} → </>}
                <b>
                  {teks(kini)} {satuan}
                </b>
              </p>
              <p className="mut">
                {nilai.length < 2
                  ? t('Baru sekali dicatat')
                  : beda
                    ? t(beda > 0 ? 'Naik {n} {satuan} sejak {tgl}' : 'Turun {n} {satuan} sejak {tgl}', {
                        n: teks(Math.abs(beda)),
                        satuan,
                        tgl: tgl(mulai),
                      })
                    : t('Sama sejak {tgl}', { tgl: tgl(mulai) })}
                {nilai.length > 1 &&
                  ' · ' + t('Terbaik {n} {satuan}', { n: teks(Math.max(...nilai)), satuan })}
              </p>
            </div>
          </div>
        );
      })}
      {daftar.length > 5 && (
        <button type="button" onClick={() => setSemua(!semua)}>
          {semua ? t('Tampilkan sedikit') : t('Lihat semua ({n})', { n: daftar.length })}
        </button>
      )}
    </section>
  );
}
