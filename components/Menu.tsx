'use client';
import { useT } from '@/lib/bahasa';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Ico, type NamaIkon } from './Ico';

const MENU: [string, NamaIkon, string][] = [
  ['/', 'beranda', 'Beranda'],
  ['/latihan', 'latihan', 'Latihan'],
  ['/program', 'program', 'Program'],
  ['/riwayat', 'riwayat', 'Riwayat'],
];
let langkah = 0;
/** Kembali ke layar sebelumnya, atau ke daftar latihan kalau halaman dibuka langsung dari luar. */
export function useKembali() {
  const r = useRouter();
  return () => {
    if (langkah > 1) r.back();
    else r.push('/latihan');
  };
}

export default function Menu() {
  const t = useT(),
    path = usePathname(),
    aktif = path.startsWith('/sesi') ? '/program' : '/' + (path.split('/')[1] ?? '');
  useEffect(() => {
    langkah++;
  }, [path]);
  useEffect(() => {
    if (process.env.NODE_ENV === 'production' && 'serviceWorker' in navigator)
      navigator.serviceWorker.register('/sw.js').catch(() => {});
  }, []);
  return (
    <nav id="tab" aria-label={t('Menu utama')}>
      {MENU.map(([h, i, n]) => (
        <Link key={h} href={h} aria-current={h === aktif ? 'page' : undefined}>
          <Ico n={i} />
          {t(n)}
        </Link>
      ))}
    </nav>
  );
}
