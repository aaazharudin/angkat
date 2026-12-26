'use client';
import qrcode from 'qrcode-generator';
import { useState } from 'react';
import { ALAT, PANDUAN } from '@/lib/data';
import { by, cari } from '@/lib/katalog';
import { useSiap } from '@/lib/toko';
import { Ico } from './Ico';

function Qr({ url }: { url: string }) {
  const q = qrcode(0, 'M');
  q.addData(url);
  q.make();
  const n = q.getModuleCount(),
    baris = [...Array(n).keys()];
  const d = baris.flatMap(y => baris.filter(x => q.isDark(y, x)).map(x => `M${x} ${y}h1v1h-1z`)).join('');
  // Tepi putih 4 kotak dibutuhkan supaya mudah dipindai.
  return (
    <svg
      viewBox={`-4 -4 ${n + 8} ${n + 8}`}
      role="img"
      aria-label={'Kode QR ke ' + url}
      shapeRendering="crispEdges"
    >
      <path d={d} fill="#000" />
    </svg>
  );
}

export default function CetakQr() {
  const siap = useSiap(),
    [ids, setIds] = useState(() => Object.keys(PANDUAN)),
    [q, setQ] = useState('');
  const situs = process.env.NEXT_PUBLIC_SITE_URL || (siap ? location.origin : ''),
    lokal = /localhost|127\.0\.0\.1/.test(situs);
  const hasil = q.trim()
    ? cari(q, '', '', [])
        .filter(e => !ids.includes(e.id))
        .slice(0, 6)
    : [];

  return (
    <>
      <div className="wait atur">
        <h1>Cetak QR alat</h1>
        <p className="mut" style={{ fontSize: 16, margin: '10px 0 18px', maxWidth: '60ch' }}>
          Tempel di alatnya. Member tinggal scan untuk melihat cara benar dan salahnya.
        </p>
        {siap && lokal && (
          <p className="box" role="alert" style={{ marginBottom: 18 }}>
            <b>Jangan dicetak dulu.</b> Alamatnya masih {situs}, jadi hanya bisa dibuka di laptop ini. Cetak
            setelah web online.
          </p>
        )}
        <div className="sr" style={{ maxWidth: 520 }}>
          <Ico n="cari" />
          <input
            type="search"
            placeholder="Tambah alat atau gerakan"
            aria-label="Tambah alat atau gerakan"
            value={q}
            onChange={e => setQ(e.target.value)}
          />
        </div>
        {q.trim() && (
          <div className="row" style={{ marginTop: 10 }}>
            {hasil.length
              ? hasil.map(e => (
                  <button
                    key={e.id}
                    type="button"
                    onClick={() => {
                      setIds([...ids, e.id]);
                      setQ('');
                    }}
                  >
                    <Ico n="tambah" />
                    {e.name}
                  </button>
                ))
              : 'Gerakannya belum ketemu atau sudah ada di bawah.'}
          </div>
        )}
        <div className="row" style={{ margin: '18px 0 24px' }}>
          <button className="pri big" type="button" disabled={!ids.length} onClick={() => print()}>
            Cetak {ids.length} QR
          </button>
        </div>
      </div>
      {siap && (
        <div className="qrs">
          {ids.map(id => {
            const e = by[id];
            return (
              e && (
                <article className="qr" key={id}>
                  <Qr url={`${situs}/latihan/${id}`} />
                  <div>
                    <h2>{e.name}</h2>
                    <p>Scan untuk lihat cara yang benar</p>
                    <small>{ALAT[e.a]}</small>
                  </div>
                  <button
                    className="rd"
                    type="button"
                    aria-label={`Hapus QR ${e.name}`}
                    onClick={() => setIds(ids.filter(x => x !== id))}
                  >
                    <Ico n="hapus" />
                  </button>
                </article>
              )
            );
          })}
        </div>
      )}
    </>
  );
}
