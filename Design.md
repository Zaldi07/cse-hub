# Design System & UI Guidelines — CSE.hub

Dokumen ini menjadi panduan sistem desain, token tema, pemetaan komponen `shadcn/ui`, tata letak halaman, serta aturan kerapian kode UI untuk **CSE.hub** (_Sistem Informasi Repositori Karya, Portofolio, dan Talent Hub Mahasiswa_ — Prodi Pendidikan Ilmu Komputer, FPMIPA UPI).

> **Catatan Status Implementasi:** Dokumen ini adalah spesifikasi desain target berbasis stack aktual starter project (**React 19 + Inertia.js v3 + Tailwind CSS v4 + shadcn/ui**). Seluruh perubahan tema diterapkan terpusat di `resources/css/app.css`, `vite.config.ts`, dan `resources/views/app.blade.php`.

---

## 1. Stack & Konfigurasi UI

- **Framework UI:** React 19 + TypeScript + Inertia.js v3
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`, konfigurasi CSS-first di `resources/css/app.css`, tanpa `tailwind.config.js`)
- **Component Library:** `shadcn/ui` (`style: new-york`, `baseColor: neutral`, `cssVariables: true` di `components.json`)
- **Ikon & Feedback:** `lucide-react` untuk ikon, `sonner` (`<Toaster />`) untuk notifikasi toast
- **Animasi:** `tw-animate-css`

---

## 2. Prinsip Desain & Aturan Anti-Duplikasi

1. **Editorial-Minimalis & Fungsional (Anti "AI Slop"):**
    - Menggabungkan _whitespace_ lega dan tipografi tajam (gaya editorial modern untuk halaman publik) dengan kepadatan informasi yang terstruktur ala **GitHub** (untuk detail karya, metadata kode, dan tabel prodi).
    - **Hindari:** Gradasi ungu-pink/neon mencolok, efek _glow_ berlebihan, _banner_ profil penuh gradasi, atau kartu dekoratif tanpa fungsi informasi.
2. **Strict Reuse Starter Kit & `shadcn/ui`:**
    - **Jangan membuat ulang fitur fungsional bawaan:** Login, Register, Logout, Reset Password, Verify Email, Two-Factor, Settings (`Profile`, `Security`, `Appearance`), dan kerangka `AppSidebarLayout` wajib memakai bawaan starter kit.
    - **Jangan membuat ulang komponen UI dasar:** Seluruh kontrol (`Button`, `Input`, `Dialog`, `Tabs`, `Table`, `Card`, `Badge`, `Select`, `Avatar`, `Textarea`, `DropdownMenu`, `Sheet`, `Alert`) wajib mengimpor dari `resources/js/components/ui/`.
    - Komponen baru hanya dibuat di `resources/js/components/cse/` untuk komposisi spesifik domain (misal `work-card.tsx`, `status-badge.tsx`).
3. **Konsistensi Status Semantik:** Warna cerah hanya digunakan secara hemat pada _badge_ status (kurasi skripsi, verifikasi akreditasi, seleksi Asprak) dan grafik statistik agar fokus tetap pada konten karya.
4. **Dukungan Light & Dark Mode Otomatis:** Wajib menggunakan token semantik Tailwind/CSS (`bg-background`, `text-foreground`, `bg-muted`, `border-border`) tanpa _hardcode_ warna hex statis pada komponen.

---

## 3. Token Desain & Tema

### 3.1 Tipografi

- **Font Utama (`--font-sans`):** `Inter` (dimuat via Bunny Fonts di `vite.config.ts` dengan bobot `400, 500, 600, 700`).
- **Font Mono (`--font-mono`):** `JetBrains Mono` (opsional via Bunny Fonts bobot `400, 500`) atau fallback sistem `ui-monospace` — digunakan khusus untuk NIM, label _tech stack_, statistik GitHub (_stars/language_), dan nomor langkah (`01–04`).
- **Skala & Tracking:**
    - Heading utama halaman publik: `tracking-tight` (`-0.03em`), bobot `font-medium` atau `font-semibold`.
    - Body & Dashboard: `text-sm` (`14px`) untuk kepadatan tabel/form, `text-base` (`16px`) untuk narasi halaman publik.

### 3.2 Palet Warna (`oklch`) — Editorial Blue (`shadcn/ui`)

| Token                  | Light Mode (`:root`)          | Dark Mode (`.dark`)            | Penggunaan Utama                                 |
| :--------------------- | :---------------------------- | :----------------------------- | :----------------------------------------------- |
| `--background`         | `oklch(1 0 0)`                | `oklch(0.2046 0 0)`            | Latar utama halaman                              |
| `--foreground`         | `oklch(0.3211 0 0)`           | `oklch(0.9219 0 0)`            | Teks utama & judul                               |
| `--card`               | `oklch(1 0 0)`                | `oklch(0.2686 0 0)`            | Latar kartu karya, profil, panel                 |
| `--popover`            | `oklch(1 0 0)`                | `oklch(0.2686 0 0)`            | Dropdown, tooltip, select menu                   |
| `--primary`            | `oklch(0.6231 0.188 259.8145)`| `oklch(0.6231 0.188 259.8145)` | Tombol CTA utama, tab aktif, ikon penting        |
| `--primary-foreground` | `oklch(1 0 0)`                | `oklch(1 0 0)`                 | Teks di atas tombol primary                      |
| `--secondary`          | `oklch(0.967 0.0029 264.5419)`| `oklch(0.2686 0 0)`            | Tombol sekunder, chip filter pasif               |
| `--muted`              | `oklch(0.9846 0.0017 247.8389)`| `oklch(0.2393 0 0)`           | Latar area lembut (kartu alur `01–04`, skeleton) |
| `--muted-foreground`   | `oklch(0.551 0.0234 264.3637)`| `oklch(0.7155 0 0)`            | Subjudul, deskripsi, metadata, placeholder       |
| `--accent`             | `oklch(0.9514 0.025 236.8242)`| `oklch(0.3791 0.1378 265.5222)`| Highlight hover baris tabel & menu               |
| `--accent-foreground`  | `oklch(0.3791 0.1378 265.5222)`| `oklch(0.8823 0.0571 254.1284)`| Teks di atas area accent                        |
| `--destructive`        | `oklch(0.6368 0.2078 25.3313)`| `oklch(0.6368 0.2078 25.3313)` | Aksi hapus, status ditolak/revisi                |
| `--border`             | `oklch(0.9276 0.0058 264.5313)`| `oklch(0.3715 0 0)`           | Garis pemisah tipis (_hairline_) card & tabel    |
| `--input`              | `oklch(0.9276 0.0058 264.5313)`| `oklch(0.3715 0 0)`           | Border field form                                |
| `--ring`               | `oklch(0.6231 0.188 259.8145)`| `oklch(0.6231 0.188 259.8145)` | Focus ring aksesibilitas                         |
| `--sidebar`            | `oklch(0.9846 0.0017 247.8389)`| `oklch(0.2046 0 0)`           | Latar panel sidebar dashboard                    |
| `--sidebar-accent`     | `oklch(0.9514 0.025 236.8242)`| `oklch(0.3791 0.1378 265.5222)`| Item menu sidebar aktif/hover                   |

#### Warna Chart (`--chart-1` s.d. `--chart-5`)

Skala gradasi biru kohesif dari tema (`oklch(0.6231 0.188 259.8145)` hingga `oklch(0.3791 0.1378 265.5222)` di Light Mode dan `oklch(0.7137 0.1434 254.624)` hingga `oklch(0.4244 0.1809 265.6377)` di Dark Mode).

### 3.3 Radius, Spacing, dan Shadow

- **Radius (`--radius`):** `0.375rem` (`6px`) sebagai standar komponen dashboard, tabel, input, dan kartu agar tetap tegas dan proporsional.
    - Tombol CTA utama dan _filter pills_ pada halaman publik (`Public/*`) boleh menggunakan `rounded-full` untuk aksen editorial modern.
- **Shadow:** Minimalis dan halus (prioritaskan pemisahan berbasis `border` tipis daripada _drop shadow_ berat; gunakan `shadow-xs` / `shadow-sm` hanya untuk elemen melayang seperti `Dialog`, `Popover`, dan `DropdownMenu`).

### 3.4 Referensi CSS Target (`resources/css/app.css`)

Pertahankan `@import 'tw-animate-css';` dan directive `@source` agar animasi `shadcn/ui` serta pagination Laravel tetap bekerja:

```css
@import 'tailwindcss';
@import 'tw-animate-css';

@source '../views';
@source '../../vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php';

@custom-variant dark (&:is(.dark *));

:root {
    --background: oklch(0.995 0 0);
    --foreground: oklch(0.145 0 0);
    --card: oklch(1 0 0);
    --card-foreground: oklch(0.145 0 0);
    --popover: oklch(1 0 0);
    --popover-foreground: oklch(0.145 0 0);
    --primary: oklch(0.18 0 0);
    --primary-foreground: oklch(0.985 0 0);
    --secondary: oklch(0.965 0 0);
    --secondary-foreground: oklch(0.18 0 0);
    --muted: oklch(0.965 0 0);
    --muted-foreground: oklch(0.48 0 0);
    --accent: oklch(0.955 0 0);
    --accent-foreground: oklch(0.18 0 0);
    --destructive: oklch(0.577 0.245 27.325);
    --destructive-foreground: oklch(0.985 0 0);
    --border: oklch(0.915 0 0);
    --input: oklch(0.915 0 0);
    --ring: oklch(0.18 0 0);
    --chart-1: oklch(0.6 0.14 165);
    --chart-2: oklch(0.55 0.15 250);
    --chart-3: oklch(0.72 0.16 65);
    --chart-4: oklch(0.35 0 0);
    --chart-5: oklch(0.62 0 0);
    --sidebar: oklch(0.98 0 0);
    --sidebar-foreground: oklch(0.145 0 0);
    --sidebar-primary: oklch(0.18 0 0);
    --sidebar-primary-foreground: oklch(0.985 0 0);
    --sidebar-accent: oklch(0.945 0 0);
    --sidebar-accent-foreground: oklch(0.145 0 0);
    --sidebar-border: oklch(0.915 0 0);
    --sidebar-ring: oklch(0.18 0 0);
    --font-sans: 'Inter', ui-sans-serif, system-ui, sans-serif;
    --font-mono:
        'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas,
        monospace;
    --radius: 0.625rem;
}

.dark {
    --background: oklch(0.145 0 0);
    --foreground: oklch(0.985 0 0);
    --card: oklch(0.175 0 0);
    --card-foreground: oklch(0.985 0 0);
    --popover: oklch(0.175 0 0);
    --popover-foreground: oklch(0.985 0 0);
    --primary: oklch(0.985 0 0);
    --primary-foreground: oklch(0.145 0 0);
    --secondary: oklch(0.24 0 0);
    --secondary-foreground: oklch(0.985 0 0);
    --muted: oklch(0.24 0 0);
    --muted-foreground: oklch(0.68 0 0);
    --accent: oklch(0.26 0 0);
    --accent-foreground: oklch(0.985 0 0);
    --destructive: oklch(0.65 0.2 25);
    --destructive-foreground: oklch(0.985 0 0);
    --border: oklch(0.26 0 0);
    --input: oklch(0.26 0 0);
    --ring: oklch(0.85 0 0);
    --chart-1: oklch(0.7 0.15 165);
    --chart-2: oklch(0.66 0.15 250);
    --chart-3: oklch(0.78 0.15 65);
    --chart-4: oklch(0.82 0 0);
    --chart-5: oklch(0.58 0 0);
    --sidebar: oklch(0.16 0 0);
    --sidebar-foreground: oklch(0.985 0 0);
    --sidebar-primary: oklch(0.985 0 0);
    --sidebar-primary-foreground: oklch(0.145 0 0);
    --sidebar-accent: oklch(0.24 0 0);
    --sidebar-accent-foreground: oklch(0.985 0 0);
    --sidebar-border: oklch(0.26 0 0);
    --sidebar-ring: oklch(0.85 0 0);
}

@theme inline {
    --color-background: var(--background);
    --color-foreground: var(--foreground);
    --color-card: var(--card);
    --color-card-foreground: var(--card-foreground);
    --color-popover: var(--popover);
    --color-popover-foreground: var(--popover-foreground);
    --color-primary: var(--primary);
    --color-primary-foreground: var(--primary-foreground);
    --color-secondary: var(--secondary);
    --color-secondary-foreground: var(--secondary-foreground);
    --color-muted: var(--muted);
    --color-muted-foreground: var(--muted-foreground);
    --color-accent: var(--accent);
    --color-accent-foreground: var(--accent-foreground);
    --color-destructive: var(--destructive);
    --color-destructive-foreground: var(--destructive-foreground);
    --color-border: var(--border);
    --color-input: var(--input);
    --color-ring: var(--ring);
    --color-chart-1: var(--chart-1);
    --color-chart-2: var(--chart-2);
    --color-chart-3: var(--chart-3);
    --color-chart-4: var(--chart-4);
    --color-chart-5: var(--chart-5);
    --color-sidebar: var(--sidebar);
    --color-sidebar-foreground: var(--sidebar-foreground);
    --color-sidebar-primary: var(--sidebar-primary);
    --color-sidebar-primary-foreground: var(--sidebar-primary-foreground);
    --color-sidebar-accent: var(--sidebar-accent);
    --color-sidebar-accent-foreground: var(--sidebar-accent-foreground);
    --color-sidebar-border: var(--sidebar-border);
    --color-sidebar-ring: var(--sidebar-ring);

    --font-sans: var(--font-sans);
    --font-mono: var(--font-mono);

    --radius-sm: calc(var(--radius) - 4px);
    --radius-md: calc(var(--radius) - 2px);
    --radius-lg: var(--radius);
    --radius-xl: calc(var(--radius) + 4px);
}

@layer base {
    * {
        @apply border-border outline-ring/50;
    }

    body {
        @apply bg-background text-foreground antialiased;
    }
}
```

---

## 4. Referensi Gaya Visual & Pola Layout

Mengacu pada gaya antarmuka editorial-SaaS bersih (berbasis _hairline border_, _whitespace_ lega, kartu ringkas, dan hierarki tipografi tajam):

### 4.1 Ciri Visual Utama

- **Pemisahan Berbasis Garis Tipis (_Hairline Borders_):** Gunakan `border border-border` ketimbang bayangan tebal. Efek `shadow-xs` / `shadow-sm` dibatasi hanya untuk elemen melayang (_floating toolbar_, `DropdownMenu`, `Popover`, `Tooltip`, `Dialog`).
- **Kontras Tombol Jelas:** Aksi utama memakai tombol solid high-contrast (`variant="default"` -> hitam arang di light mode, putih bersih di dark mode), sedangkan aksi pendukung memakai `variant="outline"` atau `variant="ghost"` berlatar transparan/putih.
- **Kepadatan Terkontrol:** Setiap blok konten memiliki jarak vertikal lega (`space-y-8`), judul bagian tegas (`text-sm font-semibold`), dan keterangan pendek (`text-sm text-muted-foreground`).

### 4.2 Topbar Navigasi Publik (`Public/*` & `Umum/*`)

- Tinggi `h-14`–`h-16`, `sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur`.
- **Kiri:** Logo CSE.hub + link navigasi horizontal teks bersih (`Beranda`, `Etalase Karya`, `Media Skripsi`, `Talent Hub`, `Lowongan Asprak`) dengan _active state_ tegas (`bg-secondary text-foreground rounded-md font-medium`).
- **Kanan:** Tombol toggle tema (Light/Dark), akses cepat/peran, serta Avatar pengguna (jika login) dengan indikator titik status kecil.

### 4.3 Page Header & Baris Aksi

- **Breadcrumb tipis** di atas judul (`text-xs text-muted-foreground`, misal `Talent Hub › Mahasiswa › Nama Mahasiswa`).
- **Header 2 sisi (`flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between`):**
    - Kiri: Judul utama (`text-2xl font-semibold tracking-tight`) + subjudul peran/afiliasi (`text-sm text-muted-foreground`, misal `Pendidikan Ilmu Komputer · Angkatan 2023`).
    - Kanan: Kelompok tombol aksi (`Share` / `Salin Tautan` dengan `variant="outline"` + CTA utama seperti `Publikasikan` / `Simpan Perubahan` dengan `variant="default"`).

### 4.4 Layout Asimetris 2 Kolom (Profil Portofolio & Detail Karya)

Pola utama untuk halaman **Profil Portofolio Mahasiswa (*Profile-First*, ala Behance/Dribbble)**, **Profil Talent Hub Publik**, dan **Detail Karya/Media Skripsi**:

- **Container:** `grid grid-cols-1 gap-8 lg:grid-cols-12`
- **Kolom Kiri — Etalase Karya, Prestasi & Konten Utama (`lg:col-span-8 space-y-8`):**
    - **Header Tab Konten (`Tabs`):** Memisahkan tab **Karya** (grid kartu karya 2 kolom bergaya Behance/Dribbble), **Prestasi & Sertifikasi** (daftar terstruktur lengkap dengan tingkat, penyelenggara, dan tahun), serta tab privat **Lamaran Asprak** yang hanya tampil ketika dilihat oleh pemilik akun Mahasiswa.
    - **Kontrol Mode Pemilik (*Profile-First*):** Saat profil dibuka oleh Mahasiswa pemiliknya, muncul tombol `+ Tambah Karya` dan `+ Tambah Prestasi` pada masing-masing tab, tombol edit/hapus per item, *badge* status kurasi media skripsi (`Pending / Perlu Revisi / Disetujui`), serta `Alert` catatan revisi dari Dosen tanpa perlu pindah ke dashboard sidebar terpisah.
    - **Blok Narasi / Editor Section (Detail Karya & Bio):** Judul section + deskripsi singkat + tombol opsi `⋮` di kanan atas dengan kotak konten berborder tipis (`rounded-lg border border-border bg-card p-4`).
- **Kolom Kanan — Kartu Ringkasan / Preview Profil (`lg:col-span-4 lg:sticky lg:top-20 self-start`):**
  Dibungkus dalam satu `Card` berborder tipis (`rounded-xl border border-border bg-card overflow-hidden`):
    1. **Banner & Avatar Tumpang:** Area sampul atas bernuansa netral (`h-28 bg-muted`) + avatar kotak-membulat (`size-16 rounded-xl border-4 border-card -mt-8`) + tombol ikon cepat (tautan & opsi) sejajar di kanan.
    2. **Blok Identitas:** Nama lengkap + ikon terverifikasi (untuk akun/karya terkurasi prodi) + subjudul NIM/Angkatan/Jabatan.
    3. **Strip Metrik 3 Kolom (`grid grid-cols-3 gap-2 py-3 border-y border-border/60`):** Label muted kecil di atas angka tegas `tabular-nums` (contoh Mahasiswa: `Karya`, `Prestasi`, `Unduhan`; contoh Karya: `Unduhan`, `Ulasan`, `Stars`).
    4. **Baris Tombol Aksi Kompak:** 2–3 tombol `variant="outline" size="sm"` sejajar (misal `Hubungi`, `GitHub`, `Unduh Media` / `Simpan`).
    5. **Blok `Tentang` & Metadata Berikon:** Deskripsi singkat + baris info berikon (`MapPin`, `Globe`, `GraduationCap`) dengan tombol pensil edit _inline_ di kanan bila dilihat oleh pemilik.
    6. **Skill Tags & Tautan Repo:** Daftar _pill_ keahlian berborder tipis (`rounded-md border border-border bg-secondary/50 px-2.5 py-0.5 text-xs font-medium` + tombol `+` untuk tambah keahlian saat mode edit) dan deretan ikon tautan monokrom (GitHub, LinkedIn, Demo).
    7. **Daftar Terstruktur (`Prestasi & Sertifikasi` / `Pengalaman Asprak`):** Item berbaris dengan kotak ikon/logo kecil (`size-9 shrink-0 rounded-lg border border-border bg-muted/40 flex items-center justify-center`), judul tebal, sub-baris penyelenggara/mata kuliah, rentang tahun (`text-xs text-muted-foreground`), dan ikon edit pensil di sisi kanan pada mode pemilik.

---

## 5. Pemetaan Komponen `shadcn/ui` & Komponen Domain

### 5.1 Komponen `shadcn/ui` Tersedia (`resources/js/components/ui/`)

| Komponen                 | Lokasi File                            | Pemakaian di CSE.hub                                                 |
| :----------------------- | :------------------------------------- | :------------------------------------------------------------------- |
| `Alert`                  | `ui/alert.tsx`                         | Info status verifikasi, catatan revisi kurasi skripsi                |
| `Avatar`                 | `ui/avatar.tsx`                        | Foto profil Mahasiswa, Dosen, dan pengulas karya                     |
| `Badge`                  | `ui/badge.tsx`                         | _Skill tag_, kategori karya, status kurasi & seleksi Asprak          |
| `Breadcrumb`             | `ui/breadcrumb.tsx`                    | Navigasi hierarki di header halaman & `AppSidebarLayout`             |
| `Button`                 | `ui/button.tsx`                        | CTA utama, aksi form, tombol unduh & filter                          |
| `Card`                   | `ui/card.tsx`                          | Kartu profil sidebar kanan, etalase karya, kartu lowongan Asprak     |
| `Checkbox`               | `ui/checkbox.tsx`                      | Multi-filter kategori/keahlian dan konfirmasi syarat                 |
| `Collapsible`            | `ui/collapsible.tsx`                   | Grup filter sidebar dan detail riwayat                               |
| `Dialog`                 | `ui/dialog.tsx`                        | Modal pratinjau karya, kurasi (_approve/reject_), modal lamar Asprak |
| `DropdownMenu`           | `ui/dropdown-menu.tsx`                 | Menu `⋮` per section, menu aksi baris tabel, dan menu profil         |
| `Input` & `Label`        | `ui/input.tsx`, `ui/label.tsx`         | Pencarian katalog dan seluruh input form                             |
| `NavigationMenu`         | `ui/navigation-menu.tsx`               | Navbar halaman publik (`Public/`)                                    |
| `Select`                 | `ui/select.tsx`                        | Pilihan kategori karya, mata kuliah Asprak, tingkat prestasi         |
| `Separator`              | `ui/separator.tsx`                     | Pemisah antar bagian detail karya dan kartu profil                   |
| `Sheet`                  | `ui/sheet.tsx`                         | Drawer filter mobile & sidebar responsif                             |
| `Sidebar`                | `ui/sidebar.tsx`                       | Navigasi utama dashboard terautentikasi                              |
| `Skeleton`               | `ui/skeleton.tsx`                      | Loading state untuk Inertia _deferred props_ / async fetch           |
| `Sonner`                 | `ui/sonner.tsx`                        | Toast feedback sukses/error dari backend (`Inertia::flash`)          |
| `Spinner`                | `ui/spinner.tsx`                       | Indikator loading tombol submit dan fetch metadata GitHub            |
| `Toggle` / `ToggleGroup` | `ui/toggle.tsx`, `ui/toggle-group.tsx` | Switch view (grid/list) dan filter cepat                             |
| `Tooltip`                | `ui/tooltip.tsx`                       | Keterangan singkat ikon aksi, shortcut, & metadata GitHub            |

### 5.2 Komponen `shadcn/ui` yang Perlu Ditambahkan

Sesuai kebutuhan fitur di `PRD.md`, komponen berikut belum ada di `resources/js/components/ui/` dan perlu ditambahkan via CLI `npx shadcn@latest add ...`:

- **`tabs`** (`Tabs`) — navigasi tab pada detail karya (Deskripsi / Pratinjau / Ulasan) dan profil mahasiswa (Portofolio / Prestasi / Sertifikasi).
- **`table`** (`Table`) — daftar kurasi skripsi, data pelamar Asprak, master data Admin Prodi, dan rekap akreditasi.
- **`textarea`** (`Textarea`) — deskripsi karya, bio portofolio, catatan revisi kurasi Dosen, dan kolom ulasan.

### 5.3 Komponen Domain Bersama (`resources/js/components/cse/`)

Komponen bisnis lintas peran ditempatkan di `resources/js/components/cse/`:

- `work-card.tsx` — kartu etalase karya/media skripsi dengan thumbnail 16:10, kategori, badge status, dan info pembuat.
- `profile-summary-card.tsx` — kartu profil sticky di kolom kanan (cover, avatar, metrik 3 kolom, _skill tags_, metadata, dan daftar prestasi/pengalaman).
- `talent-card.tsx` — kartu ringkas profil mahasiswa pada direktori Talent Hub.
- `status-badge.tsx` — pemetaan warna konsisten untuk status kurasi (`pending`, `approved`, `rejected`) dan lamaran Asprak (`pending`, `reviewed`, `accepted`, `rejected`).
- `skill-tag-list.tsx` — daftar badge keahlian dengan batas tampilan (_overflow `+N`_).
- `review-list.tsx` & `review-form.tsx` — daftar ulasan akademik (Dosen) & pemanfaatan (Pengguna Umum/Mahasiswa).
- `github-meta-card.tsx` — tampilan _stars_, bahasa pemrograman utama, dan pembaruan terakhir repositori.
- `empty-state.tsx` — tampilan kosong standar dengan ikon, pesan, dan CTA opsional.

---

## 6. Tata Letak Halaman per Peran (`resources/js/pages/`)

Resolver `layout(name)` pada `resources/js/app.tsx` memetakan kerangka halaman berdasarkan peran:

| Prefix Halaman         | Layout Wrapper                            | Target Pengguna    | Fokus Struktur Halaman                                                                                                                                  |
| :--------------------- | :---------------------------------------- | :----------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `welcome` & `Public/*` | `PublicLayout` _(atau `AppHeaderLayout`)_ | Guest & Semua User | Topbar sticky + area konten `max-w-7xl mx-auto` + katalog grid 3 kolom / profil 2 kolom asimetris + footer prodi.                                       |
| `auth/*`               | `AuthLayout`                              | Guest              | Layout terpusat bawaan starter kit untuk Login, Register, Reset Password, Verify Email, Two-Factor.                                                     |
| `Mahasiswa/*`          | `PublicLayout` *(Profile-First ala Behance/Dribbble)* | Mahasiswa | Profil portofolio 2 kolom asimetris sebagai halaman utama pasca-login: tab **Karya** (`+ Tambah Karya` & status kurasi skripsi), **Prestasi & Sertifikasi** (`+ Tambah Prestasi` & status verifikasi), tab privat **Lamaran Asprak**, edit *inline* bio & *skill tag*, serta modal CRUD tanpa dashboard sidebar terpisah. |
| `Dosen/*`              | `AppLayout` (`AppSidebarLayout`)          | Dosen              | Sidebar menu (Dashboard, Kurasi Skripsi, Talent Hub Riset, Lowongan & Seleksi Asprak) + tabel kurasi & panel review.                                    |
| `Admin/*`              | `AppLayout` (`AppSidebarLayout`)          | Admin Prodi        | Sidebar menu (Dashboard Statistik, Kurasi Karya, Verifikasi & Rekap Akreditasi, Master Mahasiswa/Dosen/Kategori/Keahlian, Kelola Asprak).               |
| `Umum/*`               | `AppLayout` / `AppHeaderLayout`           | Pengguna Umum      | Fokus ke Katalog Media Pembelajaran terkurasi, riwayat unduhan, dan ulasan yang pernah dikirim.                                                         |
| `settings/*`           | `[AppLayout, SettingsLayout]`             | Semua User Login   | Tetap memakai layout nested bawaan starter kit (`Profile`, `Security`, `Appearance`).                                                                   |

---

## 7. Konvensi Status & Feedback Visual

- **Status Kurasi & Verifikasi (Hemat Warna Semantik):**
    - `Pending` / `Menunggu`: `Badge` netral/amber lembut (`border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-400`).
    - `Approved` / `Terverifikasi` / `Diterima`: aksen hijau lembut (`border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400`) dengan ikon centang (`CheckCircle2`).
    - `Rejected` / `Perlu Revisi` / `Ditolak`: varian `destructive` disertai `Alert` catatan revisi dari Dosen/Admin.
- **Loading & Optimistic Feedback:**
    - Gunakan `Skeleton` saat memuat data tunda (_deferred props_) atau preview GitHub.
    - Tampilkan status `processing` di tombol submit Inertia `<Form>` dan kembalikan flash toast via `Inertia::flash('toast', ...)` agar tampil di `<Toaster />`.

