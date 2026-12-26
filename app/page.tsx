import T from '@/components/T';
import Geser from '@/components/Geser';
import { SALAH_EN } from '@/lib/perbaikan-en';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Hero, Pekan, Ubin } from '@/components/Beranda';
import Foto from '@/components/Foto';
import { Ico } from '@/components/Ico';
import Paket from '@/components/Paket';
import { CONTOH, R } from '@/lib/data';
import { by, L } from '@/lib/katalog';
import { paketSiap } from '@/lib/paket';

export const metadata: Metadata = { alternates: { canonical: '/' } };
export default function Beranda() {
  return (
    <>
      <Hero pertama={paketSiap[0]} />
      <section>
        <h2>
          <T k="Gerakanmu sudah benar?" />
        </h2>
        <p className="mut" style={{ margin: '6px 0 16px', fontSize: 16 }}>
          <T k="Pilih gerakan, lalu bandingkan cara benar dan cara salahnya." />
        </p>
        <Geser label="Contoh benar dan salah">
          {CONTOH.map(([id, n]) => (
            <Link className="vs" key={id} href={`/latihan/${id}#salah`} prefetch={false}>
              <span className="duo">
                <span>
                  <Foto src={`/gambar/b-${id}.webp`} />
                  <em>
                    <Ico n="cek" />
                    <T k="Benar" />
                  </em>
                </span>
                <span className="s">
                  <Foto src={`/gambar/s-${id}.webp`} />
                  <em>
                    <Ico n="hapus" />
                    <T k="Salah" />
                  </em>
                </span>
              </span>
              <span className="in">
                <b>{n}</b>
                <T k={by[id]!.x[0][2]} en={SALAH_EN[by[id]!.x[0][2]]?.[0]} />
              </span>
            </Link>
          ))}
        </Geser>
      </section>
      <section>
        <Pekan />
      </section>
      <section>
        <Ubin
          daftar={Object.entries(R).map(([k, [nama, g]]) => ({
            k,
            nama,
            n: by[g]!.n,
            jumlah: L.filter(e => e.r === k).length,
          }))}
        />
      </section>
      <section>
        <div className="sh">
          <h2>
            <T k="Tinggal ikuti programnya" />
          </h2>
        </div>
        <Paket daftar={paketSiap} />
      </section>
      <footer className="foot">
        <p>
          <T k="Untuk trainer:" />{' '}
          <Link href="/qr" prefetch={false}>
            <T k="cetak QR untuk ditempel di alat" />
          </Link>
          .
        </p>
        <p>
          <T k="Langsung berhenti kalau dada nyeri, napas sesak tidak wajar, pusing, atau ada nyeri tajam. Punya cedera, penyakit jantung, atau sedang hamil? Tanya dokter dulu sebelum mulai. Jumlah set dan repetisi di sini hanya patokan awal, jadi sesuaikan bersama trainermu." />
        </p>
        <p>
          <T k="Gerakan dan pemutar 3D:" />{' '}
          <a href="https://github.com/cihataykas/talktofit-3d-exercises">TalktoFit 3D Exercises</a> © 2026
          Mustafa Cihat Aykaş (
          <a href="/lisensi/talktofit-3d-exercises.txt">
            <T k="lisensi MIT" />
          </a>
          ). <T k="Alat gym:" /> <a href="https://github.com/devteamdrew/gym3d">gym3d</a> © 2026 devteamdrew (
          <a href="/lisensi/gym3d.txt">
            <T k="lisensi MIT" />
          </a>
          ). <T k="Dikemas ulang untuk aplikasi ini." />
        </p>
      </footer>
    </>
  );
}
