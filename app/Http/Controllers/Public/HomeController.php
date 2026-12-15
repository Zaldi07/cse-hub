<?php

namespace App\Http\Controllers\Public;

use App\Enums\CurationStatus;
use App\Enums\UserRole;
use App\Http\Controllers\Controller;
use App\Models\Achievement;
use App\Models\Opportunity;
use App\Models\User;
use App\Models\Work;
use Inertia\Inertia;
use Inertia\Response;

class HomeController extends Controller
{
    public function __invoke(): Response
    {
        $works = Work::query()
            ->approved()
            ->with(['user:id,name,username,nim,avatar,is_verified', 'category:id,name,slug'])
            ->orderByDesc('downloads_count')
            ->limit(4)
            ->get();

        $talents = User::query()
            ->where('role', UserRole::Mahasiswa)
            ->select(['id', 'name', 'username', 'nim', 'angkatan', 'headline', 'avatar', 'is_verified'])
            ->with(['skills:id,name,slug'])
            ->withCount([
                'works as works_count' => fn ($q) => $q->where('status', CurationStatus::Approved),
                'achievements as achievements_count',
                'workExperiences as work_experiences_count',
            ])
            ->orderByDesc('works_count')
            ->orderBy('name')
            ->limit(10)
            ->get();

        $opportunities = Opportunity::query()
            ->where('is_open', true)
            ->latest()
            ->limit(6)
            ->get();

        $stats = [
            'students' => User::query()->where('role', UserRole::Mahasiswa)->count(),
            'works' => Work::query()->approved()->count(),
            'thesis' => Work::query()->approved()->where('is_thesis', true)->count(),
            'downloads' => (int) Work::query()->approved()->sum('downloads_count'),
            'contributors' => Work::query()->approved()->distinct('user_id')->count('user_id'),
            'achievements' => Achievement::query()->count(),
            'opportunities' => Opportunity::query()->where('is_open', true)->count(),
        ];

        $featuredThesis = $works->firstWhere('is_thesis', true) ?? $works->first();

        return Inertia::render('welcome', [
            'curatedWorks' => $works,
            'talentProfiles' => $talents,
            'careerOpenings' => $opportunities,
            'landingStats' => $stats,
            'featuredImpact' => $featuredThesis ? [
                'title' => $featuredThesis->title,
                'summary' => $featuredThesis->summary,
                'author' => $featuredThesis->user?->name ?? 'Mahasiswa Pilkom UPI',
                'thumbnail' => $featuredThesis->thumbnail_path,
            ] : null,
        ]);
    }
}
