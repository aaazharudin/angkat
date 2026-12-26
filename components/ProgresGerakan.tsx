'use client';
import Link from 'next/link';
import { useState } from 'react';
import { by } from '@/lib/katalog';
import { progres, tgl, useData } from '@/lib/toko';
import { Pic } from './Kartu';

const teks = (n: number) => String(Math.round(n * 100) / 100).replace('.', ',');

/** Perubahan tiap gerakan, dari catatan pertama sampai yang terakhir. */
export default function ProgresGerakan() {
  const d = useData(),
    [semua, setSemua] = useState(false),
    daftar = progres(d).filter(x => by[x.id]);
  if (!daftar.length) return null;
  return (
    <section>
      <h2 className="sh">Progres tiap gerakan</h2>
      {daftar.slice(0, semua ? undefined : 5).map(({ id, pakaiKg, nilai, mulai }) => {
        const e = by[id]!,
          satuan = pakaiKg ? 'kg' : e.u === 'rep' ? 'rep' : e.u === 'dtk' ? 'detik' : 'menit',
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
                  ? 'Baru sekali dicatat'
                  : beda
                    ? `${beda > 0 ? 'Naik' : 'Turun'} ${teks(Math.abs(beda))} ${satuan} sejak ${tgl(mulai)}`
                    : `Sama sejak ${tgl(mulai)}`}
                {nilai.length > 1 && ` · Terbaik ${teks(Math.max(...nilai))} ${satuan}`}
              </p>
            </div>
          </div>
        );
      })}
      {daftar.length > 5 && (
        <button type="button" onClick={() => setSemua(!semua)}>
          {semua ? 'Tampilkan sedikit' : `Lihat semua (${daftar.length})`}
        </button>
      )}
    </section>
  );
}
