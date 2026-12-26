import type { IsiPaket } from '@/components/Paket';
import { PAKET } from './data';
import { by } from './katalog';

export const paketSiap: IsiPaket[] = PAKET.map(([nama, ids, set, n, gambar, ket]) => ({
  nama,
  ket,
  gambar,
  set,
  items: ids.split(' ').flatMap(id => {
    const e = by[id];
    return e ? [{ id, set, n: e.u === 'rep' ? n : e.u === 'dtk' ? 30 : 10 }] : [];
  }),
}));
