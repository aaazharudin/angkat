'use client';
import { useBahasa, useT } from '@/lib/bahasa';

/** Teks dua bahasa untuk halaman yang dibuat di server. */
export default function T({ k, en }: { k: string; en?: string }) {
  const t = useT(),
    b = useBahasa();
  return b === 'en' && en ? en : t(k);
}
