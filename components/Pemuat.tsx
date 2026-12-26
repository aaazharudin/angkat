'use client';
import { kata, useT } from '@/lib/bahasa';
import { usePathname } from 'next/navigation';
import { useEffect, useState, useSyncExternalStore } from 'react';
import { toast } from '@/lib/ui';
import { Ico } from './Ico';

/* Semua tanda "sedang dimuat": layar pembuka, garis saat pindah halaman, dan putaran kecil. */
export const Memuat = () => (
  <div className="memuat" role="status">
    <i className="putar" />
    {useT()('Sebentar, ya…')}
  </div>
);

let menuju = '',
  jam: ReturnType<typeof setTimeout>;
const pendengar = new Set<() => void>();
const atur = (x: string) => {
  menuju = x;
  pendengar.forEach(f => f());
};
/** Tampilkan garis di atas sampai halaman tujuan terbuka. Panggil sebelum router.push(). */
export function mulaiMuat(href: string) {
  const u = new URL(href, location.href);
  if (u.origin !== location.origin || u.pathname === location.pathname) return;
  clearTimeout(jam);
  atur(u.pathname);
  jam = setTimeout(() => {
    atur('');
    toast(kata('Halamannya belum terbuka. Cek koneksimu, lalu coba lagi.'));
  }, 15e3);
}

export function GarisMuat() {
  const t = useT(),
    path = usePathname(),
    aktif = useSyncExternalStore(
      f => {
        pendengar.add(f);
        return () => pendengar.delete(f);
      },
      () => menuju,
      () => '',
    );
  useEffect(() => {
    clearTimeout(jam);
    atur('');
  }, [path]);
  useEffect(() => {
    const klik = (e: MouseEvent) => {
      const a = (e.target as Element).closest?.('a');
      if (!a || a.target || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      // Berkas seperti teks lisensi dibuka langsung oleh browser, bukan lewat aplikasi.
      if (/\.\w+$/.test(a.pathname)) return;
      mulaiMuat(a.href);
    };
    document.addEventListener('click', klik, true);
    return () => document.removeEventListener('click', klik, true);
  }, []);
  return aktif ? (
    <div id="garis" role="status">
      <span className="visually-hidden">{t('Membuka halaman')}</span>
    </div>
  ) : null;
}

const LAMA_BUKA = 2000; // lama layar pembuka saat aplikasi baru dibuka, dalam milidetik
/** Sisa waktu tampil. Memuat ulang di tengah pemakaian tidak perlu menunggu lagi. */
function sisaBuka() {
  try {
    if (sessionStorage.getItem('angkat-dibuka')) return 0;
    sessionStorage.setItem('angkat-dibuka', '1');
  } catch {}
  const terlihat = performance.getEntriesByName('first-contentful-paint')[0]?.startTime ?? performance.now();
  return Math.max(0, LAMA_BUKA - (performance.now() - terlihat));
}
/** Layar pembuka. Ikut tercetak di HTML, jadi langsung terlihat sebelum aplikasinya siap. */
export function Pembuka() {
  const t = useT(),
    [tahap, setTahap] = useState<'muat' | 'pergi' | 'selesai'>('muat');
  useEffect(() => {
    const tunggu = (ms: number) => new Promise(r => setTimeout(r, ms));
    // Tidak dibatalkan saat efek diulang, karena sisaBuka() hanya menghitung penuh sekali.
    Promise.all([tunggu(sisaBuka()), Promise.race([document.fonts?.ready, tunggu(1500)])]).then(() =>
      setTahap(t => (t === 'muat' ? 'pergi' : t)),
    );
  }, []);
  useEffect(() => {
    if (tahap !== 'pergi') return;
    const t = setTimeout(() => setTahap('selesai'), 420);
    return () => clearTimeout(t);
  }, [tahap]);
  if (tahap === 'selesai') return null;
  return (
    <div id="pembuka" className={tahap} role="status">
      <Ico n="latihan" />
      <b>Angkat</b>
      <p>{t('Nggak bingung lagi di gym')}</p>
      <i className="isi" />
      <span className="visually-hidden">{t('Menyiapkan aplikasi')}</span>
    </div>
  );
}
