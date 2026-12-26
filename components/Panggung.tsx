'use client';
import { desimal, kata, useT } from '@/lib/bahasa';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import type { ExercisePlayer } from '@/lib/player';
import alat from '@/data/alat.json';
import type { Gerakan } from '@/lib/data';
import { ubah, useData } from '@/lib/toko';
import { Ico } from './Ico';
import { Gambar } from './Gambar';

/* Satu pemutar untuk seluruh aplikasi. Kanvasnya dipindah ke layar yang membutuhkan,
   dan three.js baru diunduh saat model pertama dibuka. */
let pemutar: Promise<ExercisePlayer> | null = null,
  kanvas: HTMLCanvasElement,
  tiapFrame: ((f: number) => void) | null = null;
const ambil = () =>
  (pemutar ??= import('@/lib/player')
    .then(({ ExercisePlayer }) => {
      const p = new ExercisePlayer(kanvas, { data: '/data', onFrame: f => tiapFrame?.(f) });
      p.library.meta = { gear: alat, sh: {} };
      p.setColors('#ff6a0a', null);
      return p;
    })
    .catch(x => {
      pemutar = null;
      throw x;
    }));

type Props = {
  e: Gerakan;
  atas: ReactNode;
  main: boolean;
  setMain: (v: boolean) => void;
  titik?: string | null;
  salah?: boolean;
  otot?: number;
  label?: ReactNode;
};
export default function Panggung({
  e,
  atas,
  main,
  setMain,
  titik = null,
  salah = false,
  otot = 0,
  label,
}: Props) {
  const t = useT(),
    { sex, pelan } = useData(),
    wadah = useRef<HTMLDivElement>(null),
    geser = useRef<HTMLInputElement>(null);
  const [pl, setPl] = useState<ExercisePlayer | null>(null),
    [pesan, setPesan] = useState(''),
    [gagal, setGagal] = useState(false),
    [coba, setCoba] = useState(0);

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) setMain(false);
  }, [setMain]);
  useEffect(() => {
    let batal = false,
      p: ExercisePlayer | null = null;
    kanvas ??= document.createElement('canvas');
    kanvas.style.visibility = 'hidden';
    wadah.current!.append(kanvas);
    setPl(null);
    setGagal(false);
    setPesan(kata('Menyiapkan model 3D…'));
    (async () => {
      try {
        p = await ambil();
        if (batal) return;
        tiapFrame = f => {
          if (geser.current && p!.frames > 1) geser.current.value = String((f / (p!.frames - 1)) * 100);
        };
        p.library.onBytes = n => {
          if (!batal) setPesan(`${kata('Menyiapkan model 3D…')} ${desimal((n / 1e6).toFixed(1))} MB`);
        };
        p.library.meta!.sh[e.id] = e.sh;
        if (
          !(await p.load(
            e.id,
            sex,
            e.m.map(m => m[1]),
          )) ||
          batal
        )
          return;
        kanvas.style.visibility = '';
        setPesan('');
        setPl(p);
      } catch (x) {
        if (!batal) {
          console.warn(x);
          setPesan(kata('Model 3D belum bisa dimuat. Cek koneksimu.'));
          setGagal(true);
        }
      }
    })();
    return () => {
      batal = true;
      tiapFrame = null;
      p?.pause();
      p?.request?.abort();
      kanvas.remove();
    };
  }, [e, sex, coba]);
  useEffect(() => {
    if (main) pl?.play();
    else pl?.pause();
  }, [pl, main]);
  useEffect(() => {
    if (pl) pl.speed = pelan ? 0.5 : 1;
  }, [pl, pelan]);
  useEffect(() => {
    const x = e.x.find(x => x[0] === titik);
    pl?.compare(x ? { id: x[0], region: x[1] } : null, salah);
  }, [pl, e, titik, salah]);
  useEffect(() => {
    pl?.select(otot);
  }, [pl, otot]);

  return (
    <div className="stage" id="stage" data-siap={pl ? '' : undefined}>
      <div className="kanvas" ref={wadah} />
      {!pl && <Gambar n={e.n} />}
      <div className="top">
        {atas}
        <button
          className="rd"
          type="button"
          aria-label={t(sex === 'male' ? 'Ganti ke model perempuan' : 'Ganti ke model laki-laki')}
          onClick={() =>
            ubah(d => {
              d.sex = sex === 'male' ? 'female' : 'male';
            })
          }
        >
          <Ico n="orang" />
        </button>
      </div>
      {label}
      <div id="muat" role="status" hidden={!pesan}>
        {!gagal && <i className="putar" />}
        {pesan}
        {gagal && (
          <button type="button" onClick={() => setCoba(coba + 1)}>
            {t('Coba lagi')}
          </button>
        )}
      </div>
      <div className="ctl">
        <button
          className="rd"
          type="button"
          aria-label={t(main ? 'Jeda' : 'Putar')}
          onClick={() => setMain(!main)}
        >
          <Ico n={main ? 'jeda' : 'main'} />
        </button>
        <input
          ref={geser}
          type="range"
          min="0"
          max="100"
          defaultValue="0"
          aria-label={t('Posisi gerakan')}
          onInput={v => {
            setMain(false);
            pl?.pause();
            if (pl?.frames) pl.seek((+v.currentTarget.value / 100) * (pl.frames - 1));
          }}
        />
        <button
          className="txt"
          type="button"
          aria-pressed={pelan}
          onClick={() =>
            ubah(d => {
              d.pelan = !d.pelan;
            })
          }
        >
          {t('Pelan')}
        </button>
      </div>
    </div>
  );
}
