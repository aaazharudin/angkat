'use client';
import { useEffect, useState } from 'react';

/* Satu lembar berisi 40 gambar, jadi cukup dipantau sekali untuk semua kartu yang memakainya. */
const lembar = new Map<number, Promise<void>>(),
  siap = new Set<number>();
const pantau = (n: number) => {
  let p = lembar.get(n);
  if (!p) {
    p = new Promise<void>(beres => {
      const img = new Image();
      img.onload = () => {
        siap.add(n);
        beres();
      };
      img.onerror = () => {
        lembar.delete(n);
        beres();
      };
      img.src = `/gambar/${n}.webp`;
    });
    lembar.set(n, p);
  }
  return p;
};

/** Gambar kecil gerakan, diambil dari lembar 8 × 5. */
export function Gambar({ n }: { n: number }) {
  const l = Math.floor(n / 40),
    [beres, setBeres] = useState(-1),
    muat = beres !== l && !siap.has(l);
  useEffect(() => {
    let batal = false;
    pantau(l).then(() => {
      if (!batal) setBeres(l);
    });
    return () => {
      batal = true;
    };
  }, [l]);
  return (
    <span
      className="th"
      aria-hidden="true"
      data-muat={muat ? '' : undefined}
      suppressHydrationWarning
      style={{
        backgroundImage: `url(/gambar/${l}.webp)`,
        backgroundPosition: `${((n % 8) / 7) * 100}% ${(Math.floor((n % 40) / 8) / 4) * 100}%`,
      }}
    />
  );
}
