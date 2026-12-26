'use client';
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
    mulai = useMulai();
  return (
    <>
      <header className="brand">
        <b>
          <Ico n="latihan" />
          Angkat
        </b>
        <span className="mut">
          {siap && new Date().toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long' })}
        </span>
      </header>
      <div className="hero">
        <Foto src="/gambar/h-utama.webp" utama />
        <div className="tx">
          <h1>{s ? 'Latihanmu belum selesai' : h ? 'Siap latihan lagi?' : 'Nggak bingung lagi di gym'}</h1>
          <p>
            {s
              ? `${s.name}, gerakan ${s.i + 1} dari ${s.items.length}. Lanjut dari set terakhirmu.`
              : h
                ? `Latihan terakhirmu: ${h.name} (${tgl(h.t)}). Catatannya siap jadi patokan hari ini.`
                : 'Lihat gerakannya dalam 3D, hindari kesalahan umum, dan catat bebanmu tiap latihan.'}
          </p>
          {s ? (
            <Link className="btn big" href="/sesi">
              Lanjutkan latihan
            </Link>
          ) : h ? (
            <Link className="btn big" href="/program">
              Pilih latihan hari ini
            </Link>
          ) : (
            <button className="big" type="button" onClick={() => mulai(pertama.nama, pertama.items)}>
              Mulai latihan pertama
            </button>
          )}
        </div>
      </div>
    </>
  );
}

export function Pekan() {
  const d = useData(),
    siap = useSiap(),
    ini = siap ? minggu(d, 0) : [],
    n = ini.length,
    run = siap ? beruntun(d) : 0,
    hari = (t?: number) => ((t ? new Date(t) : new Date()).getDay() + 6) % 7;
  const isi = new Set(ini.map(x => hari(x.t))),
    kini = siap ? hari() : -1;
  return (
    <div className="week">
      <div>
        <b>{n >= TARGET ? 'Target minggu ini beres!' : `${n} dari ${TARGET} latihan minggu ini`}</b>
        <span className="mut">
          {run
            ? `${run} minggu beruntun capai target. Pertahankan!`
            : n
              ? `Tinggal ${TARGET - n} kali lagi. Lanjutkan!`
              : 'Yuk, mulai dari satu latihan dulu.'}
        </span>
      </div>
      <div className="days">
        {['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'].map((x, i) => (
          <span key={x} className={`${isi.has(i) ? 'on ' : ''}${i === kini ? 'now' : ''}`}>
            <i>{isi.has(i) && <Ico n="cek" />}</i>
            {x}
          </span>
        ))}
      </div>
    </div>
  );
}

export function Ubin({ daftar }: { daftar: { k: string; nama: string; n: number; jumlah: number }[] }) {
  const saring = (r: string) =>
    ubah(d => {
      d.f = { q: '', r, a: '' };
    });
  return (
    <>
      <div className="sh">
        <h2>Mau latih bagian mana?</h2>
        <Link href="/latihan" onClick={() => saring('')}>
          Lihat semua
        </Link>
      </div>
      <div className="tiles">
        {daftar.map(t => (
          <Link className="tile" key={t.k} data-r={t.k} href="/latihan" onClick={() => saring(t.k)}>
            <Gambar n={t.n} />
            <span>
              <b>{t.nama}</b>
              {t.jumlah} gerakan
            </span>
          </Link>
        ))}
      </div>
    </>
  );
}
