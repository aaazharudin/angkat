import type { Metadata } from 'next';
import Link from 'next/link';
import { Hero, Pekan, Ubin } from '@/components/Beranda';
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
        <h2>Gerakanmu sudah benar?</h2>
        <p className="mut" style={{ margin: '6px 0 16px', fontSize: 16 }}>
          Pilih gerakan, lalu bandingkan cara benar dan cara salahnya.
        </p>
        <div className="scroll" tabIndex={0} role="group" aria-label="Contoh benar dan salah">
          {CONTOH.map(([id, n]) => (
            <Link className="vs" key={id} href={`/latihan/${id}#salah`} prefetch={false}>
              <span className="duo">
                <span>
                  <img src={`/gambar/b-${id}.webp`} alt="" loading="lazy" />
                  <em>
                    <Ico n="cek" />
                    Benar
                  </em>
                </span>
                <span className="s">
                  <img src={`/gambar/s-${id}.webp`} alt="" loading="lazy" />
                  <em>
                    <Ico n="hapus" />
                    Salah
                  </em>
                </span>
              </span>
              <span className="in">
                <b>{n}</b>
                {by[id]!.x[0][2]}
              </span>
            </Link>
          ))}
        </div>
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
          <h2>Tinggal ikuti programnya</h2>
        </div>
        <Paket daftar={paketSiap} />
      </section>
      <footer className="foot">
        <p>
          Untuk trainer:{' '}
          <Link href="/qr" prefetch={false}>
            cetak QR untuk ditempel di alat
          </Link>
          .
        </p>
        <p>
          Langsung berhenti kalau dada nyeri, napas sesak tidak wajar, pusing, atau ada nyeri tajam. Punya
          cedera, penyakit jantung, atau sedang hamil? Tanya dokter dulu sebelum mulai. Jumlah set dan
          repetisi di sini hanya patokan awal, jadi sesuaikan bersama trainermu.
        </p>
        <p>
          Gerakan dan pemutar 3D:{' '}
          <a href="https://github.com/cihataykas/talktofit-3d-exercises">TalktoFit 3D Exercises</a> © 2026
          Mustafa Cihat Aykaş (<a href="/lisensi/talktofit-3d-exercises.txt">lisensi MIT</a>). Alat gym:{' '}
          <a href="https://github.com/devteamdrew/gym3d">gym3d</a> © 2026 devteamdrew (
          <a href="/lisensi/gym3d.txt">lisensi MIT</a>). Dikemas ulang untuk aplikasi ini.
        </p>
      </footer>
    </>
  );
}
