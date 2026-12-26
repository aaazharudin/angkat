'use client';
import { kata, useT } from '@/lib/bahasa';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { UNIT } from '@/lib/data';
import { by } from '@/lib/katalog';
import { ubah, ubahBisaUrung, useData, useSiap, type Program } from '@/lib/toko';
import { Ico } from './Ico';
import { Pic } from './Kartu';
import { Memuat, mulaiMuat } from './Pemuat';
import { useMulai } from './useMulai';

export default function UbahProgram() {
  const t = useT(),
    id = useSearchParams().get('id'),
    { prog } = useData(),
    siap = useSiap(),
    router = useRouter(),
    mulai = useMulai(),
    p = prog.find(p => p.id === id);
  if (!siap) return <Memuat />;
  if (!p)
    return (
      <div className="wait">
        <h1>{t('Program ini tidak ada')}</h1>
        <p style={{ margin: '16px 0' }}>
          <Link className="btn pri" href="/program">
            {t('Lihat programmu')}
          </Link>
        </p>
      </div>
    );
  const edit = (fn: (p: Program) => void) => ubah(d => fn(d.prog.find(x => x.id === id)!));
  const angka = (i: number, k: 'set' | 'n', v: string, maks: number) => {
    const n = parseInt(v);
    if (n > 0)
      edit(p => {
        p.items[i][k] = Math.min(n, maks);
      });
  };
  return (
    <div className="wait" style={{ display: 'grid', gap: 18, maxWidth: 720, margin: 'auto' }}>
      <div className="row" style={{ flexWrap: 'nowrap' }}>
        <Link className="btn rd" href="/program" aria-label={t('Kembali')}>
          <Ico n="balik" />
        </Link>
        <input
          id="nama"
          aria-label={t('Nama program')}
          value={p.name}
          onChange={e =>
            edit(p => {
              p.name = e.target.value;
            })
          }
          onBlur={() => {
            if (!p.name.trim())
              edit(p => {
                p.name = kata('Tanpa nama');
              });
          }}
          style={{ font: '700 26px var(--hd)' }}
        />
      </div>
      <div>
        {p.items.length ? (
          p.items.map((x, i) => {
            const e = by[x.id];
            return (
              e && (
                <div className="it" key={x.id + i}>
                  <Pic n={e.n} />
                  <div>
                    <Link href={'/latihan/' + e.id}>
                      <h3>{e.name}</h3>
                    </Link>
                    <div className="num">
                      <input
                        inputMode="numeric"
                        key={'s' + x.set}
                        defaultValue={x.set}
                        onBlur={v => {
                          angka(i, 'set', v.target.value, 20);
                          v.target.value = String(x.set);
                        }}
                        aria-label={t('Jumlah set')}
                      />
                      <span>×</span>
                      <input
                        inputMode="numeric"
                        key={'n' + x.n}
                        defaultValue={x.n}
                        onBlur={v => {
                          angka(i, 'n', v.target.value, 999);
                          v.target.value = String(x.n);
                        }}
                        aria-label={t('Jumlah ' + UNIT[e.u])}
                      />
                      <span>{t(e.u === 'rep' ? 'rep' : UNIT[e.u])}</span>
                    </div>
                  </div>
                  <div style={{ display: 'grid', gap: 6 }}>
                    {i > 0 && (
                      <button
                        className="rd"
                        type="button"
                        aria-label={t('Naikkan {nama}', { nama: e.name })}
                        onClick={() =>
                          edit(p => {
                            [p.items[i - 1], p.items[i]] = [p.items[i], p.items[i - 1]];
                          })
                        }
                      >
                        <Ico n="naik" />
                      </button>
                    )}
                    <button
                      className="rd"
                      type="button"
                      aria-label={t('Hapus {nama}', { nama: e.name })}
                      onClick={() =>
                        ubahBisaUrung(t('Gerakan dihapus'), d => {
                          d.prog.find(y => y.id === id)!.items.splice(i, 1);
                        })
                      }
                    >
                      <Ico n="hapus" />
                    </button>
                  </div>
                </div>
              )
            );
          })
        ) : (
          <p className="box">
            {t(
              'Program ini masih kosong. Tekan "Tambah gerakan", buka gerakan yang kamu mau, lalu tekan "Tambah ke program".',
            )}
          </p>
        )}
      </div>
      {p.items.length > 0 && (
        <button className="pri big" type="button" onClick={() => mulai(p.name, p.items)}>
          {t('Mulai latihan')}
        </button>
      )}
      <div className="row">
        <Link className="btn" style={{ flex: 1 }} href="/latihan">
          <Ico n="tambah" />
          {t('Tambah gerakan')}
        </Link>
        <button
          type="button"
          onClick={() => {
            mulaiMuat('/program');
            router.replace('/program');
            ubahBisaUrung(t('Program dihapus'), d => {
              d.prog = d.prog.filter(x => x.id !== id);
            });
          }}
        >
          {t('Hapus program')}
        </button>
      </div>
    </div>
  );
}
