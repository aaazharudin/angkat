'use client';
import { useBahasa, useT } from '@/lib/bahasa';
import { SALAH_EN } from '@/lib/perbaikan-en';
import PilihBahasa from './PilihBahasa';
import { useEffect, useState } from 'react';
import { ALAT, OTOT, PANDUAN, R, type Gerakan } from '@/lib/data';
import { FIX } from '@/lib/perbaikan';
import { programBaru, terakhir, ubah, useData } from '@/lib/toko';
import { tanya, toast } from '@/lib/ui';
import { Ico } from './Ico';
import { useKembali } from './Menu';
import Panggung from './Panggung';

export default function Detail({ e }: { e: Gerakan }) {
  const t = useT(),
    en = useBahasa() === 'en',
    sebut = (n: string) => (en && SALAH_EN[n]?.[0]) || n,
    perbaiki = (n: string) => (en && SALAH_EN[n]?.[1]) || FIX[n],
    d = useData(),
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
      t('Tambah ke program'),
      d.prog.length
        ? t('Mau dimasukkan ke program mana?')
        : t('Kamu belum punya program. Buat satu, gerakan ini langsung masuk.'),
      [
        ...d.prog.map(
          p =>
            [
              p.name,
              () => {
                ubah(x => {
                  x.prog.find(y => y.id === p.id)?.items.push(item);
                });
                toast(t('Ditambahkan ke {nama}', { nama: p.name }));
              },
            ] as [string, () => void],
        ),
        [
          t('Buat program baru'),
          () => {
            toast(t('Ditambahkan ke {nama}', { nama: programBaru(null, [item]).name }));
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
          <>
            <PilihBahasa />
            <div className={salah ? 'lbl salah' : 'lbl'} id="label" role="status">
              <i>
                <Ico n={salah ? 'hapus' : 'cek'} />
              </i>
              {t(salah ? 'Contoh salah' : 'Contoh benar')}
            </div>
          </>
        }
        atas={
          <>
            <button className="rd" type="button" aria-label={t('Kembali')} onClick={kembali}>
              <Ico n="balik" />
            </button>
            <button
              className="rd fav"
              type="button"
              aria-label={t('Favorit')}
              aria-pressed={fav}
              onClick={() => {
                ubah(x => {
                  x.fav = fav ? x.fav.filter(i => i !== e.id) : [...x.fav, e.id];
                });
                toast(t(fav ? 'Dihapus dari favorit' : 'Disimpan ke favorit'));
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
          <div className="seg" role="group" aria-label={t('Pilih contoh gerakan')}>
            <button type="button" aria-pressed={!salah} onClick={() => mode(false)}>
              <Ico n="cek" />
              {t('Cara benar')}
            </button>
            <button type="button" aria-pressed={salah} onClick={() => mode(true)}>
              <Ico n="hapus" />
              {t('Cara salah')}
            </button>
          </div>
          <p>
            {salah ? (
              <>
                {t('Ini yang sering keliru. Bagian')} <b className="m">{t('merah')}</b>{' '}
                {t('di model adalah letak salahnya.')}
              </>
            ) : titik ? (
              <>
                {t('Bagian')} <b className="h">{t('hijau')}</b> {t('di model adalah posisi yang benar.')}
              </>
            ) : (
              t('Tiru gerakan modelnya, sambil perhatikan {n} hal ini. Ketuk untuk melihat letaknya.', {
                n: e.x.length,
              })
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
                      <b>{sebut(nama)}</b>
                      {titik === id && (
                        <span className="fix">
                          <b>{t('Perbaiki:')}</b> {perbaiki(nama)}
                        </span>
                      )}
                    </>
                  ) : (
                    perbaiki(nama)
                  )}
                </span>
              </button>
            ))}
          </div>
        </div>
        <button className="pri big wide" type="button" onClick={tambah}>
          <Ico n="tambah" />
          {t('Tambah ke program')}
        </button>
        <div className="tags">
          <span>{t(R[e.r][0])}</span>
          <span>{t(ALAT[e.a])}</span>
          {last && <span>{t('Terakhir {hasil}', { hasil: last })}</span>}
        </div>
        <div>
          <h2 className="sh">{t('Otot yang dilatih')}</h2>
          <div className="mus">
            {e.m.map(([o, v], i) => (
              <button
                key={o}
                type="button"
                aria-pressed={!otot || otot === i + 1}
                onClick={() => sorot(i + 1)}
              >
                <span>{t(OTOT[o])}</span>
                <span>
                  <i style={{ width: v * 100 + '%' }} />
                </span>
              </button>
            ))}
          </div>
          <p className="mut">
            {t('Makin panjang garisnya, makin besar kerjanya. Ketuk untuk melihat letak ototnya.')}
          </p>
        </div>
        <div className="box">
          {g ? (
            <>
              <h2>{t('Atur alatnya dulu')}</h2>
              <ul style={{ margin: '12px 0 22px' }}>
                {g[0].map(x => (
                  <li key={x}>{t(x)}</li>
                ))}
              </ul>
              <h2>{t('Cara melakukannya')}</h2>
              <ol style={{ marginTop: 12 }}>
                {g[1].map(x => (
                  <li key={x}>{t(x)}</li>
                ))}
              </ol>
            </>
          ) : (
            <>
              <h2>{t('Baru pertama coba?')}</h2>
              <ul style={{ marginTop: 12 }}>
                {e.u === 'rep' ? (
                  <>
                    <li>{t('Mulai tanpa beban atau dengan beban paling ringan.')}</li>
                    <li>{t('Akhiri set saat kamu masih sanggup 2–3 repetisi lagi.')}</li>
                  </>
                ) : (
                  <li>{t('Mulai dari durasi pendek, lalu tambah sedikit demi sedikit.')}</li>
                )}
                <li>{t('Minta trainer mengecek gerakanmu.')}</li>
              </ul>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
