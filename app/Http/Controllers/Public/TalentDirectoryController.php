<?php

namespace App\Http\Controllers\Public;

use App\Enums\CurationStatus;
use App\Enums\UserRole;
use App\Http\Controllers\Controller;
use App\Models\Skill;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class TalentDirectoryController extends Controller
{
    public function index(Request $request): Response
    {
        $search = trim((string) $request->string('search'));
        $skillSlug = trim((string) $request->string('skill'));
        $angkatan = trim((string) $request->string('angkatan'));
        $sort = trim((string) $request->string('sort', 'karya'));

        if (! in_array($sort, ['karya', 'prestasi', 'terbaru', 'nama'], true)) {
            $sort = 'karya';
        }

        $talentsQuery = User::query()
            ->where('role', UserRole::Mahasiswa)
            ->with(['skills:id,name,slug'])
            ->withCount([
                'works as works_count' => fn ($q) => $q->where('status', CurationStatus::Approved),
                'achievements as achievements_count',
                'workExperiences as work_experiences_count',
            ]);

        if ($search !== '') {
            $talentsQuery->where(function ($query) use ($search): void {
                $query->where('name', 'like', "%{$search}%")
                    ->orWhere('nim', 'like', "%{$search}%")
                    ->orWhere('headline', 'like', "%{$search}%")
                    ->orWhere('bio', 'like', "%{$search}%")
                    ->orWhereHas('skills', fn ($sq) => $sq->where('name', 'like', "%{$search}%"));
            });
        }

        if ($skillSlug !== '') {
            $talentsQuery->whereHas('skills', fn ($sq) => $sq->where('slug', $skillSlug));
        }

        if ($angkatan !== '' && is_numeric($angkatan)) {
            $talentsQuery->where('angkatan', (int) $angkatan);
        }

        match ($sort) {
            'prestasi' => $talentsQuery->orderByDesc('achievements_count')->orderByDesc('works_count')->orderBy('name'),
            'terbaru' => $talentsQuery->orderByDesc('angkatan')->orderByDesc('id'),
            'nama' => $talentsQuery->orderBy('name'),
            default => $talentsQuery->orderByDesc('works_count')->orderByDesc('achievements_count')->orderBy('name'),
        };

        $angkatanList = User::query()
            ->where('role', UserRole::Mahasiswa)
            ->whereNotNull('angkatan')
            ->distinct()
            ->orderByDesc('angkatan')
            ->pluck('angkatan')
            ->values()
            ->all();

        $skills = Skill::query()
            ->withCount([
                'users as users_count' => fn ($q) => $q->where('role', UserRole::Mahasiswa),
            ])
            ->orderByDesc('users_count')
            ->orderBy('name')
            ->get(['id', 'name', 'slug']);

        return Inertia::render('Public/Talent/Index', [
            'talents' => $talentsQuery->paginate(12)->withQueryString(),
            'skills' => $skills,
            'angkatanList' => $angkatanList,
            'filters' => [
                'search' => $search,
                'skill' => $skillSlug,
                'angkatan' => $angkatan,
                'sort' => $sort,
            ],
        ]);
    }
}
