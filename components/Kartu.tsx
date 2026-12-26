import Link from 'next/link';
import { ALAT, OTOT, type Gerakan } from '@/lib/data';

/** Gambar kecil gerakan, diambil dari lembar 8 × 5. */
export const Gambar = ({ n }: { n: number }) => (
  <span
    className="th"
    aria-hidden="true"
    style={{
      backgroundImage: `url(/gambar/${Math.floor(n / 40)}.webp)`,
      backgroundPosition: `${((n % 8) / 7) * 100}% ${(Math.floor((n % 40) / 8) / 4) * 100}%`,
    }}
  />
);
export const Pic = ({ n }: { n: number }) => (
  <span className="pic">
    <Gambar n={n} />
  </span>
);
export const Kartu = ({ e }: { e: Gerakan }) => (
  <Link className="card" href={`/latihan/${e.id}`} prefetch={false}>
    <Pic n={e.n} />
    <h3>{e.name}</h3>
    <small>
      {OTOT[e.m[0][0]]} · {ALAT[e.a]}
    </small>
  </Link>
);
