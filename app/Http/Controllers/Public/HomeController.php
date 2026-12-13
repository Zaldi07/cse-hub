<?php

namespace App\Http\Controllers\Public;

use App\Enums\CurationStatus;
use App\Enums\UserRole;
use App\Http\Controllers\Controller;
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
            ->with(['user:id,name,username,nim,is_verified', 'category:id,name,slug'])
            ->orderByDesc('downloads_count')
            ->limit(3)
            ->get();

        $talents = User::query()
            ->where('role', UserRole::Mahasiswa)
            ->withCount([
                'works as works_count' => fn ($q) => $q->where('status', CurationStatus::Approved),
                'achievements as achievements_count',
            ])
            ->orderByDesc('works_count')
            ->limit(6)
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
        ];

        return Inertia::render('welcome', [
            'curatedWorks' => $works,
            'talentProfiles' => $talents,
            'careerOpenings' => $opportunities,
            'landingStats' => $stats,
        ]);
    }
}
