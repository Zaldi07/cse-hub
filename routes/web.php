<?php

use App\Http\Controllers\Admin\AccreditationController;
use App\Http\Controllers\Admin\DashboardController as AdminDashboardController;
use App\Http\Controllers\Admin\MasterDataController;
use App\Http\Controllers\Dosen\CurationController;
use App\Http\Controllers\Dosen\DashboardController as DosenDashboardController;
use App\Http\Controllers\Dosen\OpportunityController as DosenOpportunityController;
use App\Http\Controllers\Dosen\TalentController as DosenTalentController;
use App\Http\Controllers\Mahasiswa\AchievementController;
use App\Http\Controllers\Mahasiswa\CvAiController;
use App\Http\Controllers\Mahasiswa\OrganizationController;
use App\Http\Controllers\Mahasiswa\PortfolioController;
use App\Http\Controllers\Mahasiswa\WorkController;
use App\Http\Controllers\Mahasiswa\WorkExperienceController;
use App\Http\Controllers\NotificationController;
use App\Http\Controllers\Public\HomeController;
use App\Http\Controllers\Public\OpportunityController as PublicOpportunityController;
use App\Http\Controllers\Public\ReviewController;
use App\Http\Controllers\Public\TalentDirectoryController;
use App\Http\Controllers\Public\WorkCatalogController;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/', HomeController::class)->name('home');

Route::get('/karya', [WorkCatalogController::class, 'index'])->name('works.index');
Route::get('/karya/{work:slug}', [WorkCatalogController::class, 'show'])->name('works.show');
Route::get('/talenta', [TalentDirectoryController::class, 'index'])->name('talent.index');
Route::get('/talenta/{user:username}', [PortfolioController::class, 'show'])->name('profile.show');
Route::get('/lowongan', [PublicOpportunityController::class, 'index'])->name('opportunities.index');

Route::middleware(['auth', 'verified'])->group(function (): void {
    Route::get('/dashboard', function (Request $request) {
        /** @var User $user */
        $user = $request->user();

        return redirect($user->role->homePath());
    })->name('dashboard');

    Route::get('/profil-saya', [PortfolioController::class, 'me'])->name('profile.me');
    Route::get('/karya/{work:slug}/unduh', [WorkCatalogController::class, 'download'])->name('works.download');
    Route::post('/karya/{work:slug}/ulasan', [ReviewController::class, 'store'])->name('reviews.store');
    Route::delete('/ulasan/{review}', [ReviewController::class, 'destroy'])->name('reviews.destroy');
    Route::post('/notifikasi/baca-semua', [NotificationController::class, 'markAllAsRead'])->name('notifications.read-all');
    Route::post('/notifikasi/{notificationId}/baca', [NotificationController::class, 'markAsRead'])->name('notifications.read');

    Route::middleware(['role:mahasiswa,admin'])->group(function (): void {
        Route::get('/profil-saya/edit', [PortfolioController::class, 'edit'])->name('mahasiswa.profile.edit');
        Route::get('/profil-saya/cv', [PortfolioController::class, 'cv'])->name('mahasiswa.cv.show');
        Route::post('/profil-saya/cv/ai-polish', [CvAiController::class, 'polish'])->name('mahasiswa.cv.ai-polish');
        Route::patch('/profil-saya', [PortfolioController::class, 'updateProfile'])->name('mahasiswa.profile.update');
        Route::post('/mahasiswa/karya', [WorkController::class, 'store'])->name('mahasiswa.works.store');
        Route::patch('/mahasiswa/karya/{work}', [WorkController::class, 'update'])->name('mahasiswa.works.update');
        Route::delete('/mahasiswa/karya/{work}', [WorkController::class, 'destroy'])->name('mahasiswa.works.destroy');
        Route::post('/mahasiswa/karya/{work}/sync-github', [WorkController::class, 'syncGithub'])->name('mahasiswa.works.sync-github');

        Route::post('/mahasiswa/prestasi', [AchievementController::class, 'store'])->name('mahasiswa.achievements.store');
        Route::patch('/mahasiswa/prestasi/{achievement}', [AchievementController::class, 'update'])->name('mahasiswa.achievements.update');
        Route::delete('/mahasiswa/prestasi/{achievement}', [AchievementController::class, 'destroy'])->name('mahasiswa.achievements.destroy');

        Route::post('/mahasiswa/pengalaman', [WorkExperienceController::class, 'store'])->name('mahasiswa.experiences.store');
        Route::patch('/mahasiswa/pengalaman/{workExperience}', [WorkExperienceController::class, 'update'])->name('mahasiswa.experiences.update');
        Route::delete('/mahasiswa/pengalaman/{workExperience}', [WorkExperienceController::class, 'destroy'])->name('mahasiswa.experiences.destroy');

        Route::post('/mahasiswa/organisasi', [OrganizationController::class, 'store'])->name('mahasiswa.organizations.store');
        Route::patch('/mahasiswa/organisasi/{organization}', [OrganizationController::class, 'update'])->name('mahasiswa.organizations.update');
        Route::delete('/mahasiswa/organisasi/{organization}', [OrganizationController::class, 'destroy'])->name('mahasiswa.organizations.destroy');

        Route::post('/lowongan/{opportunity:slug}/lamar', [PublicOpportunityController::class, 'apply'])->name('opportunities.apply');
    });

    Route::prefix('dosen')->name('dosen.')->middleware(['role:dosen,admin'])->group(function (): void {
        Route::get('/dashboard', DosenDashboardController::class)->name('dashboard');
        Route::get('/kurasi', [CurationController::class, 'index'])->name('curations.index');
        Route::patch('/kurasi/{work}', [CurationController::class, 'update'])->name('curations.update');
        Route::get('/talenta', [DosenTalentController::class, 'index'])->name('talent.index');
        Route::get('/lowongan', [DosenOpportunityController::class, 'index'])->name('opportunities.index');
        Route::post('/lowongan', [DosenOpportunityController::class, 'store'])->name('opportunities.store');
        Route::patch('/lowongan/{opportunity}/toggle', [DosenOpportunityController::class, 'toggleOpen'])->name('opportunities.toggle');
        Route::delete('/lowongan/{opportunity}', [DosenOpportunityController::class, 'destroy'])->name('opportunities.destroy');
        Route::patch('/lamaran/{application}', [DosenOpportunityController::class, 'reviewApplication'])->name('applications.review');
    });

    Route::prefix('admin')->name('admin.')->middleware(['role:admin'])->group(function (): void {
        Route::get('/dashboard', AdminDashboardController::class)->name('dashboard');
        Route::get('/akreditasi', [AccreditationController::class, 'index'])->name('accreditation.index');
        Route::patch('/akreditasi/{achievement}', [AccreditationController::class, 'verify'])->name('accreditation.verify');
        Route::get('/akreditasi/export', [AccreditationController::class, 'exportCsv'])->name('accreditation.export');

        Route::get('/master', [MasterDataController::class, 'index'])->name('master.index');
        Route::post('/master/users', [MasterDataController::class, 'storeUser'])->name('master.users.store');
        Route::delete('/master/users/{user}', [MasterDataController::class, 'destroyUser'])->name('master.users.destroy');
        Route::post('/master/categories', [MasterDataController::class, 'storeCategory'])->name('master.categories.store');
        Route::delete('/master/categories/{category}', [MasterDataController::class, 'destroyCategory'])->name('master.categories.destroy');
        Route::post('/master/skills', [MasterDataController::class, 'storeSkill'])->name('master.skills.store');
        Route::delete('/master/skills/{skill}', [MasterDataController::class, 'destroySkill'])->name('master.skills.destroy');
    });
});

require __DIR__.'/settings.php';
