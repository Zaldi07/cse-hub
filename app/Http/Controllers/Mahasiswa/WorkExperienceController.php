<?php

namespace App\Http\Controllers\Mahasiswa;

use App\Http\Controllers\Controller;
use App\Http\Requests\Mahasiswa\StoreWorkExperienceRequest;
use App\Http\Requests\Mahasiswa\UpdateWorkExperienceRequest;
use App\Models\User;
use App\Models\WorkExperience;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Gate;

class WorkExperienceController extends Controller
{
    public function store(StoreWorkExperienceRequest $request): RedirectResponse
    {
        /** @var User $user */
        $user = $request->user();
        $validated = $request->validated();
        $isCurrent = (bool) ($validated['is_current'] ?? false);

        WorkExperience::create([
            'user_id' => $user->id,
            'role' => $validated['role'],
            'company' => $validated['company'],
            'employment_type' => $validated['employment_type'],
            'location' => $validated['location'] ?? null,
            'start_date' => $validated['start_date'],
            'end_date' => $isCurrent ? null : ($validated['end_date'] ?? null),
            'is_current' => $isCurrent,
            'description' => $validated['description'] ?? null,
        ]);

        return redirect()
            ->back()
            ->with('toast', ['type' => 'success', 'message' => 'Pengalaman kerja berhasil ditambahkan.']);
    }

    public function update(UpdateWorkExperienceRequest $request, WorkExperience $workExperience): RedirectResponse
    {
        $validated = $request->validated();
        $isCurrent = (bool) ($validated['is_current'] ?? false);

        $workExperience->update([
            'role' => $validated['role'],
            'company' => $validated['company'],
            'employment_type' => $validated['employment_type'],
            'location' => $validated['location'] ?? null,
            'start_date' => $validated['start_date'],
            'end_date' => $isCurrent ? null : ($validated['end_date'] ?? null),
            'is_current' => $isCurrent,
            'description' => $validated['description'] ?? null,
        ]);

        return redirect()
            ->back()
            ->with('toast', ['type' => 'success', 'message' => 'Pengalaman kerja berhasil diperbarui.']);
    }

    public function destroy(WorkExperience $workExperience): RedirectResponse
    {
        Gate::authorize('delete', $workExperience);

        $workExperience->delete();

        return redirect()
            ->back()
            ->with('toast', ['type' => 'success', 'message' => 'Pengalaman kerja berhasil dihapus.']);
    }
}
