'use client';
import { useEffect, useState } from 'react';
import { ALAT, OTOT, PANDUAN, R, type Gerakan } from '@/lib/data';
import { FIX } from '@/lib/perbaikan';
import { programBaru, terakhir, ubah, useData } from '@/lib/toko';
import { tanya, toast } from '@/lib/ui';
import { Ico } from './Ico';
import { useKembali } from './Menu';
import Panggung from './Panggung';

export default function Detail({ e }: { e: Gerakan }) {
  const d = useData(),
    kembali = useKembali(),
    [main, setMain] = useState(true);
  const [titik, setTitik] = useState<string | null>(null),
    [salah, setSalah] = useState(false),
    [otot, setOtot] = useState(0);
  // Tautan yang berakhiran #salah langsung membuka contoh yang salah.
  useEffect(() => {
    if (location.hash === '#salah') {
      scrollTo(0, 0);
      setTitik(e.x[0][0]);
      setSalah(true);
    }
  }, [e]);

  const mode = (s: boolean) => {
    setSalah(s);
    if (s && !titik) setTitik(e.x[0][0]);
    setOtot(0);
    setMain(true);
  };
  const pilih = (id: string) => {
    setTitik(!salah && titik === id ? null : id);
    setOtot(0);
    setMain(true);
  };
  const sorot = (i: number) => {
    setOtot(otot === i ? 0 : i);
    setTitik(null);
    setSalah(false);
  };
  const tambah = () => {
    const item = { id: e.id, set: 3, n: e.u === 'dtk' ? 30 : 10 };
    tanya(
      'Tambah ke program',
      d.prog.length
        ? 'Mau dimasukkan ke program mana?'
        : 'Kamu belum punya program. Buat satu, gerakan ini langsung masuk.',
      [
        ...d.prog.map(
          p =>
            [
              p.name,
              () => {
                ubah(x => {
                  x.prog.find(y => y.id === p.id)?.items.push(item);
                });
                toast('Ditambahkan ke ' + p.name);
              },
            ] as [string, () => void],
        ),
        [
          'Buat program baru',
          () => {
            toast('Ditambahkan ke ' + programBaru(null, [item]).name);
          },
        ],
      ],
    );
  };
  const fav = d.fav.includes(e.id),
    last = terakhir(d, e),
    g = PANDUAN[e.id];

  return (
    <div className="det">
      <Panggung
        e={e}
        main={main}
        setMain={setMain}
        titik={titik}
        salah={salah}
        otot={otot}
        label={
          <div className={salah ? 'lbl salah' : 'lbl'} id="label" role="status">
            <i>
              <Ico n={salah ? 'hapus' : 'cek'} />
            </i>
            {salah ? 'Contoh salah' : 'Contoh benar'}
          </div>
        }
        atas={
          <>
            <button className="rd" type="button" aria-label="Kembali" onClick={kembali}>
              <Ico n="balik" />
            </button>
            <button
              className="rd fav"
              type="button"
              aria-label="Favorit"
              aria-pressed={fav}
              onClick={() => {
                ubah(x => {
                  x.fav = fav ? x.fav.filter(i => i !== e.id) : [...x.fav, e.id];
                });
                toast(fav ? 'Dihapus dari favorit' : 'Disimpan ke favorit');
              }}
            >
              <Ico n="hati" />
            </button>
          </>
        }
      />
      <div className="side">
        <h1>{e.name}</h1>
        <div id="bentuk" className={salah ? 'bentuk salah' : 'bentuk'}>
          <div className="seg" role="group" aria-label="Pilih contoh gerakan">
            <button type="button" aria-pressed={!salah} onClick={() => mode(false)}>
              <Ico n="cek" />
              Cara benar
            </button>
            <button type="button" aria-pressed={salah} onClick={() => mode(true)}>
              <Ico n="hapus" />
              Cara salah
            </button>
          </div>
          <p>
            {salah ? (
              <>
                Ini yang sering keliru. Bagian <b className="m">merah</b> di model adalah letak salahnya.
              </>
            ) : titik ? (
              <>
                Bagian <b className="h">hijau</b> di model adalah posisi yang benar.
              </>
            ) : (
              `Tiru gerakan modelnya, sambil perhatikan ${e.x.length} hal ini. Ketuk untuk melihat letaknya.`
            )}
          </p>
          <div className="poin">
            {e.x.map(([id, , nama]) => (
              <button key={id} type="button" aria-pressed={titik === id} onClick={() => pilih(id)}>
                <i>
                  <Ico n={salah ? 'hapus' : 'cek'} />
                </i>
                <span>
                  {salah ? (
                    <>
                      <b>{nama}</b>
                      {titik === id && (
                        <span className="fix">
                          <b>Perbaiki:</b> {FIX[nama]}
                        </span>
                      )}
                    </>
                  ) : (
                    FIX[nama]
                  )}
                </span>
              </button>
            ))}
          </div>
        </div>
        <button className="pri big wide" type="button" onClick={tambah}>
          <Ico n="tambah" />
          Tambah ke program
        </button>
        <div className="tags">
          <span>{R[e.r][0]}</span>
          <span>{ALAT[e.a]}</span>
          {last && <span>Terakhir {last}</span>}
        </div>
        <div>
          <h2 className="sh">Otot yang dilatih</h2>
          <div className="mus">
            {e.m.map(([o, v], i) => (
              <button
                key={o}
                type="button"
                aria-pressed={!otot || otot === i + 1}
                onClick={() => sorot(i + 1)}
              >
                <span>{OTOT[o]}</span>
                <span>
                  <i style={{ width: v * 100 + '%' }} />
                </span>
              </button>
            ))}
          </div>
          <p className="mut">
            Makin panjang garisnya, makin besar kerjanya. Ketuk untuk melihat letak ototnya.
          </p>
        </div>
        <div className="box">
          {g ? (
            <>
              <h2>Atur alatnya dulu</h2>
              <ul style={{ margin: '12px 0 22px' }}>
                {g[0].map(x => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
              <h2>Cara melakukannya</h2>
              <ol style={{ marginTop: 12 }}>
                {g[1].map(x => (
                  <li key={x}>{x}</li>
                ))}
              </ol>
            </>
          ) : (
            <>
              <h2>Baru pertama coba?</h2>
              <ul style={{ marginTop: 12 }}>
                {e.u === 'rep' ? (
                  <>
                    <li>Mulai tanpa beban atau dengan beban paling ringan.</li>
                    <li>Akhiri set saat kamu masih sanggup 2–3 repetisi lagi.</li>
                  </>
                ) : (
                  <li>Mulai dari durasi pendek, lalu tambah sedikit demi sedikit.</li>
                )}
                <li>Minta trainer mengecek gerakanmu.</li>
              </ul>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
