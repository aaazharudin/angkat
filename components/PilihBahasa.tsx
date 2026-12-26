'use client';
import { useEffect } from 'react';
import { gantiBahasa, useBahasa, useT, type Bahasa } from '@/lib/bahasa';

const PILIHAN: [Bahasa, string, string][] = [
  ['id', 'ID', 'Bahasa Indonesia'],
  ['en', 'EN', 'English'],
];
export default function PilihBahasa() {
  const b = useBahasa(),
    t = useT();
  return (
    <div className="bhs" role="group" aria-label={t('Bahasa')}>
      {PILIHAN.map(([k, n, label]) => (
        <button
          key={k}
          type="button"
          lang={k}
          aria-label={label}
          aria-pressed={b === k}
          onClick={() => gantiBahasa(k)}
        >
          {n}
        </button>
      ))}
    </div>
  );
}

/** Memberi tahu browser dan pembaca layar bahasa yang sedang dipakai. */
export function TandaBahasa() {
  const b = useBahasa();
  useEffect(() => {
    document.documentElement.lang = b;
  }, [b]);
  return null;
}
