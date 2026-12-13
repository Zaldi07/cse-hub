<?php

namespace App\Http\Controllers\Dosen;

use App\Enums\CurationStatus;
use App\Enums\UserRole;
use App\Http\Controllers\Controller;
use App\Models\Skill;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class TalentController extends Controller
{
    public function index(Request $request): Response
    {
        $search = trim((string) $request->string('search'));
        $skillSlug = trim((string) $request->string('skill'));
        $angkatan = trim((string) $request->string('angkatan'));

        $query = User::query()
            ->where('role', UserRole::Mahasiswa)
            ->with(['skills:id,name,slug'])
            ->withCount([
                'works as works_count' => fn ($q) => $q->where('status', CurationStatus::Approved),
                'achievements as achievements_count',
            ]);

        if ($search !== '') {
            $query->where(function ($q) use ($search): void {
                $q->where('name', 'like', "%{$search}%")
                    ->orWhere('nim', 'like', "%{$search}%")
                    ->orWhere('headline', 'like', "%{$search}%");
            });
        }

        if ($skillSlug !== '') {
            $query->whereHas('skills', fn ($sq) => $sq->where('slug', $skillSlug));
        }

        if ($angkatan !== '' && is_numeric($angkatan)) {
            $query->where('angkatan', (int) $angkatan);
        }

        return Inertia::render('Dosen/Talent', [
            'talents' => $query->orderByDesc('works_count')->paginate(12)->withQueryString(),
            'skills' => Skill::query()->orderBy('name')->get(['id', 'name', 'slug']),
            'filters' => [
                'search' => $search,
                'skill' => $skillSlug,
                'angkatan' => $angkatan,
            ],
        ]);
    }
}
