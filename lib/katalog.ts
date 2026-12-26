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
  [
    e.id,
    e.name,
    e.name.replace(/\b(push|pull|sit|chin|step)[\s-](up)/gi, '$1$2'),
    R[e.r][0],
    ALAT[e.a],
    ...e.m.slice(0, 3).map(i => OTOT[i[0]]),
  ]
    .join(' ')
    .toLowerCase(),
);
/* Kata sehari-hari, ejaan lain, dan padanannya di katalog. */
const PADANAN: Record<string, string[]> = {
  pantat: ['bokong'],
  glute: ['bokong'],
  pundak: ['bahu'],
  tangan: ['lengan'],
  sixpack: ['perut'],
  pinggang: ['perut samping', 'punggung bawah'],
  bisep: ['biseps', 'bicep'],
  biceps: ['biseps', 'bicep'],
  trisep: ['triseps', 'tricep'],
  triceps: ['triseps', 'tricep'],
  sepeda: ['cycling', 'bike'],
  lari: ['treadmill run', 'running', 'long run', 'tempo run', 'hill climb'],
  jalan: ['treadmill walk', 'toe walks'],
  dayung: ['rowing'],
  tangga: ['stair'],
  skipping: ['jump rope'],
  lompat: ['jump'],
  peregangan: ['stretch'],
  stretching: ['stretch'],
  pemanasan: ['warmup', 'mobilitas'],
  jongkok: ['squat'],
  squad: ['squat'],
  skuat: ['squat'],
  dumbell: ['dumbbell'],
  katrol: ['kabel'],
};
const padanan = (k: string) => [
  k,
  ...Object.entries(PADANAN).flatMap(([a, b]) => (a === k || (k.length > 3 && a.startsWith(k)) ? b : [])),
];
export function cari(q: string, r: string, a: string, fav: string[]) {
  const kata = q.toLowerCase().trim().split(/\s+/).filter(Boolean).map(padanan);
  return L.filter(
    e =>
      (!r || (r === 'fav' ? fav.includes(e.id) : e.r === r)) &&
      (!a || e.a === a) &&
      kata.every(pilihan => pilihan.some(k => kunci[e.n].includes(k))),
  );
}
const mirip = (a: Gerakan, b: Gerakan) => {
  const w = new Map(b.m),
    besar = (e: Gerakan) => Math.hypot(...e.m.map(x => x[1]));
  return a.m.reduce((n, [o, v]) => n + v * (w.get(o) ?? 0), 0) / (besar(a) * besar(b));
};
const SULIT =
  /pistol|sissy|single|one.?(arm|leg)|archer|muscle.?up|handstand|snatch|clean|jerk|jump|plyo|explosive|deficit|nordic|dragon|planche|weighted|behind/i;
/** Pengganti saat alatnya dipakai: ototnya paling mirip, alatnya beda, dan tidak lebih sulit. */
export const gantiAlat = (e: Gerakan) => {
  const per: Record<string, number> = {};
  return L.filter(
    x =>
      x.a !== e.a &&
      x.r === e.r &&
      x.u === e.u &&
      x.m[0][0] === e.m[0][0] &&
      (SULIT.test(e.name) || !SULIT.test(x.name)),
  )
    .map(x => ({ x, s: mirip(e, x) }))
    .sort((a, b) => b.s - a.s || a.x.n - b.x.n)
    .filter(({ x }) => (per[x.a] = (per[x.a] ?? 0) + 1) <= 1)
    .slice(0, 5)
    .map(({ x }) => x);
};
/** Gerakan lain untuk otot utama yang sama, dahulukan yang alatnya berbeda. */
export const pengganti = (e: Gerakan) =>
  L.filter(x => x !== e && x.r === e.r && x.m[0][0] === e.m[0][0])
    .sort((a, b) => +(a.a === e.a) - +(b.a === e.a) || Math.abs(a.n - e.n) - Math.abs(b.n - e.n))
    .slice(0, 6);
