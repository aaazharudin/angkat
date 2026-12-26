import T from './T';
import Link from 'next/link';
import { ALAT, OTOT, type Gerakan } from '@/lib/data';
import { Gambar } from './Gambar';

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
      <T k={OTOT[e.m[0][0]]} /> · <T k={ALAT[e.a]} />
    </small>
  </Link>
);
