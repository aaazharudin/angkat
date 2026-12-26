<div align="center">

<img src="public/ikon-192.png" width="88" alt="Logo Angkat" />

# Angkat

### Nggak bingung lagi di gym.

Lihat cara **benar** dan **salah** 680 gerakan gym dalam 3D, ikuti program siap pakai, dan catat bebanmu tiap latihan.
Langsung dari browser HP, tanpa login.

![Next.js 16](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)
![React 19](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-000000?logo=threedotjs&logoColor=white)
![PWA](https://img.shields.io/badge/PWA-bisa_dipasang_di_HP-F97316)

</div>

<table>
  <tr>
    <td width="25%"><img src="docs/gambar/beranda.webp" alt="Beranda Angkat dengan tombol mulai latihan pertama" /></td>
    <td width="25%"><img src="docs/gambar/latihan.webp" alt="Daftar 680 gerakan dengan pencarian dan saringan" /></td>
    <td width="25%"><img src="docs/gambar/cara-benar.webp" alt="Contoh benar Barbell Squat dalam 3D" /></td>
    <td width="25%"><img src="docs/gambar/cara-salah.webp" alt="Contoh salah Barbell Squat, lutut ditandai merah" /></td>
  </tr>
  <tr>
    <td align="center"><b>Beranda</b></td>
    <td align="center"><b>Cari gerakan</b></td>
    <td align="center"><b>Cara benar</b></td>
    <td align="center"><b>Cara salah</b></td>
  </tr>
</table>

## Kenapa Angkat?

Hari pertama di gym sering begini: alatnya banyak, takut salah gerak, dan malu bertanya.

Kebanyakan panduan hanya menunjukkan cara yang benar. Angkat juga memperagakan **kesalahan yang sering terjadi**, menandai letaknya di badan, lalu memberi tahu cara memperbaikinya.

> **Lutut jatuh ke dalam** saat squat?
> Lututnya ditandai merah di model 3D. **Perbaiki:** arahkan lutut searah jari kaki.

## Yang bisa kamu lakukan

- **Bandingkan benar dan salah.** Setiap kesalahan punya nama, letak, dan cara memperbaikinya.
- **Lihat otot yang bekerja.** Ketuk nama ototnya untuk melihat letaknya di model.
- **Cari dari 680 gerakan.** Saring menurut bagian tubuh atau alat, dari dumbel sampai berat badan sendiri.
- **Langsung mulai.** Ada 6 program siap pakai, termasuk untuk pemula dan latihan di rumah. Kamu juga bisa membuat program sendiri.
- **Catat set dan beban.** Beban dari latihan sebelumnya terisi otomatis, jadi kamu tidak perlu mengingatnya.
- **Istirahat tanpa melihat jam.** HP berbunyi atau bergetar saat waktunya lanjut.
- **Ganti gerakan saat alatnya dipakai.** Angkat menawarkan gerakan lain untuk otot yang sama.
- **Pantau progresmu.** Lihat perubahan beban tiap gerakan, riwayat latihan, dan berapa minggu beruntun targetmu tercapai.
- **Pilih bahasa.** Tekan ID atau EN di beranda dan halaman gerakan. Semua teks ikut berganti.
- **Pasang di layar utama HP.** Gerakan yang pernah dibuka bisa dilihat lagi tanpa internet.

**Datamu tetap milikmu.** Catatan latihan disimpan di browser HP-mu, tidak dikirim ke server.

## Untuk pemilik gym dan trainer

- **QR di tiap alat.** Cetak dari halaman `/qr`, lalu tempel di alatnya. Member tinggal scan untuk melihat cara memakainya.
- **Satu link per gerakan.** Trainer bisa mengirim contohnya tanpa mengulang penjelasan yang sama.
- **Murah dipasang.** Hasilnya file statis, tanpa server atau database.

## Coba di komputermu

Butuh Node.js 20.9 atau lebih baru.

```bash
git clone https://github.com/aaazharudin/angkat.git
cd angkat
npm install
npm run dev
```

Buka <http://localhost:3200>.

## Status dan rencana

Angkat masih versi 1 dan sedang disiapkan untuk uji coba di satu gym.

- [x] 680 gerakan 3D, program latihan, dan catatan beban
- [x] Halaman cetak QR alat
- [ ] Pemeriksaan isi oleh trainer
- [ ] Uji coba bersama 5–10 member
- [ ] Panduan tertulis untuk semua alat di gym (sekarang 7 alat)
- [ ] Akun, sinkron antar-HP, dan mode trainer

Rencana lengkapnya ada di [docs/PRD.md](docs/PRD.md).

> [!IMPORTANT]
> Kalimat perbaikan gerakan ditulis dengan bantuan AI dan belum diperiksa trainer. Pakai sebagai panduan awal, mulai dari beban ringan, dan tanyakan ke trainer kalau ragu. Hentikan latihan kalau terasa sakit.

## Untuk developer

<details>
<summary><b>Perintah</b></summary>

| Perintah            | Fungsi                                     |
| ------------------- | ------------------------------------------ |
| `npm run dev`       | Menjalankan di komputer sendiri            |
| `npm run build`     | Membuat versi siap online di folder `out/` |
| `npm run typecheck` | Memeriksa kesalahan TypeScript             |
| `npm run format`    | Merapikan kode                             |

</details>

<details>
<summary><b>Susunan folder</b></summary>

```
app/                 Halaman: /, /latihan, /latihan/[id], /program, /program/ubah, /sesi, /riwayat, /qr
components/          Bagian tampilan
lib/data.ts          Teks tetap: bagian tubuh, alat, program siap pakai, panduan alat
lib/perbaikan.ts     Cara memperbaiki tiap kesalahan gerakan
lib/katalog.ts       Daftar dan pencarian 680 gerakan
components/Pemuat.tsx Tanda sedang dimuat: layar pembuka, garis pindah halaman
lib/toko.ts          Data member, disimpan di browser
lib/en.ts            Terjemahan Inggris untuk teks aplikasi
lib/perbaikan-en.ts  Terjemahan Inggris untuk kesalahan gerakan dan perbaikannya
lib/tanda.ts         Bunyi, getar, dan layar tetap menyala
lib/player/          Pemutar 3D
data/                Katalog gerakan
public/data/         Model dan animasi 3D (sekitar 60 MB)
public/gambar/       Gambar gerakan
public/sw.js         Penyimpanan di HP supaya bisa dibuka lagi tanpa internet
docs/PRD.md          Rencana produk
docs/gambar/         Tangkapan layar untuk README
```

</details>

<details>
<summary><b>Yang sering diubah</b></summary>

- **Kalimat perbaikan gerakan:** `lib/perbaikan.ts`, satu baris per kesalahan dengan format `nama kesalahan|cara memperbaiki`. Bagian kiri harus sama dengan nama di `data/katalog.json`.
- **Program siap pakai dan panduan alat:** `lib/data.ts`.
- **Bahasa Inggris:** kalau teks Indonesia diubah, ubah juga pasangannya di `lib/en.ts` atau `lib/perbaikan-en.ts`. Teks yang belum punya pasangan tetap tampil dalam bahasa Indonesia.
- **Warna dan ukuran:** baris `:root` di `app/globals.css`.
- **Isi `public/data` atau `public/gambar`:** naikkan `VERSI` di `public/sw.js`, supaya HP member mengambil file yang baru.

</details>

<details>
<summary><b>Memasang online</b></summary>

1. Isi `NEXT_PUBLIC_SITE_URL` dengan alamat webnya. Contohnya ada di `.env.example`. Alamat ini dipakai untuk sitemap, Google, dan QR.
2. **Vercel:** hubungkan repo GitHub, setelan bawaannya sudah cocok.
   **Cloudflare Pages:** perintah build `npm run build`, folder hasil `out`.

</details>

<details>
<summary><b>Mencetak QR alat</b></summary>

Buka `/qr` di web yang **sudah online**, pilih alatnya, lalu cetak. QR yang dibuat di laptop mengarah ke localhost, jadi tidak bisa dibuka member. Alamat QR mengikuti `NEXT_PUBLIC_SITE_URL`, atau alamat web yang sedang dibuka kalau itu kosong.

</details>

## Kredit

Angkat berdiri di atas karya terbuka ini:

- Gerakan dan pemutar 3D: [TalktoFit 3D Exercises](https://github.com/cihataykas/talktofit-3d-exercises) © 2026 Mustafa Cihat Aykaş, [lisensi MIT](public/lisensi/talktofit-3d-exercises.txt).
- Alat gym: [gym3d](https://github.com/devteamdrew/gym3d) © 2026 devteamdrew, [lisensi MIT](public/lisensi/gym3d.txt).

File lisensi dan kredit di beranda harus tetap ada.
