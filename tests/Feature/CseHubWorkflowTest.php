<?php

use App\Enums\ApplicationStatus;
use App\Enums\CurationStatus;
use App\Enums\VerificationStatus;
use App\Models\Achievement;
use App\Models\Application;
use App\Models\Category;
use App\Models\Opportunity;
use App\Models\Organization;
use App\Models\User;
use App\Models\Work;
use App\Models\WorkExperience;

test('mahasiswa login redirects to profile-first portfolio', function () {
    $mahasiswa = User::factory()->mahasiswa()->create([
        'username' => 'raka-test',
    ]);

    $response = $this->post(route('login.store'), [
        'email' => $mahasiswa->email,
        'password' => 'password',
    ]);

    $this->assertAuthenticated();
    $response->assertRedirect('/profil-saya');

    $this->get(route('profile.me'))
        ->assertRedirect(route('profile.show', 'raka-test'));

    $this->actingAs($mahasiswa)
        ->get(route('mahasiswa.profile.edit'))
        ->assertOk();

    $this->actingAs($mahasiswa)
        ->patch(route('mahasiswa.profile.update'), [
            'name' => 'Raka Updated',
            'headline' => 'Fullstack Learner',
        ])
        ->assertRedirect(route('profile.show', 'raka-test'));

    expect($mahasiswa->fresh()->name)->toBe('Raka Updated');
});

test('mahasiswa can create works and achievements while other users cannot modify them', function () {
    $mahasiswa = User::factory()->mahasiswa()->create();
    $otherMahasiswa = User::factory()->mahasiswa()->create();
    $dosen = User::factory()->dosen()->create();
    $category = Category::factory()->create();

    $this->actingAs($mahasiswa)
        ->post(route('mahasiswa.works.store'), [
            'title' => 'Media Graf Interaktif',
            'category_id' => $category->id,
            'supervisor_id' => $dosen->id,
            'type' => 'aplikasi_web',
            'is_thesis' => false,
            'summary' => 'Ringkasan aplikasi web',
            'description' => 'Deskripsi lengkap aplikasi pembelajaran graf.',
        ])
        ->assertRedirect();

    $work = Work::where('user_id', $mahasiswa->id)->firstOrFail();
    expect($work->status)->toBe(CurationStatus::Pending)
        ->and($work->supervisor_id)->toBe($dosen->id);

    $this->actingAs($otherMahasiswa)
        ->delete(route('mahasiswa.works.destroy', $work))
        ->assertForbidden();

    $this->actingAs($mahasiswa)
        ->post(route('mahasiswa.achievements.store'), [
            'title' => 'Juara 1 Gemastik',
            'organizer' => 'Puspresnas',
            'kind' => 'prestasi',
            'level' => 'nasional',
            'year' => 2025,
        ])
        ->assertRedirect();

    $achievement = Achievement::where('user_id', $mahasiswa->id)->firstOrFail();
    expect($achievement->verification_status)->toBe(VerificationStatus::Pending);
});

test('guests cannot download works while authenticated users can download approved works', function () {
    $work = Work::factory()->create([
        'status' => CurationStatus::Approved,
        'downloads_count' => 10,
    ]);

    $this->get(route('works.download', $work->slug))
        ->assertRedirect(route('login'));

    $umum = User::factory()->create();

    $this->actingAs($umum)
        ->get(route('works.download', $work->slug))
        ->assertRedirect();

    expect($work->fresh()->downloads_count)->toBe(11);
});

test('only assigned supervisor or admin can curate works and non-assigned dosen or mahasiswa is forbidden', function () {
    $supervisor = User::factory()->dosen()->create();
    $otherDosen = User::factory()->dosen()->create();
    $mahasiswa = User::factory()->mahasiswa()->create();
    $work = Work::factory()->pending()->create([
        'supervisor_id' => $supervisor->id,
    ]);

    $this->actingAs($mahasiswa)
        ->patch(route('dosen.curations.update', $work), [
            'status' => 'approved',
        ])
        ->assertForbidden();

    $this->actingAs($otherDosen)
        ->patch(route('dosen.curations.update', $work), [
            'status' => 'approved',
        ])
        ->assertForbidden();

    $this->actingAs($supervisor)
        ->patch(route('dosen.curations.update', $work), [
            'status' => 'rejected',
            'curation_note' => 'Lengkapi panduan penggunaan di berkas ZIP.',
        ])
        ->assertRedirect();

    expect($work->fresh()->status)->toBe(CurationStatus::Rejected)
        ->and($work->fresh()->curation_note)->toContain('panduan');

    $student = $work->user;
    expect($student->unreadNotifications()->count())->toBe(1);

    $this->actingAs($student)
        ->post(route('notifications.read-all'))
        ->assertRedirect();

    expect($student->fresh()->unreadNotifications()->count())->toBe(0);
});

test('mahasiswa can apply for asprak and dosen can review application', function () {
    $dosen = User::factory()->dosen()->create();
    $mahasiswa = User::factory()->mahasiswa()->create();
    $opportunity = Opportunity::factory()->create([
        'created_by' => $dosen->id,
        'is_open' => true,
    ]);

    $this->actingAs($mahasiswa)
        ->post(route('opportunities.apply', $opportunity->slug), [
            'motivation' => 'Siap membantu praktikum pemrograman.',
        ])
        ->assertRedirect();

    $application = Application::where('opportunity_id', $opportunity->id)
        ->where('user_id', $mahasiswa->id)
        ->firstOrFail();

    expect($application->status)->toBe(ApplicationStatus::Pending);

    $this->actingAs($dosen)
        ->patch(route('dosen.applications.review', $application), [
            'status' => 'accepted',
            'reviewer_note' => 'Portofolio sesuai kebutuhan praktikum.',
        ])
        ->assertRedirect();

    expect($application->fresh()->status)->toBe(ApplicationStatus::Accepted);
});

test('admin can verify achievements and export accreditation csv while non-admin is forbidden', function () {
    $admin = User::factory()->admin()->create();
    $dosen = User::factory()->dosen()->create();
    $achievement = Achievement::factory()->pending()->create();

    $this->actingAs($dosen)
        ->get(route('admin.dashboard'))
        ->assertForbidden();

    $this->actingAs($admin)
        ->patch(route('admin.accreditation.verify', $achievement), [
            'verification_status' => 'verified',
        ])
        ->assertRedirect();

    expect($achievement->fresh()->verification_status)->toBe(VerificationStatus::Verified);

    $exportResponse = $this->actingAs($admin)
        ->get(route('admin.accreditation.export'));

    $exportResponse->assertOk();
    expect($exportResponse->headers->get('content-type'))->toContain('text/csv');
});

test('mahasiswa can manage work experiences, organizations, and open ats cv builder', function () {
    $mahasiswa = User::factory()->mahasiswa()->create([
        'username' => 'cv-builder-student',
    ]);
    $otherMahasiswa = User::factory()->mahasiswa()->create([
        'username' => 'other-student',
    ]);

    $this->actingAs($mahasiswa)
        ->post(route('mahasiswa.experiences.store'), [
            'role' => 'Frontend Developer Intern',
            'company' => 'PT Teknologi Nusantara',
            'employment_type' => 'magang',
            'location' => 'Bandung',
            'start_date' => '2025-01-01',
            'end_date' => '2025-06-30',
            'is_current' => false,
            'description' => "Membangun dashboard React.\nMengoptimalkan performa antarmuka.",
        ])
        ->assertRedirect();

    $experience = WorkExperience::where('user_id', $mahasiswa->id)->firstOrFail();
    expect($experience->role)->toBe('Frontend Developer Intern');

    $this->actingAs($mahasiswa)
        ->patch(route('mahasiswa.experiences.update', $experience), [
            'role' => 'Fullstack Developer Intern',
            'company' => 'PT Teknologi Nusantara',
            'employment_type' => 'magang',
            'location' => 'Bandung (Hybrid)',
            'start_date' => '2025-01-01',
            'is_current' => true,
            'description' => 'Membangun aplikasi Laravel & React.',
        ])
        ->assertRedirect();

    expect($experience->fresh()->role)->toBe('Fullstack Developer Intern');
    expect($experience->fresh()->is_current)->toBeTrue();
    expect($experience->fresh()->end_date)->toBeNull();

    $this->actingAs($otherMahasiswa)
        ->delete(route('mahasiswa.experiences.destroy', $experience))
        ->assertForbidden();

    $this->actingAs($mahasiswa)
        ->post(route('mahasiswa.organizations.store'), [
            'name' => 'BEM Kemakom FPMIPA UPI',
            'position' => 'Kepala Departemen Riset & Teknologi',
            'location' => 'Bandung',
            'start_date' => '2024-02-01',
            'is_current' => true,
            'description' => 'Mengelola program pelatihan pemrograman mahasiswa.',
        ])
        ->assertRedirect();

    $organization = Organization::where('user_id', $mahasiswa->id)->firstOrFail();
    expect($organization->name)->toBe('BEM Kemakom FPMIPA UPI');

    $this->actingAs($otherMahasiswa)
        ->delete(route('mahasiswa.organizations.destroy', $organization))
        ->assertForbidden();

    $this->actingAs($mahasiswa)
        ->get(route('profile.show', $mahasiswa->username))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('Public/Talent/Show')
            ->has('workExperiences', 1)
            ->has('organizations', 1)
        );

    $this->actingAs($mahasiswa)
        ->get(route('mahasiswa.cv.show'))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('Mahasiswa/CvBuilder')
            ->has('workExperiences', 1)
            ->has('organizations', 1)
        );

    $this->actingAs($mahasiswa)
        ->delete(route('mahasiswa.experiences.destroy', $experience))
        ->assertRedirect();
    $this->actingAs($mahasiswa)
        ->delete(route('mahasiswa.organizations.destroy', $organization))
        ->assertRedirect();

    expect(WorkExperience::where('user_id', $mahasiswa->id)->count())->toBe(0);
    expect(Organization::where('user_id', $mahasiswa->id)->count())->toBe(0);
});
