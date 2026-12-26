'use client';
import { useT } from '@/lib/bahasa';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { tandaSelesai } from '@/lib/tanda';
import { ubah, useData } from '@/lib/toko';
import { toast } from '@/lib/ui';

const LAMA = 75e3;
/* Waktunya disimpan bersama latihan, jadi tetap berjalan walau halaman dimuat ulang. */
export const mulaiIstirahat = () =>
  ubah(d => {
    if (d.ses) d.ses.jeda = Date.now() + LAMA;
  });
const lewatiIstirahat = () =>
  ubah(d => {
    if (d.ses) delete d.ses.jeda;
  });
const sisa = (jeda?: number) => (jeda ? Math.ceil((jeda - Date.now()) / 1000) : -9);

/** Bunyi dan getar saat istirahat habis. Dipasang di layout supaya jalan di semua halaman. */
export function PengingatIstirahat() {
  const t = useT(),
    jeda = useData().ses?.jeda,
    path = usePathname();
  useEffect(() => {
    const ms = jeda ? jeda - Date.now() : 0;
    if (ms <= 0) return;
    const jam = setTimeout(() => {
      // Kalau HP baru dibuka lama setelah waktunya habis, tidak perlu dibunyikan lagi.
      if (Date.now() - jeda! > 6e4) return;
      tandaSelesai();
      if (path !== '/sesi') toast(t('Istirahat selesai. Lanjut set berikutnya!'));
    }, ms);
    return () => clearTimeout(jam);
  }, [jeda, path]);
  return null;
}

export default function Istirahat() {
  const t = useT(),
    jeda = useData().ses?.jeda,
    [, detak] = useState(0);
  useEffect(() => {
    if (!jeda) return;
    const jam = setInterval(() => detak(n => n + 1), 250);
    return () => clearInterval(jam);
  }, [jeda]);
  const s = sisa(jeda);
  return (
    <div className="rest" hidden={s < -3}>
      <div role="timer" aria-label={t('Sisa istirahat')}>
        {t('Istirahat')}
        <b>{s > 0 ? Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0') : t('Lanjut!')}</b>
      </div>
      <button
        type="button"
        aria-label={t('Tambah istirahat 30 detik')}
        onClick={() =>
          ubah(d => {
            if (d.ses) d.ses.jeda = Math.max(d.ses.jeda ?? 0, Date.now()) + 3e4;
          })
        }
      >
        +30
      </button>
      <button type="button" onClick={lewatiIstirahat}>
        {t('Lewati')}
      </button>
    </div>
  );
}
