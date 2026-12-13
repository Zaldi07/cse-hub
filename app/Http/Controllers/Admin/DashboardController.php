<?php

namespace App\Http\Controllers\Admin;

use App\Enums\CurationStatus;
use App\Enums\UserRole;
use App\Enums\VerificationStatus;
use App\Http\Controllers\Controller;
use App\Models\Achievement;
use App\Models\Category;
use App\Models\Opportunity;
use App\Models\User;
use App\Models\Work;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function __invoke(): Response
    {
        $worksByCategory = Category::query()
            ->withCount(['works as count' => fn ($q) => $q->where('status', CurationStatus::Approved)])
            ->orderByDesc('count')
            ->get(['id', 'name'])
            ->map(fn (Category $cat): array => [
                'name' => $cat->name,
                'total' => (int) ($cat->count ?? 0),
            ])
            ->values()
            ->all();

        $achievementsByYear = DB::table('achievements')
            ->where('verification_status', VerificationStatus::Verified->value)
            ->selectRaw('year, COUNT(*) as total')
            ->groupBy('year')
            ->orderBy('year')
            ->get()
            ->map(fn (object $row): array => [
                'year' => (string) $row->year,
                'total' => (int) $row->total,
            ])
            ->values()
            ->all();

        return Inertia::render('Admin/Dashboard', [
            'stats' => [
                'students' => User::query()->where('role', UserRole::Mahasiswa)->count(),
                'lecturers' => User::query()->where('role', UserRole::Dosen)->count(),
                'works' => Work::query()->approved()->count(),
                'pendingWorks' => Work::query()->where('is_thesis', true)->where('status', CurationStatus::Pending)->count(),
                'verifiedAchievements' => Achievement::query()->where('verification_status', VerificationStatus::Verified)->count(),
                'pendingAchievements' => Achievement::query()->where('verification_status', VerificationStatus::Pending)->count(),
                'openOpportunities' => Opportunity::query()->where('is_open', true)->count(),
            ],
            'worksByCategory' => $worksByCategory,
            'achievementsByYear' => $achievementsByYear,
            'recentPendingAchievements' => Achievement::query()
                ->where('verification_status', VerificationStatus::Pending)
                ->with('user:id,name,username,nim,angkatan')
                ->latest()
                ->limit(5)
                ->get(),
        ]);
    }
}
