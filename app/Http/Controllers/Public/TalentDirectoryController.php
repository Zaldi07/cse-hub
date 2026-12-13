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

        $talentsQuery = User::query()
            ->where('role', UserRole::Mahasiswa)
            ->with(['skills:id,name,slug'])
            ->withCount([
                'works as works_count' => fn ($q) => $q->where('status', CurationStatus::Approved),
                'achievements as achievements_count',
            ]);

        if ($search !== '') {
            $talentsQuery->where(function ($query) use ($search): void {
                $query->where('name', 'like', "%{$search}%")
                    ->orWhere('nim', 'like', "%{$search}%")
                    ->orWhere('headline', 'like', "%{$search}%")
                    ->orWhere('bio', 'like', "%{$search}%");
            });
        }

        if ($skillSlug !== '') {
            $talentsQuery->whereHas('skills', fn ($sq) => $sq->where('slug', $skillSlug));
        }

        if ($angkatan !== '' && is_numeric($angkatan)) {
            $talentsQuery->where('angkatan', (int) $angkatan);
        }

        $angkatanList = User::query()
            ->where('role', UserRole::Mahasiswa)
            ->whereNotNull('angkatan')
            ->distinct()
            ->orderByDesc('angkatan')
            ->pluck('angkatan')
            ->values()
            ->all();

        return Inertia::render('Public/Talent/Index', [
            'talents' => $talentsQuery->orderByDesc('works_count')->paginate(12)->withQueryString(),
            'skills' => Skill::query()->orderBy('name')->get(['id', 'name', 'slug']),
            'angkatanList' => $angkatanList,
            'filters' => [
                'search' => $search,
                'skill' => $skillSlug,
                'angkatan' => $angkatan,
            ],
        ]);
    }
}
