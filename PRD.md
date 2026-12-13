# CSE.hub

**CSE.hub** (*Sistem Informasi Repositori Karya, Portofolio, dan Talent Hub Mahasiswa*) adalah aplikasi web skala program studi yang menggabungkan konsep repositori proyek dan etalase portofolio untuk **Program Studi Pendidikan Ilmu Komputer, FPMIPA UPI**.

Platform ini dibangun untuk menjaga keberlanjutan pemanfaatan media pembelajaran hasil skripsi mahasiswa oleh masyarakat umum, mempermudah pendataan prestasi/sertifikasi untuk akreditasi prodi, serta menyediakan *Talent Hub* berbasis portofolio nyata untuk kebutuhan riset dan rekrutmen Asisten Praktikum (Asprak).

---

## Fitur Utama

* **Repositori & Etalase Karya:** Publikasi proyek aplikasi, desain UI/UX, riset, dan media pembelajaran skripsi lengkap dengan pratinjau, tautan demo, serta tautan repositori kode.
* **Profil Portofolio Mahasiswa (*Profile-First*):** Setelah login, Mahasiswa langsung diarahkan ke halaman profil portofolionya (bergaya Behance/Dribbble) untuk menampilkan dan mengelola karya (CRUD + status kurasi skripsi), prestasi & sertifikasi (CRUD + status verifikasi prodi), *skill tag*, serta tab privat lamaran Asprak—tanpa perlu dashboard sidebar terpisah.
* **Kurasi Publikasi Skripsi:** Alur persetujuan (*approve/reject* + catatan revisi) oleh Dosen/Admin sebelum media pembelajaran skripsi dapat diunduh publik.
* **Katalog & Unduh Media Pembelajaran:** Akses unduh terbuka bagi guru, siswa, dan masyarakat umum terdaftar (*Pengguna Umum*) terhadap media skripsi yang telah terkurasi.
* **Pendataan Prestasi & Sertifikasi:** Pencatatan riwayat lomba dan sertifikat kompetensi mahasiswa yang terstruktur untuk kebutuhan rekap akreditasi prodi.
* **Talent Hub & Filter Keahlian:** Direktori profil mahasiswa berdasarkan *skill tag* dan portofolio nyata.
* **Rekrutmen Asprak & Loker Alumni:** Pembukaan lowongan asisten praktikum per mata kuliah (dikelola Dosen/Admin) serta informasi loker alumni yang terhubung langsung dengan profil portofolio dan pengelolaan status seleksi.
* **Ulasan & Apresiasi Karya:** Ruang masukan akademik dari dosen serta ulasan pemanfaatan media dari pengguna umum.
* **Integrasi GitHub REST API *(Opsional)*:** Penarikan metadata repositori publik (*stars*, bahasa pemrograman utama, pembaruan terakhir) secara otomatis.

---

## Peran Pengguna

| Peran | Hak Akses Utama |
| :--- | :--- |
| **Guest** | Melihat landing page, etalase portofolio publik, direktori *Talent Hub*, lowongan Asprak/loker alumni, dan pratinjau media skripsi tanpa akses unduh. |
| **Pengguna Umum** | Seluruh akses *Guest*, ditambah mengunduh media pembelajaran skripsi terkurasi dan menulis ulasan pemanfaatan. |
| **Mahasiswa** | Menggunakan antarmuka **Profile-First** (gaya Behance/Dribbble) untuk CRUD karya/media skripsi (beserta pantau status kurasi & catatan revisi), CRUD prestasi & sertifikasi (beserta status verifikasi prodi), kelola bio & *skill tag*, melamar Asprak & pantau status seleksi di tab privat, serta menulis ulasan. |
| **Dosen** | Menggunakan **Dashboard Sidebar** untuk kurasi (*approve/reject* + revisi) karya skripsi, memfilter talenta riset, membuat & menyeleksi pelamar Asprak, serta menulis ulasan akademik. |
| **Admin Prodi** | Menggunakan **Dashboard Sidebar** untuk CRUD data master (Mahasiswa, Dosen, Kategori & Keahlian), verifikasi & rekap data akreditasi, kurasi karya, dan kelola lowongan Asprak maupun loker alumni. |

---

## Tech Stack

* **Backend:** Laravel (Starter Kit Resmi)
* **Frontend:** React + TypeScript + Inertia.js
* **Styling & UI:** Tailwind CSS + `shadcn/ui` + `lucide-react`
* **Database:** MySQL / SQLite

---

## Prinsip Pengembangan (Clean & DRY)

1. **Maksimalkan Starter Kit:** Gunakan sistem autentikasi bawaan (Login, Register, Logout, Reset Password, Profile/Settings) tanpa membuat ulang fitur yang sudah tersedia. Gunakan kerangka *sidebar layout* (`AppSidebarLayout`) untuk **Dosen & Admin Prodi**, serta `PublicLayout` berbasis **Profile-First** untuk **Guest, Pengguna Umum, dan Mahasiswa**.
2. **Maksimalkan `shadcn/ui`:** Seluruh elemen UI dasar (`Button`, `Input`, `Dialog`, `Tabs`, `Card`, `Badge`, `Table`, `Select`, `Avatar`, dll.) wajib menggunakan komponen dari `resources/js/components/ui/`.
3. **Kode Modular & Readable:**
   * **Backend:** Pisahkan validasi ke `FormRequest`, otorisasi ke `Policy`, dan logika kompleks ke `Service`/`Action` agar *Controller* tetap ramping.
   * **Frontend:** Kelompokkan halaman berdasarkan peran di `resources/js/pages/` (`Public/`, `Admin/`, `Dosen/`, `Mahasiswa/`, `Umum/`) dan komponen domain bersama di `resources/js/components/cse/`.

---

## Tahapan Pengembangan (*Roadmap*)

| Tahap | Fokus Implementasi | Keluaran Utama |
| :--- | :--- | :--- |
| **Tahap 1 — Fondasi Database, Role & Autentikasi** | Skema data & kontrol akses per peran. | Enum `UserRole` (`umum`, `mahasiswa`, `dosen`, `admin`), perluasan tabel `users` (`username`, `nim`, `angkatan`, `bio`, tautan GitHub/LinkedIn, avatar), migrasi inti (`categories`, `skills`, `works`, `achievements`, `opportunities`, `applications`, `reviews`), `RoleMiddleware`, `Policy`, *seeder* data awal, serta *redirect* pasca-login per peran (Mahasiswa → Profil Portofolio, Dosen/Admin → Dashboard, Umum → Katalog). |
| **Tahap 2 — Profil Portofolio Mahasiswa (*Profile-First*)** | Ruang utama Mahasiswa bergaya Behance/Dribbble. | Halaman `/u/{username}` (dan `/profil-saya` untuk pemilik) berpola 2 kolom asimetris: tab **Karya**, tab **Prestasi & Sertifikasi**, dan tab privat **Lamaran**; dialog/form CRUD Karya & Media Skripsi (thumbnail, berkas media, link demo/GitHub), CRUD Prestasi & Sertifikasi (bukti sertifikat), serta edit *inline* bio dan *skill tag*. |
| **Tahap 3 — Katalog Publik, Detail Karya & Pengguna Umum** | Eksplorasi publik, detail karya, dan alur unduh. | Halaman `Public/Works/Index` (filter kategori, pencarian, media skripsi), `Public/Works/Show` (pratinjau media, metadata GitHub opsional, tombol unduh terproteksi login `Pengguna Umum`/`Mahasiswa`/`Dosen`, serta ulasan), dan `Public/Talent/Index` (direktori Talent Hub + filter keahlian). |
| **Tahap 4 — Kurasi Skripsi & Dashboard Dosen** | Alur peninjauan akademik & rekrutmen asisten. | Dashboard `AppSidebarLayout` untuk Dosen (`Dosen/Dashboard`, `Dosen/Curations`, `Dosen/Talent`, `Dosen/Opportunities`) mencakup antrean *approve/reject* media skripsi dengan catatan revisi (tampil di profil Mahasiswa), filter talenta riset, serta pembuatan & seleksi pelamar Asprak. |
| **Tahap 5 — Lowongan Asprak & Loker Alumni** | Koneksi langsung lowongan ke portofolio. | Halaman publik `Public/Opportunities/Index` dengan filter `Semua / Asprak / Loker Alumni`, modal lamar Asprak satu klik yang melampirkan portofolio Mahasiswa secara otomatis, serta pelacakan status seleksi (`Pending / Reviewed / Accepted / Rejected`) di tab privat profil Mahasiswa. |
| **Tahap 6 — Dashboard Admin Prodi, Rekap Akreditasi & Pengujian** | Administrasi prodi, laporan akreditasi, dan QA. | Dashboard statistik (`Admin/Dashboard`), CRUD Master Data (Mahasiswa, Dosen, Kategori, Keahlian), verifikasi & rekap/ekspor prestasi-sertifikasi akreditasi, kelola lowongan Asprak & loker alumni, serta *feature tests* Pest untuk batas otorisasi peran dan alur bisnis inti. |

---

## Instalasi Lokal

### Prasyarat
* PHP `>= 8.2` & Composer
* Node.js `>= 18` & npm
* MySQL atau SQLite

### Langkah Menjalankan Proyek

1. **Clone repositori**
   ```bash
   git clone https://github.com/username/cse-hub.git
   cd cse-hub
   ```

2. **Install dependensi PHP & JavaScript**
   ```bash
   composer install
   npm install
   ```

3. **Salin file konfigurasi `.env` dan generate application key**
   ```bash
   cp .env.example .env
   php artisan key:generate
   ```

4. **Konfigurasi Database**
   Sesuaikan koneksi database (`DB_CONNECTION`, `DB_DATABASE`, `DB_USERNAME`, `DB_PASSWORD`) pada file `.env`, lalu jalankan migrasi beserta *seeder* data awal:
   ```bash
   php artisan migrate --seed
   ```

5. **Buat symbolic link untuk penyimpanan berkas**
   ```bash
   php artisan storage:link
   ```

6. **Jalankan server pengembangan**
   ```bash
   composer run dev
   ```
   Akses aplikasi melalui browser di `http://127.0.0.1:8000`.

---

## Dokumentasi Proyek

* [`prd.md`](./prd.md) — *Project Requirements Document* lengkap (ruang lingkup, kebutuhan fungsional, non-fungsional, dan *timeline*).
* [`design.md`](./design.md) — Panduan sistem desain, token warna, pemetaan komponen `shadcn/ui`, dan tata letak halaman.

---

## Penulis

**Muhamad Zaldi Nugraha**  
NIM 2505661 — Kelas 3C  
Program Studi Pendidikan Ilmu Komputer, FPMIPA UPI  
*Tugas Besar Mata Kuliah Pemrograman Internet (2026/2027)*