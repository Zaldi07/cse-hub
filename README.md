# CSE.hub

Portal repositori karya, media pembelajaran skripsi, dan direktori talenta mahasiswa **Program Studi Pendidikan Ilmu Komputer, FPMIPA Universitas Pendidikan Indonesia (UPI)**.

CSE.hub dibangun untuk menghimpun karya akademik mahasiswa—mulai dari aplikasi web, gim edukasi, desain UI/UX, riset, hingga media pembelajaran hasil skripsi—agar terdokumentasi rapi, terkurasi oleh dosen, dan dapat dimanfaatkan langsung oleh sekolah mitra maupun publik.

---

## Fitur Utama

### Publik & Pengguna Umum
- **Katalog Karya & Media Skripsi:** Pencarian dan filter berdasarkan kategori serta media skripsi terkurasi. Pengguna yang masuk dapat mengunduh berkas media pembelajaran dan memberikan ulasan.
- **Direktori Talent Hub:** Pencarian profil mahasiswa berdasarkan nama, NIM, minat, dan keahlian (*skill*).
- **Peluang Praktikum & Karier Alumni:** Daftar lowongan Asisten Praktikum serta informasi karier dari jaringan alumni.

### Mahasiswa
- **Profil Portofolio Terpusat:** Halaman profil publik (`/talenta/{username}`) yang menampilkan karya, pengalaman kerja, pengalaman organisasi, prestasi/sertifikasi, keahlian, dan tautan sosial.
- **Manajemen Karya & Sinkronisasi GitHub:** Unggah proyek dan media skripsi (termasuk pantauan status kurasi dosen dan notifikasi saat karya disetujui/ditolak).
- **Pengalaman Kerja & Organisasi:** Pencatatan riwayat magang, asisten praktikum, pekerjaan, dan kepengurusan organisasi.
- **Pembuat CV ATS-Friendly:** Menyusun CV otomatis dari data profil CSE.hub dengan pilihan bahasa (Indonesia/English), pilihan tipografi, preview kertas A4 langsung, ekspor PDF bersih tanpa header/footer browser, serta fitur **Asisten Karier** untuk membantu merapikan ringkasan profil dan rekomendasi kata kunci ATS.
- **Lamaran Asisten Praktikum:** Melamar lowongan asisten praktikum langsung dengan profil portofolio dan memantau status seleksi.

### Dosen
- **Kurasi Media Skripsi:** Meninjau, menyetujui, atau meminta revisi pada media pembelajaran skripsi yang diajukan mahasiswa (mengirim notifikasi otomatis ke mahasiswa).
- **Manajemen Lowongan & Pelamar:** Membuka/menutup lowongan asisten praktikum atau informasi karier, serta meninjau lamaran mahasiswa.
- **Pencarian Talenta:** Menyaring mahasiswa berdasarkan keahlian untuk kebutuhan riset atau praktikum.

### Admin Prodi
- **Verifikasi Prestasi & Ekspor Akreditasi:** Memverifikasi sertifikat/prestasi mahasiswa dan mengekspor rekap data akreditasi dalam format CSV.
- **Manajemen Master Data:** Mengelola akun pengguna, kategori karya, dan daftar keahlian (*skills*).

---

## Teknologi

- **Backend:** PHP 8.3+, Laravel 13, Laravel Fortify, Laravel Wayfinder
- **Frontend:** Inertia.js v3, React 19, TypeScript, Tailwind CSS v4, shadcn/ui (Radix UI), Motion, Recharts
- **Build & Tooling:** Vite+ (`vp`), Laravel Pint, Pest PHP, Larastan
- **Database:** MySQL / SQLite

---

## Instalasi Lokal

### Prasyarat
- PHP 8.3 atau lebih baru (dengan ekstensi standar Laravel + `pdo_mysql` / `pdo_sqlite`)
- Composer
- Node.js 20+ & npm
- MySQL (misalnya melalui Laragon atau XAMPP) atau SQLite

### Langkah Setup

1. **Clone repositori dan masuk ke direktori project**
   ```bash
   git clone <url-repositori>
   cd cse-hub
   ```

2. **Install dependensi PHP dan JavaScript**
   ```bash
   composer install
   npm install
   ```

3. **Salin konfigurasi environment dan buat application key**
   ```bash
   cp .env.example .env
   php artisan key:generate
   ```

4. **Atur database di `.env`**
   Sesuaikan `DB_CONNECTION`, `DB_HOST`, `DB_DATABASE`, `DB_USERNAME`, dan `DB_PASSWORD` dengan database lokal Anda.

5. **Jalankan migrasi, seeder data awal, dan symlink storage**
   ```bash
   php artisan migrate --seed
   php artisan storage:link
   ```

6. **Aktifkan Asisten Karier CV (opsional)**
   Jika ingin mengaktifkan fitur penyusunan ringkasan otomatis di halaman Pembuat CV ATS, tambahkan API key gratis dari Google AI Studio ke `.env`:
   ```env
   GEMINI_API_KEY=your_api_key_here
   GEMINI_MODEL=gemini-3.5-flash-lite
   ```

---

## Menjalankan Aplikasi

### Mode Pengembangan
```bash
composer run dev
```
Atau jalankan secara terpisah:
```bash
php artisan serve
npm run dev
```

### Mode Ringan / Demo Lokal
Jika ingin menjalankan aplikasi secara lebih hemat RAM (tanpa Vite dev server):
```bash
npm run build
php artisan serve
```
Buka `http://127.0.0.1:8000` di browser.

---

## Akun Demo (Hasil Seeder)

Seluruh akun bawaan dari `DatabaseSeeder` menggunakan kata sandi: `password`.

| Peran | Email | Keterangan |
| :--- | :--- | :--- |
| Admin Prodi | `admin@upi.edu` | Dashboard akreditasi & master data |
| Dosen | `dosen@upi.edu` | Kurasi media skripsi & manajemen lowongan |
| Mahasiswa | `zaldi@upi.edu` | Profil portofolio, karya, & pembuat CV ATS |
| Mahasiswa | `ridwan@upi.edu` | Profil portofolio & karya |
| Umum (Guru) | `umum@example.com` | Akses unduh media & ulasan karya |

---

## Pengujian & Kualitas Kode

```bash
# Format & cek PHP (Laravel Pint)
vendor/bin/pint --dirty

# Format & lint frontend (Vite+)
npm run check

# TypeScript type check
npm run types:check

# Menjalankan test suite (Pest)
php artisan test
```
