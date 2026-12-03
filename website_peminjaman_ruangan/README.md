# RuangKampus — Sistem Peminjaman Ruangan Kampus
### Politeknik Negeri Media Kreatif (Polimedia Kampus Jakarta)

Aplikasi web interaktif dan prototipe sistem terintegrasi **"RuangKampus"** yang dibangun menggunakan semantic HTML5 bersih, Tailwind CSS, dan Vanilla JavaScript dengan transisi interaktif modern. Prototipe ini secara ketat mengimplementasikan arsitektur sistem, 2 aktor peran, dan **10 Use Cases (UC-01 s/d UC-10)** dengan alur persetujuan digital berjenjang 5 tahap (*5-Stage Sequential Approval Workflow*).

---

## 🎨 Palet Warna & Visual Identity
- **Primary Brand Palette**:
  - Deep Navy / Midnight Blue: `#0F2942` dan `#1E3A5F` (Sidebar, header navigasi, heading utama)
  - Electric Cyan / Sky Blue: `#00A8E8` dan `#0284C7` (CTA utama, tab aktif, sorotan interaktif)
  - Crisp Light Surfaces: `#F8FAFC` (Latar belakang), `#FFFFFF` (Kartu & modal kontainer), `#E2E8F0` (Border halus)
- **Warna Status Semantik**:
  - **Disetujui (Approved)**: Emerald Green (`#10B981` / `#059669`)
  - **Diproses / Menunggu (In Progress)**: Warm Amber (`#F59E0B` / `#D97706`)
  - **Ditolak / Tidak Tersedia (Rejected / Unavailable)**: Terracotta Red (`#EF4444` / `#DC2626`)
- **Transisi Halus**: *Hover lift card*, animasi *slide & fade* saat ganti halaman, *timeline step animations*, *modal/drawer slide-over*, dan notifikasi *toast*.

---

## 🏢 Inventaris Ruangan (Total 97 Ruangan)

### 1. Ruang Utama Kampus (7 Ruangan):
1. **Aula Gedung A lantai 3** (`AULA-A3` &bull; Kapasitas 450 orang &bull; Wisuda, seminar nasional, acara akbar)
2. **Pusgiwa lantai 2** (`PUSGIWA-2` &bull; Kapasitas 120 orang &bull; Rapat pleno, musyawarah ormawa, lokakarya)
3. **Pusgiwa lantai 3** (`PUSGIWA-3` &bull; Kapasitas 160 orang &bull; Lantai parquet kayu, latihan tari & teater mahasiswa)
4. **Hall** (`HALL-UTAMA` &bull; Kapasitas 280 orang &bull; Pameran karya seni, expo tugas akhir, display kreatif)
5. **Ruang teater** (`TEATER-KREATIF` &bull; Kapasitas 190 orang &bull; Bioskop mini bertingkat, Dolby Atmos, screening film)
6. **Lobi hotel** (`LOBI-HOTEL` &bull; Kapasitas 85 orang &bull; Lounge formal perhotelan, resepsi tamu kehormatan)
7. **Sport Center** (`SPORT-CENTER` &bull; Kapasitas 350 orang &bull; Lapangan futsal, basket, badminton indoor)

### 2. Ruang Kelas Gedung D (10 Lantai &bull; 90 Ruang Kelas):
- Dibuat secara programatik dari kode **1.1** sampai **10.9** (`Ruang Kelas Gedung D 1.1` hingga `Ruang Kelas Gedung D 10.9`):
  - Angka pertama: Nomor Lantai (**Lantai 1** s/d **Lantai 10**)
  - Angka kedua: Nomor Ruangan pada lantai tersebut (**Ruang 1** s/d **Ruang 9**)
- Dilengkapi fasilitas lengkap: AC Daikin ganda, proyektor Full HD, stopkontak per meja, whiteboard, dan Wi-Fi Eduroam.

---

## 👥 Aktor & 10 Use Cases (UC-01 s/d UC-10)

Sistem membedakan 2 Aktor Utama dengan menu navigasi dinamis dan tombol **Role Switcher** instan:
- **Peran A: Mahasiswa** (Menu: *Beranda*, *Ketersediaan Ruangan*, *Ajukan SPZ*, *Status SPZ*)
- **Peran B: Pihak Penyetuju** (Menu: *Antrean Verifikasi SPZ*, *Ketersediaan Ruangan* &bull; Dilengkapi pemilih tahap aktif: *1. MPM*, *2. Kaprodi*, *3. Jurusan*, *4. Wadir 3*, *5. Subtim*)

### Pemetaan Lengkap 10 Use Cases:

| Kode UC | Nama Use Case | Implementasi pada Aplikasi |
|---|---|---|
| **UC-01** | **Login & Autentikasi Peran** | Tampilan *split-screen*, toggle peran Mahasiswa vs Penyetuju, input email/password, dan tombol **1-Klik Demo Autofill** (Nadjma Mhs, MPM, Kaprodi, Kajur, Wadir 3, Subtim). |
| **UC-02** | **Cek Ketersediaan & Timeline** | Kalender pemilih tanggal, filter kategori/lantai/kapasitas, dan **Grid Timeline Jadwal Interaktif (08:00 – 17:00)** per jam. Slot kosong dapat diklik untuk langsung mengisi form pengajuan. |
| **UC-03** | **Formulir Pengajuan SPZ** | Form pemesanan dengan dropdown 97 ruangan, tanggal, waktu mulai/selesai, nama agenda, ormawa, NIM, kontak, dan unggah surat pengantar proposal. |
| **UC-04** | **Deteksi Bentrok & Rekomendasi Ruang** | Pengecekan bentrok jadwal secara *real-time*. Jika ada jadwal bertabrakan, muncul panel *"Ruangan Tidak Tersedia"* yang menyajikan **Rekomendasi Ruang Alternatif** dan **Rekomendasi Jam Alternatif** dengan tombol 1-klik terapkan. |
| **UC-05** | **Pelacakan Status Pengajuan SPZ** | Layout *master-detail* dengan **5-Stage Stepper Berjenjang** (1. MPM &rarr; 2. Kaprodi &rarr; 3. Jurusan &rarr; 4. Wadir 3 &rarr; 5. Subtim Sarpras), indikator warna status, stempel waktu, dan catatan resmi peninjau. |
| **UC-06** | **Revisi Pengajuan yang Ditolak** | Pada SPZ berstatus *"Ditolak"*, catatan penolakan ditampilkan jelas. Tombol **"Revisi Pengajuan Sekarang"** membuka formulir dalam *Mode Revisi* (terisi otomatis) untuk diperbaiki dan diajukan ulang. |
| **UC-07** | **Unduh & Cetak SPZ Digital** | Jika pengajuan disetujui penuh oleh ke-5 tahapan, tombol **"Unduh SPZ Digital"** aktif. Membuka modal dokumen resmi ber-Kop Surat Polimedia, QR Code verifikasi, 5 stempel tanda tangan digital, dan fungsi cetak/PDF (`window.print()`). |
| **UC-08** | **Tinjauan Antrean Pihak Penyetuju** | Portal khusus verifikator dengan tab 5 tahapan persetujuan (berisi *badge* jumlah antrean). Menampilkan daftar SPZ yang sedang menunggu di meja verifikator terkait beserta inspeksi data pemohon dan berkas. |
| **UC-09** | **Persetujuan Pengajuan (Approve)** | Verifikator dapat menyematkan catatan verifikasi dan menekan tombol **"Setujui SPZ"**. Pengajuan otomatis naik ke tahapan berikutnya (atau terbit legal bila di tahap Subtim) dan mahasiswa mendapat notifikasi. |
| **UC-10** | **Penolakan Pengajuan dengan Catatan Wajib** | Verifikator menekan tombol **"Tolak SPZ"**, memunculkan modal dengan **input catatan revisi wajib**. Mengubah status SPZ menjadi *Ditolak* dan mengirimkan alasan perbaikan kepada mahasiswa. |

---

## ⚡ Alur Pengujian Cepat (*Quick Demo Guide*)

Anda dapat menguji seluruh 10 Use Cases secara mandiri hanya dalam beberapa menit:

1. **Uji UC-01 (Login)**:
   - Buka `index.html`. Pada halaman Login, klik tombol demo **"🧑‍🎓 Nadjma (Mhs)"**.
   - Anda langsung masuk ke **Halaman Beranda Mahasiswa**.
2. **Uji UC-02 (Cek Jadwal Timeline)**:
   - Klik menu **"Ketersediaan Ruangan"**.
   - Amati bilah timeline jam 08:00 – 17:00. Klik salah satu slot hijau bertuliskan **"Kosong"** pada Ruang Gedung D.
   - Anda otomatis dialihkan ke formulir dengan ruangan dan jam terisi.
3. **Uji UC-04 (Deteksi Bentrok Jadwal)**:
   - Pada form pengajuan, pilih ruangan **Gedung D 3.4**, tanggal **25 November 2026**, jam **09:00 - 12:00**.
   - Panel peringatan bentrok jadwal kuning-merah langsung muncul otomatis!
   - Klik tombol **"Pilih Ruang Ini"** pada kartu rekomendasi Gedung D 3.6 &mdash; bentrok langsung hilang!
4. **Uji UC-03 (Ajukan SPZ)**:
   - Isi nama kegiatan (misal: *"Workshop UI/UX Portfolio 2026"*), klik **"Kirim Pengajuan SPZ"**.
   - Pengajuan terdaftar sebagai `SPZ-0xxx` dan masuk ke status *Diproses* pada Tahap 1 (MPM).
5. **Uji UC-06 (Revisi Pengajuan Ditolak)**:
   - Buka menu **"Status SPZ"**, pilih pengajuan `SPZ-0233`.
   - Perhatikan kotak peringatan merah *"Pengajuan Ditolak oleh Kaprodi"*.
   - Klik tombol **"Revisi Pengajuan Sekarang (UC-06)"**, ubah jam atau ruangan, lalu klik **"Kirim Ulang Revisi SPZ"**.
6. **Uji UC-07 (Unduh SPZ Digital)**:
   - Pada halaman **"Status SPZ"**, pilih pengajuan `SPZ-0231` (telah disetujui penuh 5 tahap).
   - Klik tombol hijau **"Unduh & Cetak SPZ Digital (UC-07)"**.
   - Periksa surat izin resmi lengkap dengan 5 stempel tanda tangan digital dan tombol cetak/PDF.
7. **Uji UC-08, UC-09 & UC-10 (Pihak Penyetuju)**:
   - Klik tombol **"Ganti ke Penyetuju"** di pojok kanan atas, atau logout dan klik demo **"🎓 2. Kaprodi"**.
   - Masuk ke portal **"Antrean Verifikasi SPZ"**.
   - Pilih pengajuan `SPZ-0232` pada antrean Kaprodi.
   - Ketik catatan verifikasi, lalu klik **"Setujui SPZ (Kaprodi)"** (UC-09) &mdash; SPZ otomatis naik ke Tahap 3 (Jurusan).
   - Atau klik **"Tolak SPZ & Minta Revisi"** (UC-10), isi alasan wajib pada modal penolakan, dan konfirmasi.

---

## 📁 Struktur Berkas Proyek

```
website_peminjaman_ruangan/
│
├── index.html          # Single Page Application mencakup ke-6 halaman utama & modal
├── assets/
│   ├── logo-polimedia.png        # Logo resmi (untuk latar terang)
│   ├── logo-polimedia-light.png  # Logo versi terang tanpa kotak putih (untuk latar gelap)
│   ├── gedung-polimedia.jpg      # Foto gedung kampus untuk hero halaman login
│   └── favicon.png
├── css/
│   ├── styles.css      # Custom styling, stepper, timeline, print + redesain & animasi
│   └── polish.css      # Lapisan perapian layout, hiasan, animasi & transisi (dimuat terakhir)
├── js/
│   ├── tailwind-config.js  # Konfigurasi Tailwind: palet, keyframes & animasi (animate-float, animate-pop-in, dst.)
│   ├── ui-effects.js       # Transisi halaman, stagger, ripple, tips & panduan penggunaan
│   ├── polish.js           # Preloader, tirai transisi, partikel, tilt 3D, konfeti, jam langsung
│   ├── data.js         # Dataset 97 ruangan, akun demo, 5 tahap persetujuan, dan mock SPZ
│   └── app.js          # Controller interaktif, router halaman, deteksi bentrok, dan state
└── README.md           # Panduan lengkap sistem dan Use Case
```

---

## 🚀 Cara Menjalankan

Aplikasi dapat langsung dijalankan tanpa instalasi dependensi backend atau kompilasi:
1. Klik ganda berkas `index.html` untuk membuka di Google Chrome, Microsoft Edge, Mozilla Firefox, atau Safari.
2. Atau jalankan server web statis lokal sederhana:
   ```bash
   # Python
   python -m http.server 3000

   # Atau Node.js npx
   npx serve .
   ```
3. Buka `http://localhost:3000` pada peramban Anda.


---

## ✨ Pembaruan Tampilan
- Logo kampus dipasang di header, halaman login, footer, dan kop surat SPZ.
- Transisi halaman geser sesuai arah navigasi + bilah progres warna logo; elemen muncul berurutan.
- Animasi interaktif: ripple tombol, cahaya mengikuti kursor, angka metrik berhitung naik, hover kartu/slot jadwal.
- Kemudahan pemakaian: kartu panduan 4 langkah di Beranda, tips tiap halaman, petunjuk di formulir, tombol **?** (panduan langkah demi langkah, tampil otomatis sekali).
- Animasi menghormati pengaturan *reduce motion* di perangkat.


---

## 💎 Pembaruan Layout Profesional (Polish Layer)
- **Layar pembuka (preloader)** dengan logo kampus, cincin berdenyut, dan bilah muat bergradasi warna logo.
- **Transisi halaman berupa tirai 3 warna** (ungu → cyan → navy) yang menyapu sesuai arah navigasi (maju/mundur), ditambah animasi masuk yang sudah ada.
- **Header kaca (glass)** yang mengecil saat di-scroll, indikator hover bergaris pada menu, serta aksen gradasi warna logo.
- **Hero login**: jaringan partikel interaktif (bereaksi pada kursor), ikon mengambang, pola grid, statistik hitung-naik (97 ruangan • 5 tahap • 10 use case), dan alur 5 tahap dengan sorotan berjalan.
- **Kartu login** berbingkai gradasi yang bergerak, kolom input berikon, dan tombol tampilkan/sembunyikan kata sandi.
- **Beranda**: hero dengan ornamen cincin, titik, dan siluet gedung; tanggal & jam langsung; kartu metrik berikon dengan efek miring 3D saat disorot.
- **Hiasan latar**: orb warna melayang dan pola titik halus di seluruh halaman.
- **Detail interaksi**: kilau (shine) pada tombol utama, garis aksen pada judul halaman, sorotan baris tabel/timeline, animasi garis & lingkaran stepper, bilah hitung-mundur pada toast, serta **konfeti** saat SPZ berhasil dibuat atau disetujui penuh.
- Tombol **kembali ke atas** dan perbaikan teks sisa pada tag favicon.
- Semua animasi otomatis nonaktif bila perangkat memakai pengaturan *reduce motion*.
- Untuk mengembalikan ke tampilan sebelumnya, cukup hapus `css/polish.css` dan `js/polish.js` beserta tag `<link>`/`<script>`-nya di `index.html`.

### Revisi 2
- **Navbar dirapikan**: tiga zona yang sejajar (logo + nama aplikasi • menu • peran/notifikasi/profil), teks menu tidak lagi terpecah dua baris, nama & jabatan pengguna dipotong rapi, strip tahap penyetuju selebar halaman.
- **Logo tanpa kotak putih**: dibuat versi terang (`logo-polimedia-light.png`) agar tetap terbaca di latar navy.
- **Halaman depan** menampilkan foto gedung Polimedia sebagai latar hero dengan gradasi navy dan gerakan zoom pelan.
