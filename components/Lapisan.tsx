'use client';
import { useT } from '@/lib/bahasa';
import { useEffect, useRef, useState } from 'react';
import { tutupDialog, tutupToast, useUi } from '@/lib/ui';

/** Pesan singkat dan dialog, dipasang sekali di layout. */
export default function Lapisan() {
  const t = useT(),
    { toast, dialog } = useUi(),
    ref = useRef<HTMLDialogElement>(null),
    [galat, setGalat] = useState('');
  useEffect(() => {
    const d = ref.current!;
    setGalat('');
    if (dialog && !d.open) d.showModal();
    else if (!dialog && d.open) d.close();
  }, [dialog]);
  return (
    <>
      <div id="toast" role="status" hidden={!toast}>
        {toast && (
          <>
            <span>{toast.teks}</span>
            {toast.urung && (
              <button
                type="button"
                onClick={() => {
                  toast.urung!();
                  tutupToast();
                }}
              >
                {t('Urungkan')}
              </button>
            )}
          </>
        )}
      </div>
      <dialog
        ref={ref}
        aria-labelledby="dlgh"
        onClose={() => {
          // Sinyal dari dialog lama bisa terlambat. Jangan sampai menutup dialog yang baru dibuka.
          if (!ref.current?.open) tutupDialog();
        }}
        onClick={e => {
          if (e.target === ref.current) tutupDialog();
        }}
      >
        {dialog && (
          <>
            <h2 id="dlgh">{dialog.judul}</h2>
            <div className="g">
              <div>{dialog.isi}</div>
              {galat && <p role="alert">{galat}</p>}
              {dialog.tombol.map(([nama, fn], i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => {
                    const g = fn();
                    if (g) setGalat(g);
                    else tutupDialog();
                  }}
                >
                  {nama}
                </button>
              ))}
              <button type="button" className="pri" onClick={tutupDialog}>
                {dialog.batal}
              </button>
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
