import { kata } from './bahasa';
import { useSyncExternalStore, type ReactNode } from 'react';

/* Pesan singkat dan dialog yang bisa dipanggil dari mana saja. Ditampilkan oleh components/Lapisan. */
/** Kembalikan teks untuk menampilkan galat dan membiarkan dialog tetap terbuka. */
export type Tombol = [string, () => string | void];
type Isi = {
  toast: { teks: string; urung?: () => void } | null;
  dialog: { judul: string; isi: ReactNode; tombol: Tombol[]; batal: string } | null;
};
let isi: Isi = { toast: null, dialog: null },
  jam: ReturnType<typeof setTimeout>;
const pendengar = new Set<() => void>(),
  kosong = isi;
const set = (x: Partial<Isi>) => {
  isi = { ...isi, ...x };
  pendengar.forEach(f => f());
};
export const useUi = () =>
  useSyncExternalStore(
    f => {
      pendengar.add(f);
      return () => pendengar.delete(f);
    },
    () => isi,
    () => kosong,
  );
export function toast(teks: string, urung?: () => void) {
  clearTimeout(jam);
  set({ toast: { teks, urung } });
  jam = setTimeout(tutupToast, 5000);
}
export const tutupToast = () => set({ toast: null });
export const tanya = (judul: string, isi: ReactNode, tombol: Tombol[], batal = kata('Batal')) =>
  set({ dialog: { judul, isi, tombol, batal } });
export const tutupDialog = () => set({ dialog: null });
