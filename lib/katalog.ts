import mentah from '@/data/katalog.json';
import { ALAT, OTOT, R, type Gerakan } from './data';

/** Semua 680 gerakan. Di browser, impor file ini hanya di halaman yang butuh seluruh daftar. */
export const L: Gerakan[] = (
  mentah as unknown as [
    string,
    string,
    string,
    string,
    Gerakan['u'],
    Gerakan['m'],
    Gerakan['x'],
    Gerakan['sh'],
  ][]
).map(([id, name, r, a, u, m, x, sh], n) => ({ id, name, r, a, u, m, x, sh, n }));
export const by: Record<string, Gerakan | undefined> = Object.fromEntries(L.map(e => [e.id, e]));

const kunci = L.map(e =>
  [e.id, e.name, R[e.r][0], ALAT[e.a], ...e.m.slice(0, 3).map(i => OTOT[i[0]])].join(' ').toLowerCase(),
);
export function cari(q: string, r: string, a: string, fav: string[]) {
  const kata = q.toLowerCase().trim().split(/\s+/).filter(Boolean);
  return L.filter(
    e =>
      (!r || (r === 'fav' ? fav.includes(e.id) : e.r === r)) &&
      (!a || e.a === a) &&
      kata.every(k => kunci[e.n].includes(k)),
  );
}
/** Gerakan lain untuk otot utama yang sama, dahulukan yang alatnya berbeda. */
export const pengganti = (e: Gerakan) =>
  L.filter(x => x !== e && x.r === e.r && x.m[0][0] === e.m[0][0])
    .sort((a, b) => +(a.a === e.a) - +(b.a === e.a) || Math.abs(a.n - e.n) - Math.abs(b.n - e.n))
    .slice(0, 6);
