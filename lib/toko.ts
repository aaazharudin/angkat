import { bahasa, desimal, kata } from './bahasa';
import { useSyncExternalStore } from 'react';
import { TARGET, UNIT, type Gerakan, type Satuan } from './data';
import { toast } from './ui';

/* Data member, disimpan di browser. Kunci dan bentuknya sama dengan versi lama,
   jadi cadangan lama tetap bisa dipulihkan. Ganti isi simpan() kalau nanti pindah ke Supabase. */
export type SetLatihan = { kg: string; n: string | number; ok?: boolean };
export type ItemProgram = { id: string; set: number; n: number };
export type Program = { id: string; name: string; items: ItemProgram[] };
export type ItemSesi = { id: string; n: number; k?: number; sets: SetLatihan[] };
export type Sesi = {
  name: string;
  t: number;
  i: number;
  items: ItemSesi[];
  /** waktu set terakhir selesai */ akhir?: number;
  /** lama latihan sejauh ini, tanpa waktu saat ditinggal */ aktif?: number;
  /** waktu istirahat habis */ jeda?: number;
};
export type Catatan = { t: number; dur: number; name: string; items: { id: string; sets: SetLatihan[] }[] };
export type Data = {
  fav: string[];
  prog: Program[];
  hist: Catatan[];
  ses: Sesi | null;
  sex: 'male' | 'female';
  f: { q: string; r: string; a: string };
  pelan: boolean;
};

const KEY = 'angkat-v1';
const AWAL: Data = {
  fav: [],
  prog: [],
  hist: [],
  ses: null,
  sex: 'male',
  f: { q: '', r: '', a: '' },
  pelan: false,
};
let st = AWAL,
  dimuat = false,
  diingatkan = false;
const pendengar = new Set<() => void>();
const baca = () => {
  if (!dimuat) {
    dimuat = true;
    try {
      st = { ...AWAL, ...JSON.parse(localStorage.getItem(KEY) || '{}') };
    } catch {}
  }
  return st;
};
function simpan(baru: Data) {
  st = baru;
  try {
    localStorage.setItem(KEY, JSON.stringify(st));
  } catch {
    if (!diingatkan) {
      diingatkan = true;
      toast(kata('Browser ini tidak bisa menyimpan data. Catatanmu hilang saat halaman ditutup.'));
    }
  }
  pendengar.forEach(f => f());
}
const langganan = (f: () => void) => {
  const tabLain = (e: StorageEvent) => {
    if (e.key === KEY) {
      dimuat = false;
      f();
    }
  };
  pendengar.add(f);
  addEventListener('storage', tabLain);
  return () => {
    pendengar.delete(f);
    removeEventListener('storage', tabLain);
  };
};
export const useData = () => useSyncExternalStore(langganan, baca, () => AWAL);
const diam = () => () => {};
/** false saat halaman statis dibuat, true setelah data di browser terbaca. */
export const useSiap = () =>
  useSyncExternalStore(
    diam,
    () => true,
    () => false,
  );

export function ubah(fn: (d: Data) => void) {
  const d = structuredClone(baca());
  fn(d);
  simpan(d);
}
export function ubahBisaUrung(teks: string, fn: (d: Data) => void) {
  const lama = baca();
  ubah(fn);
  toast(teks, () => simpan(lama));
}

export const angka = (v: unknown) => Number(String(v).replace(',', '.')) || 0;
/** Buang huruf dan tanda yang bukan angka saat member mengetik. */
export const rapikan = (v: string, desimal: boolean) => {
  if (!desimal) return v.replace(/\D/g, '').slice(0, 3);
  const [utuh, ...pecahan] = v.replace(/[^\d.,]/g, '').split(/[.,]/);
  return utuh.slice(0, 3) + (pecahan.length ? ',' + pecahan.join('').slice(0, 2) : '');
};
const kgRapi = (v: unknown) => (angka(v) > 0 ? String(angka(v)).replace('.', ',') : '');
export const fmt = (z: SetLatihan, u: Satuan) =>
  (angka(z.kg) ? desimal(z.kg) + ' kg × ' : '') + z.n + ' ' + kata(u === 'rep' ? 'rep' : UNIT[u]);
export const terakhir = (d: Data, e: Gerakan) => {
  for (const h of d.hist)
    for (const y of h.items) if (y.id === e.id && y.sets.length) return fmt(y.sets.at(-1)!, e.u);
  return '';
};
export const tgl = (t: number) =>
  new Date(t).toLocaleDateString(bahasa() === 'en' ? 'en-GB' : 'id-ID', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  });
export const senin = (mundur = 0) => {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() - ((d.getDay() + 6) % 7) - 7 * mundur);
  return +d;
};
/** Hasil terbaik tiap gerakan per latihan, dari yang paling lama. Gerakan terbaru di urutan pertama. */
export function progres(d: Data) {
  const per = new Map<string, { t: number; kg: number; n: number }[]>();
  for (const h of [...d.hist].sort((a, b) => b.t - a.t))
    for (const y of h.items) {
      if (!y.sets.length) continue;
      const l = per.get(y.id) ?? [];
      l.unshift({
        t: h.t,
        kg: Math.max(...y.sets.map(z => angka(z.kg))),
        n: Math.max(...y.sets.map(z => angka(z.n))),
      });
      per.set(y.id, l);
    }
  return [...per].flatMap(([id, l]) => {
    const pakaiKg = l.some(x => x.kg > 0),
      isi = l.filter(x => (pakaiKg ? x.kg : x.n) > 0);
    return isi.length ? [{ id, pakaiKg, mulai: isi[0].t, nilai: isi.map(x => (pakaiKg ? x.kg : x.n)) }] : [];
  });
}
export const jumlahSet = (x: Catatan) => x.items.reduce((a, y) => a + y.sets.length, 0);
export const minggu = (d: Data, mundur: number) => {
  const a = senin(mundur),
    z = senin(mundur - 1);
  return d.hist.filter(x => x.t >= a && x.t < z);
};
export function beruntun(d: Data) {
  let n = minggu(d, 0).length >= TARGET ? 1 : 0;
  for (let k = 1; minggu(d, k).length >= TARGET; k++) n++;
  return n;
}

export function programBaru(name: string | null, items: ItemProgram[]) {
  const id = Date.now().toString(36);
  let nama = '';
  ubah(d => {
    nama = name ?? 'Program ' + (d.prog.length + 1);
    d.prog.push({ id, name: nama, items });
  });
  return { id, name: nama };
}
/** Set kosong dengan beban dari latihan sebelumnya. */
export function setAwal(d: Data, id: string, jumlah: number, n: string | number): SetLatihan[] {
  const l = d.hist.flatMap(h => h.items).find(y => y.id === id);
  return Array.from({ length: jumlah }, (_, i) => ({
    kg: kgRapi((l?.sets[i] ?? l?.sets.at(-1))?.kg),
    n,
  }));
}
export function mulaiSesi(name: string, items: ItemProgram[]) {
  ubah(d => {
    d.ses = {
      name,
      t: Date.now(),
      i: 0,
      items: items.map(x => ({ id: x.id, n: x.n, sets: setAwal(d, x.id, x.set, x.n) })),
    };
  });
}
const JEDA_MAKS = 20 * 6e4; // lebih lama dari ini dianggap latihannya sedang ditinggal
/** Tandai satu set selesai. Mengembalikan false kalau jumlahnya belum diisi. */
export function selesaikanSet(k: number) {
  const x = baca().ses?.items[baca().ses!.i];
  if (!x || angka(x.sets[k].n) < 1) return false;
  ubah(d => {
    const s = d.ses!,
      x = s.items[s.i],
      z = x.sets[k],
      nx = x.sets[k + 1],
      kini = Date.now();
    z.kg = kgRapi(z.kg);
    z.n = angka(z.n);
    z.ok = true;
    delete x.k;
    if (nx && !nx.ok && !nx.kg) nx.kg = z.kg;
    s.aktif = (s.aktif ?? 0) + Math.min(JEDA_MAKS, Math.max(0, kini - (s.akhir ?? s.t)));
    s.akhir = kini;
  });
  return true;
}
/** Ganti gerakan yang sedang berjalan. Set yang sudah selesai tetap tersimpan. */
export function gantiGerakan(e: Gerakan, satuanLama: Satuan) {
  ubahBisaUrung(kata('Diganti ke {nama}', { nama: e.name }), d => {
    const s = d.ses!,
      x = s.items[s.i],
      beres = x.sets.filter(z => z.ok),
      n = e.u === satuanLama ? x.n : e.u === 'rep' ? 10 : e.u === 'dtk' ? 30 : 10,
      baru = { id: e.id, n, sets: setAwal(d, e.id, Math.max(1, x.sets.length - beres.length), n) };
    if (beres.length) {
      s.items.splice(s.i, 1, { id: x.id, n: x.n, sets: beres }, baru);
      s.i++;
    } else s.items[s.i] = baru;
  });
}
/** Pindahkan set yang selesai ke riwayat. Mengembalikan jumlah gerakan yang tercatat. */
export function selesaiSesi() {
  let n = 0;
  ubah(d => {
    const s = d.ses;
    if (!s) return;
    const items = s.items
      .map(x => ({ id: x.id, sets: x.sets.filter(z => z.ok).map(({ kg, n }) => ({ kg, n })) }))
      .filter(x => x.sets.length);
    n = items.length;
    const jumlah = items.reduce((a, x) => a + x.sets.length, 0),
      // Latihan dari versi lama belum punya catatan waktu per set, jadi diperkirakan 4 menit per set.
      dur = s.aktif ?? Math.min(Date.now() - s.t, jumlah * 4 * 6e4);
    if (n) d.hist.unshift({ t: s.akhir ?? Date.now(), dur, name: s.name, items });
    d.ses = null;
  });
  return n;
}

export const teksCadangan = () => {
  const { fav, prog, hist } = baca();
  return JSON.stringify({ angkat: 1, fav, prog, hist });
};
/** Melempar galat kalau teksnya bukan cadangan Angkat. */
export function bacaCadangan(
  teks: string,
  ada: (id: string) => boolean,
): Pick<Data, 'fav' | 'prog' | 'hist'> {
  const d = JSON.parse(teks),
    num = (x: unknown, a: number) => Math.max(1, Math.min(a, parseInt(String(x)) || 1));
  if (!d.angkat) throw new Error('bukan cadangan');
  return {
    fav: d.fav.filter(ada),
    prog: d.prog.map((p: Program, i: number) => ({
      id: Date.now().toString(36) + i,
      name: String(p.name),
      items: p.items.filter(x => ada(x.id)).map(x => ({ id: x.id, set: num(x.set, 20), n: num(x.n, 999) })),
    })),
    hist: d.hist.map((h: Catatan) => ({
      t: +h.t,
      dur: +h.dur,
      name: String(h.name),
      items: h.items
        .filter(x => ada(x.id))
        .map(x => ({ id: x.id, sets: x.sets.map(z => ({ kg: String(z.kg), n: String(z.n) })) })),
    })),
  };
}
