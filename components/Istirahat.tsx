'use client';
import { useEffect, useState } from 'react';

let akhir = 0; // tetap berjalan walau member pindah halaman
export const mulaiIstirahat = () => {
  akhir = Date.now() + 75e3;
};
export const lewatiIstirahat = () => {
  akhir = 0;
};
const sisa = () => (akhir ? Math.ceil((akhir - Date.now()) / 1000) : -9);

export default function Istirahat() {
  const [s, setS] = useState(sisa);
  useEffect(() => {
    const t = setInterval(() => setS(sisa()), 250);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="rest" hidden={s < -3}>
      <div>
        Istirahat<b>{s > 0 ? Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0') : 'Lanjut!'}</b>
      </div>
      <button
        type="button"
        onClick={() => {
          akhir = Math.max(akhir, Date.now()) + 3e4;
          setS(sisa());
        }}
      >
        +30 dtk
      </button>
      <button
        type="button"
        onClick={() => {
          lewatiIstirahat();
          setS(sisa());
        }}
      >
        Lewati
      </button>
    </div>
  );
}
