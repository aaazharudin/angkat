'use client';
import { namaProgram, useBahasa, useT } from '@/lib/bahasa';
import PilihBahasa from './PilihBahasa';
import Link from 'next/link';
import { TARGET } from '@/lib/data';
import { beruntun, minggu, tgl, ubah, useData, useSiap } from '@/lib/toko';
import Foto from './Foto';
import { Ico } from './Ico';
import { Gambar } from './Gambar';
import type { IsiPaket } from './Paket';
import { useMulai } from './useMulai';

export function Hero({ pertama }: { pertama: IsiPaket }) {
  const {
      ses: s,
      hist: [h],
    } = useData(),
    siap = useSiap(),
    t = useT(),
    b = useBahasa(),
    mulai = useMulai();
  return (
    <>
      <header className="brand">
        <b>
          <Ico n="latihan" />
          Angkat
        </b>
        <span className="mut">
          {siap &&
            new Date().toLocaleDateString(b === 'en' ? 'en-GB' : 'id-ID', {
              weekday: 'short',
              day: 'numeric',
              month: 'short',
            })}
        </span>
        <PilihBahasa />
      </header>
      <div className="hero">
        <Foto src="/gambar/h-utama.webp" utama />
        <div className="tx">
          <h1>
            {s ? t('Latihanmu belum selesai') : h ? t('Siap latihan lagi?') : t('Nggak bingung lagi di gym')}
          </h1>
          <p>
            {s
              ? t('{nama}, gerakan {i} dari {n}. Lanjut dari set terakhirmu.', {
                  nama: namaProgram(s.name),
                  i: s.i + 1,
                  n: s.items.length,
                })
              : h
                ? t('Latihan terakhirmu: {nama} ({tgl}). Catatannya siap jadi patokan hari ini.', {
                    nama: namaProgram(h.name),
                    tgl: tgl(h.t),
                  })
                : t('Lihat gerakannya dalam 3D, hindari kesalahan umum, dan catat bebanmu tiap latihan.')}
          </p>
          {s ? (
            <Link className="btn big" href="/sesi">
              {t('Lanjutkan latihan')}
            </Link>
          ) : h ? (
            <Link className="btn big" href="/program">
              {t('Pilih latihan hari ini')}
            </Link>
          ) : (
            <button className="big" type="button" onClick={() => mulai(pertama.nama, pertama.items)}>
              {t('Mulai latihan pertama')}
            </button>
          )}
        </div>
      </div>
    </>
  );
}

export function Pekan() {
  const t = useT(),
    d = useData(),
    siap = useSiap(),
    ini = siap ? minggu(d, 0) : [],
    n = ini.length,
    run = siap ? beruntun(d) : 0,
    hari = (w?: number) => ((w ? new Date(w) : new Date()).getDay() + 6) % 7;
  const isi = new Set(ini.map(x => hari(x.t))),
    kini = siap ? hari() : -1;
  return (
    <div className="week">
      <div>
        <b>
          {n >= TARGET
            ? t('Target minggu ini beres!')
            : t('{n} dari {target} latihan minggu ini', { n, target: TARGET })}
        </b>
        <span className="mut">
          {run
            ? t('{n} minggu beruntun capai target. Pertahankan!', { n: run })
            : n
              ? t('Tinggal {n} kali lagi. Lanjutkan!', { n: TARGET - n })
              : t('Yuk, mulai dari satu latihan dulu.')}
        </span>
      </div>
      <div className="days">
        {['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'].map((x, i) => (
          <span key={x} className={`${isi.has(i) ? 'on ' : ''}${i === kini ? 'now' : ''}`}>
            <i>{isi.has(i) && <Ico n="cek" />}</i>
            {t(x)}
          </span>
        ))}
      </div>
    </div>
  );
}

export function Ubin({ daftar }: { daftar: { k: string; nama: string; n: number; jumlah: number }[] }) {
  const t = useT();
  const saring = (r: string) =>
    ubah(d => {
      d.f = { q: '', r, a: '' };
    });
  return (
    <>
      <div className="sh">
        <h2>{t('Mau latih bagian mana?')}</h2>
        <Link href="/latihan" onClick={() => saring('')}>
          {t('Lihat semua')}
        </Link>
      </div>
      <div className="tiles">
        {daftar.map(u => (
          <Link className="tile" key={u.k} data-r={u.k} href="/latihan" onClick={() => saring(u.k)}>
            <Gambar n={u.n} />
            <span>
              <b>{t(u.nama)}</b>
              {t('{n} gerakan', { n: u.jumlah })}
            </span>
          </Link>
        ))}
      </div>
    </>
  );
}
