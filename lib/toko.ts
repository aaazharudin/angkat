import { useSyncExternalStore } from 'react';
import { TARGET, UNIT, type Gerakan, type Satuan } from './data';
import { toast } from './ui';

/* Data member, disimpan di browser. Kunci dan bentuknya sama dengan versi lama,
   jadi cadangan lama tetap bisa dipulihkan. Ganti isi simpan() kalau nanti pindah ke Supabase. */
export type SetLatihan = { kg: string; n: string | number; ok?: boolean };
export type ItemProgram = { id: string; set: number; n: number };
export type Program = { id: string; name: string; items: ItemProgram[] };
export type ItemSesi = { id: string; n: number; k?: number; sets: SetLatihan[] };
export type Sesi = { name: string; t: number; i: number; items: ItemSesi[] };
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
      toast('Browser ini tidak bisa menyimpan data. Catatanmu hilang saat halaman ditutup.');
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
export const fmt = (z: SetLatihan, u: Satuan) =>
  (angka(z.kg) ? z.kg + ' kg × ' : '') + z.n + ' ' + (u === 'rep' ? 'rep' : UNIT[u]);
export const terakhir = (d: Data, e: Gerakan) => {
  for (const h of d.hist)
    for (const y of h.items) if (y.id === e.id && y.sets.length) return fmt(y.sets.at(-1)!, e.u);
  return '';
};
export const tgl = (t: number) =>
  new Date(t).toLocaleDateString('id-ID', { weekday: 'short', day: 'numeric', month: 'short' });
export const senin = (mundur = 0) => {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() - ((d.getDay() + 6) % 7) - 7 * mundur);
  return +d;
};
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
export function mulaiSesi(name: string, items: ItemProgram[]) {
  ubah(d => {
    d.ses = {
      name,
      t: Date.now(),
      i: 0,
      items: items.map(x => {
        const l = d.hist.flatMap(h => h.items).find(y => y.id === x.id);
        return {
          id: x.id,
          n: x.n,
          sets: Array.from({ length: x.set }, (_, i) => ({
            kg: (l?.sets[i] ?? l?.sets.at(-1))?.kg ?? '',
            n: x.n,
          })),
        };
      }),
    };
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
    if (n) d.hist.unshift({ t: Date.now(), dur: Date.now() - s.t, name: s.name, items });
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
