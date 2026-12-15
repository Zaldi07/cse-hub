<?php

namespace App\Http\Controllers\Mahasiswa;

use App\Enums\CurationStatus;
use App\Enums\UserRole;
use App\Enums\WorkType;
use App\Http\Controllers\Controller;
use App\Http\Requests\Mahasiswa\UpdatePortfolioProfileRequest;
use App\Models\Category;
use App\Models\Skill;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class PortfolioController extends Controller
{
    public function me(Request $request): RedirectResponse
    {
        /** @var User $user */
        $user = $request->user();

        if (! $user->isMahasiswa()) {
            return redirect($user->role->homePath());
        }

        return redirect()->route('profile.show', $user->username ?? $user->id);
    }

    public function show(Request $request, User $user): Response
    {
        $viewer = $request->user();
        $isOwner = $viewer !== null && $viewer->id === $user->id;
        $canViewUnapproved = $isOwner || ($viewer !== null && ($viewer->isDosen() || $viewer->isAdmin()));

        $user->load(['skills:id,name,slug']);

        $worksQuery = $user->works()
            ->with(['category:id,name,slug', 'supervisor:id,name'])
            ->withCount('reviews')
            ->latest();

        if (! $canViewUnapproved) {
            $worksQuery->where('status', CurationStatus::Approved);
        }

        $achievements = $user->achievements()
            ->latest('year')
            ->latest()
            ->get();

        $workExperiences = $user->workExperiences()
            ->orderByDesc('is_current')
            ->orderByDesc('start_date')
            ->get();

        $organizations = $user->organizations()
            ->orderByDesc('is_current')
            ->orderByDesc('start_date')
            ->get();

        $applications = $isOwner
            ? $user->applications()
                ->with(['opportunity:id,title,slug,type,organization,course_name,location,deadline,is_open'])
                ->latest()
                ->get()
            : [];

        $workTypes = collect(WorkType::cases())->map(fn (WorkType $type): array => [
            'value' => $type->value,
            'label' => $type->label(),
        ])->all();

        return Inertia::render('Public/Talent/Show', [
            'profile' => $user,
            'works' => $worksQuery->get(),
            'achievements' => $achievements,
            'workExperiences' => $workExperiences,
            'organizations' => $organizations,
            'applications' => $applications,
            'isOwner' => $isOwner,
            'categories' => $isOwner ? Category::query()->orderBy('name')->get(['id', 'name', 'slug']) : [],
            'supervisors' => $isOwner ? User::query()->where('role', UserRole::Dosen)->orderBy('name')->get(['id', 'name', 'nip']) : [],
            'workTypes' => $isOwner ? $workTypes : [],
        ]);
    }

    public function cv(Request $request): Response
    {
        /** @var User $user */
        $user = $request->user();
        $user->load(['skills:id,name,slug']);

        $works = $user->works()
            ->with(['category:id,name,slug'])
            ->latest()
            ->get();

        $achievements = $user->achievements()
            ->latest('year')
            ->latest()
            ->get();

        $workExperiences = $user->workExperiences()
            ->orderByDesc('is_current')
            ->orderByDesc('start_date')
            ->get();

        $organizations = $user->organizations()
            ->orderByDesc('is_current')
            ->orderByDesc('start_date')
            ->get();

        return Inertia::render('Mahasiswa/CvBuilder', [
            'profile' => $user,
            'works' => $works,
            'achievements' => $achievements,
            'workExperiences' => $workExperiences,
            'organizations' => $organizations,
            'geminiConfigured' => (string) config('services.gemini.api_key', '') !== '',
        ]);
    }

    public function edit(Request $request): Response
    {
        /** @var User $user */
        $user = $request->user();
        $user->load(['skills:id,name,slug']);

        return Inertia::render('Mahasiswa/EditProfile', [
            'profile' => $user,
            'allSkills' => Skill::query()->orderBy('name')->get(['id', 'name', 'slug']),
        ]);
    }

    public function updateProfile(UpdatePortfolioProfileRequest $request): RedirectResponse
    {
        /** @var User $user */
        $user = $request->user();
        $validated = $request->validated();

        $skillIds = $validated['skill_ids'] ?? null;
        unset($validated['skill_ids'], $validated['avatar']);

        if ($request->hasFile('avatar')) {
            if ($user->avatar && str_starts_with($user->avatar, '/storage/')) {
                $relativePath = substr($user->avatar, strlen('/storage/'));
                if ($relativePath !== '' && Storage::disk('public')->exists($relativePath)) {
                    Storage::disk('public')->delete($relativePath);
                }
            }

            $stored = $request->file('avatar')?->store('avatars', 'public');
            if ($stored) {
                $validated['avatar'] = '/storage/'.$stored;
            }
        }

        $user->update($validated);

        if (is_array($skillIds)) {
            $user->skills()->sync($skillIds);
        }

        return redirect()
            ->route('profile.show', $user->username ?? $user->id)
            ->with('toast', ['type' => 'success', 'message' => 'Profil portofolio berhasil diperbarui.']);
    }
}
