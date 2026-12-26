# PRD Angkat

Diperbarui 26 Desember 2026

Angkat adalah web app yang membantu pemula memakai alat gym dengan benar. Versi 1 berjalan tanpa login dan diuji ke 5–10 member di satu gym sebelum akun dan mode trainer dibuat.

## 1. Masalah dan pengguna

| Pengguna             | Masalah                                                | Yang dibantu Angkat                                                       |
| -------------------- | ------------------------------------------------------ | ------------------------------------------------------------------------- |
| **Member pemula**    | Bingung memakai alat, takut salah gerak, malu bertanya | Melihat cara benar dan salah dalam 3D, lengkap dengan cara memperbaikinya |
| **Member rutin**     | Lupa beban latihan sebelumnya                          | Mencatat set dan beban, melihat progres mingguan                          |
| **Personal trainer** | Mengulang penjelasan yang sama ke banyak member        | Memberi satu link per gerakan. Mode trainer menyusul di versi 3           |

## 2. Ukuran keberhasilan uji coba

Angka di bawah adalah usulan awal. Sepakati dulu sebelum uji coba dimulai.

- 7 dari 10 member menemukan cara benar dan salah satu alat dalam 1 menit tanpa dibantu.
- 5 dari 10 member menyelesaikan minimal 2 latihan di minggu pertama.
- Trainer tidak menemukan penjelasan gerakan yang keliru pada 20 gerakan yang paling sering diajarkan.

Versi 1 belum mengirim data pemakaian ke mana pun, jadi hasilnya dikumpulkan lewat pengamatan dan tanya jawab.

## 3. Fitur per versi

| Fitur                                           | V1: uji coba | V2: seluruh gym | V3: akun dan trainer |
| ----------------------------------------------- | :----------: | :-------------: | :------------------: |
| 680 gerakan 3D, cari dan saring                 |      Ya      |       Ya        |          Ya          |
| Cara benar, cara salah, dan perbaikannya        |      Ya      |       Ya        |          Ya          |
| Program siap pakai dan program sendiri          |      Ya      |       Ya        |          Ya          |
| Catat set, beban, dan waktu istirahat           |      Ya      |       Ya        |          Ya          |
| Progres mingguan dan cadangan manual            |      Ya      |       Ya        |          Ya          |
| Bisa dipasang di layar utama HP                 |      Ya      |       Ya        |          Ya          |
| Halaman per gerakan untuk Google                |      Ya      |       Ya        |          Ya          |
| QR di tiap alat (halaman cetak `/qr` sudah ada) |              |       Ya        |          Ya          |
| Panduan tertulis untuk semua alat di gym        |    7 alat    |       Ya        |          Ya          |
| Login dan sinkron antar-HP                      |              |                 |          Ya          |
| Trainer mengirim program dan memantau member    |              |                 |          Ya          |

Tidak termasuk: pembayaran, catatan makanan, chat, dan aplikasi Play Store atau App Store.

## 4. Kebutuhan versi 1

### Beranda

- Member baru melihat ajakan mulai latihan pertama. Member lama melihat latihan terakhirnya.
- Latihan yang belum selesai bisa dilanjutkan.
- Ada contoh benar dan salah untuk 6 gerakan umum.

### Halaman gerakan

- Tombol **Cara benar** dan **Cara salah** terlihat tanpa menggulir di HP.
- Setiap kesalahan punya nama dan cara memperbaikinya.
- Letak salah ditandai merah di model, posisi benar ditandai hijau.
- Tiap gerakan punya alamat, judul, dan deskripsi sendiri.

### Program dan latihan

- Program bisa dibuat, diubah, diurutkan, dan dihapus. Penghapusan bisa diurungkan.
- Beban dari latihan sebelumnya terisi otomatis.
- Latihan yang berjalan tidak hilang saat halaman dimuat ulang.
- Hanya set yang selesai yang masuk riwayat, dan jumlahnya harus angka minimal 1.
- HP berbunyi atau bergetar saat istirahat selesai. Timer tetap berjalan saat halaman dimuat ulang.
- Gerakan bisa diganti di tengah latihan kalau alatnya dipakai. Set yang sudah selesai tidak hilang.
- Member melihat perubahan beban tiap gerakan.

### Semua layar

- Tidak ada geser ke samping di layar selebar 360 px.
- Bahasa bisa diganti antara Indonesia dan Inggris. Pilihannya diingat di browser.
- Setiap kali member menunggu, ada tanda sedang dimuat: saat aplikasi dibuka, pindah halaman, serta memuat gambar dan model 3D. Kalau model gagal dimuat, ada tombol coba lagi.
- Tombol minimal 44 px dan bisa dipakai dengan keyboard.
- Animasi tidak berputar otomatis kalau HP memakai setelan kurangi gerakan.

## 5. Teknologi dan data

| Bagian         | Pilihan                                                                  |
| -------------- | ------------------------------------------------------------------------ |
| Web            | Next.js (App Router), React, TypeScript                                  |
| Hosting        | File statis di folder `out/`, bisa di Vercel atau Cloudflare Pages       |
| Model 3D       | Three.js dengan pemutar TalktoFit, baru diunduh saat satu gerakan dibuka |
| Penyimpanan V1 | Browser masing-masing member                                             |
| Penyimpanan V3 | Supabase                                                                 |

- Versi 1 tidak mengumpulkan data pribadi.
- Versi 3 menyimpan data latihan member, jadi butuh persetujuan member dan aturan akses: member hanya melihat datanya sendiri, trainer hanya melihat member yang menyetujuinya.
- Kredit dan lisensi MIT TalktoFit 3D Exercises dan gym3d harus tetap ada di aplikasi.

## 6. Tahapan

1. **Cek isi.** Trainer memeriksa 20 gerakan yang paling sering diajarkan. Lanjut kalau semua koreksi sudah masuk.
2. **Uji coba V1.** 5–10 member memakainya selama 2 minggu. Lanjut kalau ukuran keberhasilan tercapai.
3. **V2.** Pasang domain dan QR, lalu buka untuk seluruh member.
4. **V3.** Tambah akun, Supabase, dan mode trainer.

## 7. Risiko

| Risiko                                            | Penanganan                                                                                               |
| ------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| Penjelasan gerakan keliru dan member cedera       | 138 kalimat perbaikan ditulis dengan bantuan AI dan **belum diperiksa trainer**. Selesaikan tahap 1 dulu |
| Riwayat hilang saat member menghapus data browser | Cadangan manual di V1, akun di V3                                                                        |
| Model lambat di HP lama atau sinyal lemah         | Model yang pernah dibuka disimpan di HP. Uji di 2–3 HP member                                            |
| Alat di gym berbeda dari model                    | Utamakan alat yang memang ada saat membuat QR                                                            |

## 8. Pertanyaan terbuka

- [ ] Alat apa saja yang ada di gym?
- [ ] Apakah nama "Angkat" dipakai seterusnya, atau memakai nama gym?
- [ ] Domain apa yang dipakai?
- [ ] Siapa saja 5–10 member untuk uji coba?
