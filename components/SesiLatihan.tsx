'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ALAT } from '@/lib/data';
import { by, gantiAlat } from '@/lib/katalog';
import { layarNyala, siapkanBunyi } from '@/lib/tanda';
import {
  angka,
  gantiGerakan,
  rapikan,
  selesaikanSet,
  selesaiSesi,
  terakhir,
  ubah,
  useData,
  useSiap,
  type ItemSesi,
} from '@/lib/toko';
import { tanya, toast } from '@/lib/ui';
import { Ico } from './Ico';
import Istirahat, { mulaiIstirahat } from './Istirahat';
import Panggung from './Panggung';
import { Memuat, mulaiMuat } from './Pemuat';

function Langkah({
  id,
  nama,
  nilai,
  naik,
  min,
  onUbah,
}: {
  id: string;
  nama: string;
  nilai: string | number;
  naik: number;
  min: number;
  onUbah: (v: string) => void;
}) {
  const geser = (d: number) =>
    onUbah(String(Math.round(Math.max(min, angka(nilai) + d) * 100) / 100).replace('.', ','));
  return (
    <div className="step">
      <button type="button" aria-label={'Kurangi ' + nama} onClick={() => geser(-naik)}>
        <Ico n="kurang" />
      </button>
      <div>
        <label htmlFor={id}>{nama}</label>
        <input
          id={id}
          inputMode={min ? 'numeric' : 'decimal'}
          value={nilai}
          placeholder="0"
          onChange={e => onUbah(rapikan(e.target.value, !min))}
        />
      </div>
      <button type="button" aria-label={'Tambah ' + nama} onClick={() => geser(naik)}>
        <Ico n="tambah" />
      </button>
    </div>
  );
}

export default function SesiLatihan() {
  const d = useData(),
    siap = useSiap(),
    router = useRouter(),
    [main, setMain] = useState(true),
    [keluar, setKeluar] = useState(false),
    s = d.ses;
  useEffect(() => {
    scrollTo(0, 0);
  }, [s?.i]);
  const berjalan = !!s;
  useEffect(() => {
    if (berjalan) return layarNyala();
  }, [berjalan, s?.i, s?.akhir]);
  if (!siap || keluar) return <Memuat />;
  const x = s?.items[s.i],
    e = x && by[x.id];
  if (!s || !x || !e)
    return (
      <div className="wait">
        <h1>Belum ada latihan berjalan</h1>
        <p style={{ margin: '12px 0 20px' }}>Pilih program, lalu tekan Mulai.</p>
        <Link className="btn pri big" href="/program">
          Pilih program
        </Link>
      </div>
    );

  const edit = (fn: (x: ItemSesi) => void) => ubah(d => fn(d.ses!.items[d.ses!.i]));
  const semua = x.sets.every(z => z.ok),
    akhir = s.i === s.items.length - 1,
    last = terakhir(d, e);
  let k = x.k ?? x.sets.findIndex(z => !z.ok);
  if (k < 0 || !x.sets[k]) k = x.sets.length - 1;
  const z = x.sets[k],
    [satuan, naik] =
      e.u === 'rep'
        ? (['Repetisi', 1] as const)
        : e.u === 'dtk'
          ? (['Detik', 5] as const)
          : (['Menit', 1] as const);
  const ke = (n: number) =>
    ubah(d => {
      d.ses!.i += n;
    });
  const tandai = () => {
    siapkanBunyi();
    if (!selesaikanSet(k)) return toast(`Isi jumlah ${satuan.toLowerCase()} dulu, minimal 1.`);
    // Set terakhir dari seluruh latihan tidak perlu istirahat lagi.
    if (s.items.flatMap(x => x.sets).filter(z => !z.ok).length > 1) mulaiIstirahat();
  };
  const pilih = (i: number) => {
    if (x.sets[i].ok) toast(`Set ${i + 1} dibuka lagi. Ubah, lalu selesaikan ulang.`);
    edit(x => {
      x.sets[i].ok = false;
      x.k = i;
    });
  };
  const lain = gantiAlat(e).filter(y => !s.items.some(x => x.id === y.id));
  const ganti = () =>
    tanya(
      'Alatnya dipakai?',
      'Pilih gerakan lain untuk otot yang sama. Programmu tidak berubah.',
      lain.map(y => [`${y.name} (${ALAT[y.a]})`, () => gantiGerakan(y, e.u)]),
    );
  const selesai = () => {
    const sisa = s.items.flatMap(x => x.sets).filter(z => !z.ok).length;
    const tutup = () => {
      setKeluar(true); // jangan sempat menampilkan "Belum ada latihan" sebelum pindah halaman
      mulaiMuat('/riwayat');
      router.push('/riwayat');
      toast(
        selesaiSesi() ? 'Kerja bagus! Latihanmu tersimpan.' : 'Latihan ditutup. Belum ada set yang dicatat.',
      );
    };
    if (sisa)
      tanya(
        'Sudahi latihan sekarang?',
        `Masih ada ${sisa} set yang belum selesai. Set itu tidak masuk riwayat.`,
        [['Sudahi latihan', tutup]],
        'Lanjut latihan',
      );
    else tutup();
  };
  return (
    <div className="det ses">
      <Panggung
        e={e}
        main={main}
        setMain={setMain}
        label={<Istirahat />}
        atas={
          <button className="rd" type="button" aria-label="Akhiri latihan" onClick={selesai}>
            <Ico n="hapus" />
          </button>
        }
      />
      <div className="side">
        <div className="info">
          <div className="dots" role="img" aria-label={`Gerakan ${s.i + 1} dari ${s.items.length}`}>
            {s.items.map((y, i) => (
              <i key={i} className={i === s.i ? 'on' : y.sets.every(z => z.ok) ? 'done' : ''} />
            ))}
          </div>
          <h1>{e.name}</h1>
          {last && <p className="mut">Terakhir {last}</p>}
          <div className="duatombol">
            <Link className="btn" href={'/latihan/' + e.id}>
              Cara benar & salah
            </Link>
            {!semua && lain.length > 0 && (
              <button type="button" onClick={ganti}>
                Ganti gerakan
              </button>
            )}
          </div>
        </div>
        <div className="sets">
          {x.sets.map((z, i) => (
            <button
              type="button"
              key={i}
              className={z.ok ? 'ok' : ''}
              aria-current={i === k || undefined}
              onClick={() => pilih(i)}
            >
              <span>
                Set {i + 1}
                {z.ok && <span className="visually-hidden"> selesai</span>}
              </span>
              <b>
                {angka(z.kg) ? z.kg + ' × ' : ''}
                {z.n}
              </b>
            </button>
          ))}
          <button
            className="add"
            type="button"
            aria-label="Tambah set"
            onClick={() =>
              edit(x => {
                const l = x.sets.at(-1)!;
                x.sets.push({ kg: l.kg, n: l.n });
                delete x.k;
              })
            }
          >
            <Ico n="tambah" />
          </button>
        </div>
        <div className="box">
          <Langkah
            id="in-kg"
            nama="Beban (kg)"
            nilai={z.kg}
            naik={2.5}
            min={0}
            onUbah={v =>
              edit(x => {
                x.sets[k].kg = v;
              })
            }
          />
          <Langkah
            id="in-n"
            nama={satuan}
            nilai={z.n}
            naik={naik}
            min={1}
            onUbah={v =>
              edit(x => {
                x.sets[k].n = v;
              })
            }
          />
        </div>
        <div className="aksi">
          {semua ? (
            akhir ? (
              <button className="pri big wide" type="button" onClick={selesai}>
                Selesai latihan
              </button>
            ) : (
              <button className="pri big wide" type="button" onClick={() => ke(1)}>
                Gerakan berikutnya
              </button>
            )
          ) : (
            <button className="pri big wide" type="button" onClick={tandai}>
              <Ico n="cek" />
              Selesaikan set {k + 1}
            </button>
          )}
        </div>
        <div className="row">
          {s.i > 0 && (
            <button style={{ flex: 1 }} type="button" onClick={() => ke(-1)}>
              Sebelumnya
            </button>
          )}
          {!akhir && !semua && (
            <button style={{ flex: 1 }} type="button" onClick={() => ke(1)}>
              Lewati gerakan
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
