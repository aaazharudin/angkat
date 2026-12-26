import { useSyncExternalStore } from 'react';
import { PAKET } from './data';
import { EN } from './en';

/* Pilihan bahasa. Teks Indonesia di kode sekaligus menjadi kuncinya, dan terjemahannya ada di lib/en.ts.
   Disimpan terpisah dari catatan latihan, jadi tidak ikut berubah saat cadangan dipulihkan. */
export type Bahasa = 'id' | 'en';
type Isian = Record<string, string | number>;
const KEY = 'angkat-bahasa';
let kini: Bahasa | null = null;
const pendengar = new Set<() => void>();
export function bahasa(): Bahasa {
  if (typeof window === 'undefined') return 'id';
  if (!kini) {
    try {
      kini = localStorage.getItem(KEY) === 'en' ? 'en' : 'id';
    } catch {
      kini = 'id';
    }
  }
  return kini;
}
export function gantiBahasa(b: Bahasa) {
  kini = b;
  try {
    localStorage.setItem(KEY, b);
  } catch {}
  pendengar.forEach(f => f());
}
const langganan = (f: () => void) => {
  const tabLain = (e: StorageEvent) => {
    if (e.key === KEY) {
      kini = null;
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
export const useBahasa = () => useSyncExternalStore(langganan, bahasa, () => 'id' as Bahasa);

/** {n} diganti isinya. {n|set|sets} memilih bentuk tunggal atau jamak. */
const isi = (teks: string, x?: Isian) =>
  x
    ? teks.replace(/\{(\w+)(?:\|([^|}]*)\|([^}]*))?\}/g, (_, k: string, satu?: string, banyak?: string) =>
        satu === undefined ? String(x[k]) : Number(x[k]) === 1 ? satu : banyak!,
      )
    : teks;
const alih = (b: Bahasa, teks: string, x?: Isian) => isi((b === 'en' && EN[teks]) || teks, x);
/** Untuk komponen: ikut berubah saat bahasanya diganti. */
export const useT = () => {
  const b = useBahasa();
  return (teks: string, x?: Isian) => alih(b, teks, x);
};
/** Untuk pesan dan fungsi di luar komponen. */
export const kata = (teks: string, x?: Isian) => alih(bahasa(), teks, x);
/** Angka disimpan dengan koma. Dalam bahasa Inggris ditampilkan dengan titik. */
export const desimal = (v: string | number) =>
  bahasa() === 'en' ? String(v).replace(',', '.') : String(v).replace('.', ',');
const siapPakai = new Set(PAKET.map(p => p[0]));
/** Nama program siap pakai ikut diterjemahkan, nama buatan member dibiarkan. */
export const namaProgram = (n: string) => (siapPakai.has(n) ? kata(n) : n);
