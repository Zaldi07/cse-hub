<?php

namespace Database\Seeders;

use App\Enums\ApplicationStatus;
use App\Enums\CurationStatus;
use App\Enums\OpportunityType;
use App\Enums\UserRole;
use App\Enums\VerificationStatus;
use App\Enums\WorkType;
use App\Models\Achievement;
use App\Models\Application;
use App\Models\Category;
use App\Models\Opportunity;
use App\Models\Organization;
use App\Models\Review;
use App\Models\Skill;
use App\Models\User;
use App\Models\Work;
use App\Models\WorkExperience;
use App\Notifications\ThesisCuratedNotification;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    public function run(): void
    {
        $password = Hash::make('password');

        $admin = User::create([
            'name' => 'Admin Prodi Pilkom',
            'username' => 'admin-pilkom',
            'email' => 'admin@upi.edu',
            'password' => $password,
            'email_verified_at' => now(),
            'role' => UserRole::Admin,
            'headline' => 'Administrator Program Studi Pendidikan Ilmu Komputer FPMIPA UPI',
            'location' => 'Bandung, Indonesia',
            'is_verified' => true,
        ]);

        $dosenRasim = User::create([
            'name' => 'Dr. Rasim, M.T.',
            'username' => 'rasim-upi',
            'email' => 'dosen@upi.edu',
            'password' => $password,
            'email_verified_at' => now(),
            'role' => UserRole::Dosen,
            'nip' => '197804122005011002',
            'headline' => 'Dosen Pendidikan Ilmu Komputer · Pemrograman Internet',
            'location' => 'Bandung, Indonesia',
            'is_verified' => true,
        ]);

        $dosenHerbert = User::create([
            'name' => 'Herbert Siregar, M.T.',
            'username' => 'herbert-upi',
            'email' => 'herbert@upi.edu',
            'password' => $password,
            'email_verified_at' => now(),
            'role' => UserRole::Dosen,
            'nip' => '198108192008121001',
            'headline' => 'Dosen Pendidikan Ilmu Komputer · Rekayasa Perangkat Lunak',
            'location' => 'Bandung, Indonesia',
            'is_verified' => true,
        ]);

        $umum = User::create([
            'name' => 'Budi Santoso (Guru SMA)',
            'username' => 'budi-guru-sma',
            'email' => 'umum@example.com',
            'password' => $password,
            'email_verified_at' => now(),
            'role' => UserRole::Umum,
            'headline' => 'Guru Informatika SMA Negeri di Jawa Barat',
            'location' => 'Bandung, Indonesia',
            'is_verified' => false,
        ]);

        $skillNames = [
            'Laravel',
            'React',
            'TypeScript',
            'Python',
            'UI/UX Design',
            'Machine Learning',
            'Tailwind CSS',
            'C++',
            'SQL',
        ];

        $skills = collect($skillNames)->mapWithKeys(function (string $name): array {
            $skill = Skill::create([
                'name' => $name,
                'slug' => Str::slug($name),
            ]);

            return [$name => $skill];
        });

        $categories = collect([
            'Media Skripsi' => 'Media pembelajaran interaktif hasil penelitian skripsi mahasiswa.',
            'Aplikasi Web' => 'Sistem informasi dan aplikasi berbasis web modern.',
            'Gim Edukasi' => 'Permainan edukatif untuk menunjang pemahaman konsep informatika.',
            'Desain UI/UX' => 'Purwarupa antarmuka pengguna dan sistem desain.',
            'Proyek Riset' => 'Eksperimen komputasi, AI, dan pengolahan data.',
        ])->mapWithKeys(function (string $description, string $name): array {
            $category = Category::create([
                'name' => $name,
                'slug' => Str::slug($name),
                'description' => $description,
            ]);

            return [$name => $category];
        });

        $zaldi = User::create([
            'name' => 'Zaldi Nugraha',
            'username' => 'zaldi-nugraha',
            'email' => 'zaldi@upi.edu',
            'password' => $password,
            'email_verified_at' => now(),
            'role' => UserRole::Mahasiswa,
            'nim' => '2104812',
            'angkatan' => 2021,
            'headline' => 'Visualisasi interaktif algoritma graf dan struktur data.',
            'bio' => 'Mahasiswa tingkat akhir Pendidikan Ilmu Komputer UPI yang berfokus pada pengembangan media pembelajaran visualisasi algoritma untuk siswa SMA.',
            'avatar' => '/images/user_profil/Zaldi Nugraha.jpg',
            'location' => 'Bandung, Indonesia',
            'github_url' => 'https://github.com/upi-pilkom/algovis',
            'linkedin_url' => 'https://linkedin.com/in/zaldi-nugraha',
            'is_verified' => true,
        ]);
        $zaldi->skills()->sync([$skills['TypeScript']->id, $skills['React']->id, $skills['Tailwind CSS']->id, $skills['Laravel']->id]);

        $dhafin = User::create([
            'name' => 'Dhafin Jr',
            'username' => 'dhafin-jr',
            'email' => 'dhafin@upi.edu',
            'password' => $password,
            'email_verified_at' => now(),
            'role' => UserRole::Mahasiswa,
            'nim' => '2201842',
            'angkatan' => 2022,
            'headline' => 'Pengembang gim edukasi Python untuk siswa SMP–SMA.',
            'bio' => 'Tertarik pada gamifikasi pembelajaran pemrograman dasar dan desain pengalaman belajar interaktif.',
            'avatar' => '/images/user_profil/Dhafin Jr.jpg',
            'location' => 'Bandung, Indonesia',
            'github_url' => 'https://github.com/upi-pilkom/pyquest',
            'is_verified' => true,
        ]);
        $dhafin->skills()->sync([$skills['Python']->id, $skills['UI/UX Design']->id]);

        $rafli = User::create([
            'name' => 'Rafli',
            'username' => 'rafli',
            'email' => 'rafli@upi.edu',
            'password' => $password,
            'email_verified_at' => now(),
            'role' => UserRole::Mahasiswa,
            'nim' => '2203410',
            'angkatan' => 2022,
            'headline' => 'Simulator gerbang logika dan perangkat ajar Informatika.',
            'bio' => 'Mengembangkan perangkat ajar digital berbasis web untuk materi sistem komputer dan arsitektur dasar.',
            'avatar' => '/images/user_profil/Rafli.jpg',
            'location' => 'Cimahi, Indonesia',
            'github_url' => 'https://github.com/upi-pilkom/logicgate',
            'is_verified' => true,
        ]);
        $rafli->skills()->sync([$skills['TypeScript']->id, $skills['React']->id]);

        $ridwan = User::create([
            'name' => 'Ridwan Ramadhan',
            'username' => 'ridwan-ramadhan',
            'email' => 'ridwan@upi.edu',
            'password' => $password,
            'email_verified_at' => now(),
            'role' => UserRole::Mahasiswa,
            'nim' => '2201940',
            'angkatan' => 2022,
            'headline' => 'Web developer Laravel & React untuk sistem akademik.',
            'bio' => 'Aktif membangun sistem informasi berbasis Laravel, Inertia, dan React serta menjadi asisten praktikum Pemrograman Internet.',
            'avatar' => '/images/user_profil/Ridwan Ramadhan.jpg',
            'location' => 'Bandung, Indonesia',
            'github_url' => 'https://github.com/upi-pilkom/ridwan-ramadhan',
            'is_verified' => true,
        ]);
        $ridwan->skills()->sync([$skills['Laravel']->id, $skills['React']->id, $skills['TypeScript']->id, $skills['SQL']->id]);

        $thareq = User::create([
            'name' => 'Thareq Hanne',
            'username' => 'thareq-hanne',
            'email' => 'thareq@upi.edu',
            'password' => $password,
            'email_verified_at' => now(),
            'role' => UserRole::Mahasiswa,
            'nim' => '2203105',
            'angkatan' => 2022,
            'headline' => 'Desainer UI/UX untuk media belajar dan aplikasi web.',
            'bio' => 'Fokus pada riset pengguna, perancangan design system, dan antarmuka aplikasi pendidikan yang inklusif.',
            'avatar' => '/images/user_profil/Thareq Hanne.jpg',
            'location' => 'Bandung, Indonesia',
            'is_verified' => true,
        ]);
        $thareq->skills()->sync([$skills['UI/UX Design']->id, $skills['Tailwind CSS']->id, $skills['React']->id]);

        $najril = User::create([
            'name' => 'King Najril',
            'username' => 'king-najril',
            'email' => 'najril@upi.edu',
            'password' => $password,
            'email_verified_at' => now(),
            'role' => UserRole::Mahasiswa,
            'nim' => '2305118',
            'angkatan' => 2023,
            'headline' => 'Pengolahan citra dan machine learning berbasis Python.',
            'bio' => 'Meneliti penerapan computer vision untuk evaluasi lembar kerja siswa secara otomatis.',
            'avatar' => '/images/user_profil/King Najril.jpg',
            'location' => 'Bandung, Indonesia',
            'is_verified' => true,
        ]);
        $najril->skills()->sync([$skills['Python']->id, $skills['Machine Learning']->id]);

        $firdaus = User::create([
            'name' => 'Firdaus',
            'username' => 'firdaus',
            'email' => 'firdaus@upi.edu',
            'password' => $password,
            'email_verified_at' => now(),
            'role' => UserRole::Mahasiswa,
            'nim' => '2304120',
            'angkatan' => 2023,
            'headline' => 'Backend engineer Laravel & perancangan basis data relasional.',
            'bio' => 'Berfokus pada pengembangan REST API, optimasi kueri SQL, dan integrasi sistem informasi kampus.',
            'avatar' => '/images/user_profil/firdaus.jpg',
            'location' => 'Bandung, Indonesia',
            'is_verified' => true,
        ]);
        $firdaus->skills()->sync([$skills['Laravel']->id, $skills['SQL']->id, $skills['C++']->id]);

        $yaristunal = User::create([
            'name' => 'Yaristunal Firdaus',
            'username' => 'yaristunal-firdaus',
            'email' => 'yaristunal@upi.edu',
            'password' => $password,
            'email_verified_at' => now(),
            'role' => UserRole::Mahasiswa,
            'nim' => '2304288',
            'angkatan' => 2023,
            'headline' => 'Frontend developer React & antarmuka interaktif berbasis web.',
            'bio' => 'Mengembangkan aplikasi web interaktif dengan fokus pada performa antarmuka dan aksesibilitas.',
            'avatar' => '/images/user_profil/Yaristunal firdaus.jpg',
            'location' => 'Bandung, Indonesia',
            'is_verified' => true,
        ]);
        $yaristunal->skills()->sync([$skills['React']->id, $skills['TypeScript']->id, $skills['Tailwind CSS']->id]);

        WorkExperience::create([
            'user_id' => $zaldi->id,
            'role' => 'Asisten Praktikum Struktur Data & Algoritma',
            'company' => 'Lab Komputer FPMIPA UPI',
            'employment_type' => 'asisten',
            'location' => 'Bandung',
            'start_date' => '2024-09-01',
            'is_current' => true,
            'description' => "Membimbing 40+ mahasiswa pada praktikum struktur data graf dan pohon.\nMenyusun modul latihan interaktif serta evaluasi proyek akhir.",
        ]);

        Organization::create([
            'user_id' => $zaldi->id,
            'name' => 'BEM Kemakom FPMIPA UPI',
            'position' => 'Kepala Departemen Riset & Teknologi',
            'location' => 'Bandung',
            'start_date' => '2024-02-01',
            'end_date' => '2025-01-31',
            'is_current' => false,
            'description' => "Mengoordinasikan pelatihan pemrograman web untuk 120+ mahasiswa baru.\nMenginisiasi showcase karya mahasiswa tingkat program studi.",
        ]);

        WorkExperience::create([
            'user_id' => $ridwan->id,
            'role' => 'Asisten Praktikum Pemrograman Internet',
            'company' => 'Lab Komputer FPMIPA UPI',
            'employment_type' => 'asisten',
            'location' => 'Bandung',
            'start_date' => '2025-02-01',
            'is_current' => true,
            'description' => "Mendampingi praktikum Laravel, Inertia.js, dan React untuk 3 kelas.\nMeninjau kualitas kode dan arsitektur basis data proyek mahasiswa.",
        ]);

        $algovis = Work::create([
            'user_id' => $zaldi->id,
            'category_id' => $categories['Media Skripsi']->id,
            'supervisor_id' => $dosenRasim->id,
            'title' => 'AlgoVis: Struktur Data & Graf',
            'slug' => 'algovis-struktur-data-graf',
            'type' => WorkType::MediaSkripsi,
            'is_thesis' => true,
            'summary' => 'Visualisasi interaktif algoritma graf, DFS/BFS, dan lintasan terpendek Dijkstra untuk siswa SMA.',
            'description' => "AlgoVis adalah media pembelajaran interaktif berbasis web hasil penelitian skripsi di Prodi Pendidikan Ilmu Komputer UPI.\n\nGuru dan siswa dapat menyusun graf secara langsung di kanvas, menjalankan simulasi langkah demi langkah untuk BFS, DFS, dan algoritma Dijkstra, serta memantau perubahan antrean/tabel jarak secara real-time.",
            'thumbnail_path' => '/images/tumbnail/algovist.png',
            'media_file_path' => 'works/media/algovis-paket-ajar.zip',
            'demo_url' => 'https://algovis.cse-hub.test',
            'repo_url' => 'https://github.com/upi-pilkom/algovis',
            'primary_language' => 'TypeScript',
            'github_stars' => 42,
            'github_synced_at' => now(),
            'status' => CurationStatus::Approved,
            'curation_note' => 'Media ajar lengkap dengan LKPD dan siap digunakan guru Informatika SMA.',
            'curated_by' => $dosenRasim->id,
            'curated_at' => now()->subDays(12),
            'downloads_count' => 318,
        ]);

        $pyquest = Work::create([
            'user_id' => $dhafin->id,
            'category_id' => $categories['Gim Edukasi']->id,
            'supervisor_id' => $dosenHerbert->id,
            'title' => 'PyQuest: Python Dasar',
            'slug' => 'pyquest-python-dasar',
            'type' => WorkType::GimEdukasi,
            'is_thesis' => true,
            'summary' => 'Gim petualangan berbasis teka-teki logika untuk mengenalkan percabangan dan perulangan Python.',
            'description' => "PyQuest dirancang untuk membantu siswa SMP dan SMA memahami konsep dasar pemrograman Python melalui tantangan bertahap.\n\nSetiap level melatih penyusunan logika kondisi, loop, dan fungsi dengan umpan balik instan.",
            'thumbnail_path' => '/images/tumbnail/pyquest.png',
            'media_file_path' => 'works/media/pyquest-installer.zip',
            'demo_url' => 'https://pyquest.cse-hub.test',
            'repo_url' => 'https://github.com/upi-pilkom/pyquest',
            'primary_language' => 'Python',
            'github_stars' => 51,
            'github_synced_at' => now(),
            'status' => CurationStatus::Approved,
            'curation_note' => 'Terverifikasi layak untuk modul pengayaan praktikum dasar.',
            'curated_by' => $dosenHerbert->id,
            'curated_at' => now()->subDays(8),
            'downloads_count' => 409,
        ]);

        $logicgate = Work::create([
            'user_id' => $rafli->id,
            'category_id' => $categories['Media Skripsi']->id,
            'supervisor_id' => $dosenRasim->id,
            'title' => 'LogicGate Studio',
            'slug' => 'logicgate-studio',
            'type' => WorkType::MediaSkripsi,
            'is_thesis' => true,
            'summary' => 'Simulator rangkaian gerbang logika AND, OR, XOR, dan tabel kebenaran otomatis di browser.',
            'description' => "LogicGate Studio memfasilitasi praktikum rangkaian logika digital tanpa perlu perangkat keras fisik.\n\nDilengkapi pembangkit tabel kebenaran otomatis dan ekspor lembar praktikum.",
            'thumbnail_path' => '/images/tumbnail/logicGate.png',
            'media_file_path' => 'works/media/logicgate-studio.zip',
            'demo_url' => 'https://logicgate.cse-hub.test',
            'repo_url' => 'https://github.com/upi-pilkom/logicgate',
            'primary_language' => 'TypeScript',
            'github_stars' => 29,
            'github_synced_at' => now(),
            'status' => CurationStatus::Approved,
            'curation_note' => 'Disetujui untuk rilis terbuka pada katalog media skripsi.',
            'curated_by' => $dosenRasim->id,
            'curated_at' => now()->subDays(5),
            'downloads_count' => 214,
        ]);

        Work::create([
            'user_id' => $ridwan->id,
            'category_id' => $categories['Aplikasi Web']->id,
            'supervisor_id' => $dosenRasim->id,
            'title' => 'SimLab: Manajemen Praktikum FPMIPA',
            'slug' => 'simlab-manajemen-praktikum',
            'type' => WorkType::AplikasiWeb,
            'is_thesis' => false,
            'summary' => 'Sistem penjadwalan lab komputer, presensi asisten, dan rekap nilai praktikum terpadu.',
            'description' => 'Aplikasi web berbasis Laravel dan React untuk memantau jadwal ruang lab serta kehadiran asisten praktikum per semester.',
            'thumbnail_path' => '/images/tumbnail/simlab.png',
            'demo_url' => 'https://simlab.cse-hub.test',
            'repo_url' => 'https://github.com/upi-pilkom/simlab',
            'primary_language' => 'PHP',
            'github_stars' => 18,
            'github_synced_at' => now(),
            'status' => CurationStatus::Approved,
            'curation_note' => 'Disetujui dosen pembimbing untuk dipublikasikan pada katalog karya.',
            'curated_by' => $dosenRasim->id,
            'curated_at' => now()->subDays(4),
            'downloads_count' => 47,
        ]);

        Work::create([
            'user_id' => $thareq->id,
            'category_id' => $categories['Desain UI/UX']->id,
            'supervisor_id' => $dosenHerbert->id,
            'title' => 'EduKit Design System: Aksesibilitas Siswa',
            'slug' => 'edukit-design-system',
            'type' => WorkType::UiUx,
            'is_thesis' => false,
            'summary' => 'Kumpulan komponen UI ramah kontras tinggi dan navigasi keyboard untuk aplikasi belajar daring.',
            'description' => 'Sistem desain yang disusun dari hasil pengujian usability pada 30 siswa SMA di Kota Bandung.',
            'thumbnail_path' => '/images/tumbnail/edukit.png',
            'demo_url' => 'https://figma.com/@upi-pilkom',
            'status' => CurationStatus::Approved,
            'curation_note' => 'Disetujui dosen pembimbing untuk katalog desain UI/UX.',
            'curated_by' => $dosenHerbert->id,
            'curated_at' => now()->subDays(3),
            'downloads_count' => 63,
        ]);

        Work::create([
            'user_id' => $najril->id,
            'category_id' => $categories['Proyek Riset']->id,
            'supervisor_id' => $dosenRasim->id,
            'title' => 'Korektor Lembar Jawaban Pilihan Ganda Berbasis OpenCV',
            'slug' => 'korektor-ljp-opencv',
            'type' => WorkType::MediaSkripsi,
            'is_thesis' => true,
            'summary' => 'Purwarupa media evaluasi ujian luring berbasis kamera webcam untuk guru sekolah.',
            'description' => 'Aplikasi desktop Python + OpenCV yang mendeteksi isian lembar jawab secara cepat dengan ekspor nilai ke CSV.',
            'thumbnail_path' => '/images/tumbnail/pyquest.png',
            'media_file_path' => 'works/media/korektor-ljp.zip',
            'repo_url' => 'https://github.com/upi-pilkom/korektor-ljp',
            'primary_language' => 'Python',
            'github_stars' => 14,
            'github_synced_at' => now(),
            'status' => CurationStatus::Pending,
            'downloads_count' => 0,
        ]);

        Achievement::create([
            'user_id' => $zaldi->id,
            'title' => 'Juara 1 Inovasi Media Pembelajaran GEMASTIK',
            'organizer' => 'Puspresnas Kemendikbudristek',
            'kind' => 'prestasi',
            'level' => 'nasional',
            'year' => 2025,
            'credential_url' => 'https://puspresnas.kemdikbud.go.id',
            'verification_status' => VerificationStatus::Verified,
            'verified_by' => $admin->id,
            'verified_at' => now()->subDays(20),
        ]);

        Achievement::create([
            'user_id' => $ridwan->id,
            'title' => 'Sertifikasi Junior Web Developer BNSP',
            'organizer' => 'LSP Informatika Nasional',
            'kind' => 'sertifikasi',
            'level' => 'nasional',
            'year' => 2025,
            'credential_url' => 'https://bnsp.go.id',
            'verification_status' => VerificationStatus::Verified,
            'verified_by' => $admin->id,
            'verified_at' => now()->subDays(15),
        ]);

        Achievement::create([
            'user_id' => $dhafin->id,
            'title' => 'Finalis Lomba Pengembangan Gim Edukasi UPI',
            'organizer' => 'FPMIPA UPI',
            'kind' => 'prestasi',
            'level' => 'kampus',
            'year' => 2025,
            'verification_status' => VerificationStatus::Pending,
        ]);

        Achievement::create([
            'user_id' => $thareq->id,
            'title' => 'Juara 2 UI/UX Design Competition TechFest',
            'organizer' => 'Himpunan Mahasiswa Ilmu Komputer',
            'kind' => 'prestasi',
            'level' => 'provinsi',
            'year' => 2025,
            'verification_status' => VerificationStatus::Pending,
        ]);

        $asprakPi = Opportunity::create([
            'created_by' => $dosenRasim->id,
            'type' => OpportunityType::Asprak,
            'title' => 'Asprak Pemrograman Internet',
            'slug' => 'asprak-pemrograman-internet',
            'organization' => 'Lab Komputer FPMIPA',
            'course_name' => 'Pemrograman Internet',
            'location' => 'Kampus UPI, Bandung',
            'highlight' => 'Dr. Rasim, M.T.',
            'quota' => 4,
            'tags' => ['Praktikum', 'Semester 4–6', 'Laravel & React', '4 Kuota'],
            'description' => 'Mendampingi mahasiswa selama sesi praktikum Pemrograman Internet, memeriksa tugas mingguan, serta membimbing proyek akhir Laravel + React.',
            'requirements' => 'Mahasiswa aktif Pilkom minimal semester 4, lulus Pemrograman Web dengan nilai minimal A-.',
            'deadline' => now()->addWeeks(3),
            'is_open' => true,
        ]);

        $asprakSda = Opportunity::create([
            'created_by' => $dosenHerbert->id,
            'type' => OpportunityType::Asprak,
            'title' => 'Asprak Struktur Data & Algoritma',
            'slug' => 'asprak-struktur-data-algoritma',
            'organization' => 'Lab Rekayasa Perangkat Lunak',
            'course_name' => 'Struktur Data & Algoritma',
            'location' => 'Kampus UPI, Bandung',
            'highlight' => 'Herbert Siregar, M.T.',
            'quota' => 6,
            'tags' => ['Praktikum', 'Semester 4–6', 'C++ / Python', '6 Kuota'],
            'description' => 'Membantu pelaksanaan praktikum Struktur Data dan Algoritma serta menilai implementasi struktur data mahasiswa.',
            'requirements' => 'Memahami C++ atau Python dengan baik dan memiliki portofolio proyek relevan di CSE.hub.',
            'deadline' => now()->addWeeks(2),
            'is_open' => true,
        ]);

        Opportunity::create([
            'created_by' => $dosenRasim->id,
            'type' => OpportunityType::Asprak,
            'title' => 'Asprak Sistem Basis Data',
            'slug' => 'asprak-sistem-basis-data',
            'organization' => 'Lab Basis Data FPMIPA',
            'course_name' => 'Sistem Basis Data',
            'location' => 'Kampus UPI, Bandung',
            'highlight' => 'Yudi Wibisono, M.T.',
            'quota' => 4,
            'tags' => ['Praktikum', 'Semester 4–6', 'SQL & ERD', '4 Kuota'],
            'description' => 'Membimbing perancangan skema relasional, normalisasi, dan query SQL pada praktikum Basis Data.',
            'requirements' => 'Lulus mata kuliah Sistem Basis Data dengan nilai A.',
            'deadline' => now()->addWeeks(4),
            'is_open' => true,
        ]);

        Opportunity::create([
            'created_by' => $admin->id,
            'type' => OpportunityType::Alumni,
            'title' => 'Junior Full-Stack Developer',
            'slug' => 'alumni-junior-full-stack-developer',
            'organization' => 'Mitra EdTech Bandung',
            'location' => 'Bandung, Hybrid',
            'highlight' => 'Rp 7–10 Jt/bln',
            'tags' => ['Full-time', 'Lulusan Baru', 'TypeScript', 'Portofolio Aktif'],
            'description' => 'Kesempatan berkarier bagi alumni Pendidikan Ilmu Komputer UPI untuk membangun platform asesmen pembelajaran.',
            'requirements' => 'Menguasai Laravel atau Node.js dan React/TypeScript, melampirkan portofolio karya.',
            'external_url' => 'https://karir.edtech-bandung.example/fullstack',
            'deadline' => now()->addMonth(),
            'is_open' => true,
        ]);

        Opportunity::create([
            'created_by' => $admin->id,
            'type' => OpportunityType::Alumni,
            'title' => 'Guru Informatika SMA/SMK',
            'slug' => 'alumni-guru-informatika',
            'organization' => 'Sekolah Mitra UPI',
            'location' => 'Jawa Barat',
            'highlight' => 'Penempatan Tetap',
            'tags' => ['Full-time', 'Alumni Pilkom', 'Kurikulum Merdeka', 'Media Ajar'],
            'description' => 'Rekrutmen guru Informatika untuk SMA/SMK mitra UPI dengan kemampuan penyusunan media ajar interaktif.',
            'requirements' => 'Lulusan S1 Pendidikan Ilmu Komputer UPI.',
            'external_url' => 'https://sekolahmitra.upi.example/rekrutmen',
            'deadline' => now()->addMonth(),
            'is_open' => true,
        ]);

        Opportunity::create([
            'created_by' => $admin->id,
            'type' => OpportunityType::Alumni,
            'title' => 'Product & UI/UX Designer',
            'slug' => 'alumni-product-uiux-designer',
            'organization' => 'Studio Digital Mitra',
            'location' => 'Jakarta / Remote',
            'highlight' => 'Rp 6–9 Jt/bln',
            'tags' => ['Full-time', 'Junior Level', 'Design System', 'Remote Friendly'],
            'description' => 'Merancang alur produk digital dan menjaga konsistensi design system pada aplikasi klien.',
            'requirements' => 'Memiliki minimal 3 studi kasus UI/UX di portofolio CSE.hub.',
            'external_url' => 'https://studiodigital.example/careers/uiux',
            'deadline' => now()->addMonth(),
            'is_open' => true,
        ]);

        Application::create([
            'opportunity_id' => $asprakPi->id,
            'user_id' => $ridwan->id,
            'motivation' => 'Saya telah mengembangkan beberapa aplikasi Laravel + React di CSE.hub dan siap membimbing adik tingkat selama praktikum.',
            'status' => ApplicationStatus::Accepted,
            'reviewer_note' => 'Portofolio SimLab dan pengalaman pemrograman web sangat relevan.',
            'reviewed_by' => $dosenRasim->id,
            'reviewed_at' => now()->subDays(2),
        ]);

        Application::create([
            'opportunity_id' => $asprakSda->id,
            'user_id' => $zaldi->id,
            'motivation' => 'Sebagai pengembang AlgoVis, saya terbiasa menjelaskan konsep graf dan struktur data secara visual.',
            'status' => ApplicationStatus::Pending,
        ]);

        Review::create([
            'work_id' => $algovis->id,
            'user_id' => $dosenRasim->id,
            'rating' => 5,
            'comment' => 'Visualisasi step-by-step algoritma Dijkstra sangat membantu pemahaman kompleksitas lintasan terpendek.',
            'is_academic' => true,
        ]);

        Review::create([
            'work_id' => $algovis->id,
            'user_id' => $umum->id,
            'rating' => 5,
            'comment' => 'Sudah kami pakai di kelas XI Informatika. Siswa jauh lebih cepat paham perbedaan BFS dan DFS.',
            'is_academic' => false,
        ]);

        Review::create([
            'work_id' => $pyquest->id,
            'user_id' => $umum->id,
            'rating' => 5,
            'comment' => 'Tantangan levelnya runtut untuk pengenalan Python pertama kali di kelas X.',
            'is_academic' => false,
        ]);

        $zaldi->notify(new ThesisCuratedNotification($algovis, $dosenRasim->name));
    }
}
