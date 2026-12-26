'use client';
import { namaProgram, useT } from '@/lib/bahasa';
import Link from 'next/link';
import { useRef } from 'react';
import { by } from '@/lib/katalog';
import {
  bacaCadangan,
  fmt,
  jumlahSet,
  minggu,
  senin,
  teksCadangan,
  tgl,
  ubahBisaUrung,
  useData,
  useSiap,
} from '@/lib/toko';
import { tanya, toast } from '@/lib/ui';
import { Pic } from './Kartu';
import ProgresGerakan from './ProgresGerakan';

export default function Riwayat() {
  const t = useT(),
    d = useData(),
    siap = useSiap(),
    h = d.hist,
    isian = useRef<HTMLTextAreaElement>(null);
  if (!siap) return <h1 className="wait">{t('Progresmu')}</h1>;
  const total = (m: number) => minggu(d, m).reduce((a, x) => a + jumlahSet(x), 0),
    batang = [7, 6, 5, 4, 3, 2, 1, 0].map(m => ({ t: new Date(senin(m)), n: total(m) })),
    maks = Math.max(1, ...batang.map(b => b.n));
  const salin = async () => {
    const isi = teksCadangan();
    try {
      await navigator.clipboard.writeText(isi);
      toast(t('Cadangan tersalin. Tempel dan simpan di tempat aman.'));
    } catch {
      tanya(
        t('Salin cadangan'),
        <textarea rows={6} readOnly aria-label={t('Cadangan')} value={isi} />,
        [],
        t('Tutup'),
      );
    }
  };
  const pulihkan = () =>
    tanya(
      t('Pulihkan cadangan'),
      <>
        <p style={{ marginBottom: 10 }}>
          {t('Tempel teks cadanganmu di sini. Program, favorit, dan riwayat yang ada sekarang akan diganti.')}
        </p>
        <textarea ref={isian} rows={6} aria-label={t('Cadangan')} />
      </>,
      [
        [
          t('Pulihkan'),
          () => {
            try {
              const c = bacaCadangan(isian.current!.value, id => !!by[id]);
              ubahBisaUrung(t('Cadangan dipulihkan'), d => {
                Object.assign(d, c);
              });
            } catch {
              return t('Teks cadangannya tidak lengkap. Salin ulang semuanya, lalu tempel lagi.');
            }
          },
        ],
      ],
    );
  return (
    <>
      <h1 className="wait" style={{ marginBottom: 20 }}>
        {t('Progresmu')}
      </h1>
      {h.length ? (
        <>
          <div className="stats">
            <div className="hi">
              <b>{minggu(d, 0).length}</b>
              {t('latihan minggu ini')}
            </div>
            <div>
              <b>{total(0)}</b>
              {t('set minggu ini')}
            </div>
            <div>
              <b>{h.length}</b>
              {t('total latihan')}
            </div>
          </div>
          <section>
            <h2 className="sh">{t('Set selesai per minggu')}</h2>
            <div className="box bars">
              {batang.map(b => (
                <div key={+b.t}>
                  <b>{b.n || ''}</b>
                  <i className={b.n ? 'has' : ''} style={{ height: (b.n / maks) * 100 }} />
                  {b.t.getDate()}/{b.t.getMonth() + 1}
                </div>
              ))}
            </div>
          </section>
          <ProgresGerakan />
          <section>
            <h2 className="sh">{t('Semua latihan')}</h2>
            {h.map((x, i) => (
              <details key={x.t}>
                <summary>
                  <strong>{namaProgram(x.name)}</strong>
                  <br />
                  <span className="mut">
                    {tgl(x.t)} ·{' '}
                    {t('{menit} menit · {set} set', {
                      menit: Math.max(1, Math.round(x.dur / 6e4)),
                      set: jumlahSet(x),
                    })}
                  </span>
                </summary>
                <div style={{ paddingTop: 14 }}>
                  {x.items.map(y => {
                    const e = by[y.id];
                    return (
                      e && (
                        <div className="it" key={y.id}>
                          <Pic n={e.n} />
                          <div>
                            <Link href={'/latihan/' + e.id} prefetch={false}>
                              <h3>{e.name}</h3>
                            </Link>
                            <p className="mut">{y.sets.map(z => fmt(z, e.u)).join(', ')}</p>
                          </div>
                        </div>
                      )
                    );
                  })}
                  <button
                    type="button"
                    onClick={() =>
                      ubahBisaUrung(t('Catatan dihapus'), d => {
                        d.hist.splice(i, 1);
                      })
                    }
                  >
                    {t('Hapus catatan ini')}
                  </button>
                </div>
              </details>
            ))}
          </section>
        </>
      ) : (
        <div className="empty">
          <div>
            <h2>{t('Progresmu mulai dari sini')}</h2>
            <p className="mut" style={{ fontSize: 16 }}>
              {t(
                'Selesaikan satu latihan. Beban dan repetisinya tersimpan, jadi lain kali kamu tahu harus mulai dari mana.',
              )}
            </p>
            <Link className="btn pri" href="/program">
              {t('Pilih program')}
            </Link>
          </div>
          <Pic n={by['pull-ups']!.n} />
        </div>
      )}
      <section className="box">
        <h2>{t('Mau ganti HP?')}</h2>
        <p className="mut" style={{ margin: '8px 0 16px' }}>
          {t(
            'Program dan riwayatmu hanya tersimpan di browser ini. Salin cadangannya, lalu pulihkan di HP baru supaya tidak hilang.',
          )}
        </p>
        <div className="row">
          <button type="button" onClick={salin}>
            {t('Salin cadangan')}
          </button>
          <button type="button" onClick={pulihkan}>
            {t('Pulihkan')}
          </button>
        </div>
      </section>
    </>
  );
}
