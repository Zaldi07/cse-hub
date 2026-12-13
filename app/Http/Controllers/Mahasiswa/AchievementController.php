<?php

namespace App\Http\Controllers\Mahasiswa;

use App\Enums\VerificationStatus;
use App\Http\Controllers\Controller;
use App\Http\Requests\Mahasiswa\StoreAchievementRequest;
use App\Http\Requests\Mahasiswa\UpdateAchievementRequest;
use App\Models\Achievement;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Facades\Storage;

class AchievementController extends Controller
{
    public function store(StoreAchievementRequest $request): RedirectResponse
    {
        /** @var User $user */
        $user = $request->user();
        $validated = $request->validated();

        $certificatePath = null;
        if ($request->hasFile('certificate')) {
            $stored = $request->file('certificate')?->store('achievements/certificates', 'public');
            $certificatePath = $stored ? '/storage/'.$stored : null;
        }

        Achievement::create([
            'user_id' => $user->id,
            'title' => $validated['title'],
            'organizer' => $validated['organizer'],
            'kind' => $validated['kind'],
            'level' => $validated['level'],
            'year' => $validated['year'],
            'credential_url' => $validated['credential_url'] ?? null,
            'certificate_path' => $certificatePath,
            'verification_status' => VerificationStatus::Pending,
        ]);

        return redirect()
            ->back()
            ->with('toast', ['type' => 'success', 'message' => 'Prestasi/sertifikasi ditambahkan untuk verifikasi prodi.']);
    }

    public function update(UpdateAchievementRequest $request, Achievement $achievement): RedirectResponse
    {
        $validated = $request->validated();

        $certificatePath = $achievement->certificate_path;
        if ($request->hasFile('certificate')) {
            $this->deletePublicFile($achievement->certificate_path);
            $stored = $request->file('certificate')?->store('achievements/certificates', 'public');
            $certificatePath = $stored ? '/storage/'.$stored : $certificatePath;
        }

        $achievement->update([
            'title' => $validated['title'],
            'organizer' => $validated['organizer'],
            'kind' => $validated['kind'],
            'level' => $validated['level'],
            'year' => $validated['year'],
            'credential_url' => $validated['credential_url'] ?? null,
            'certificate_path' => $certificatePath,
            'verification_status' => VerificationStatus::Pending,
            'verification_note' => null,
        ]);

        return redirect()
            ->back()
            ->with('toast', ['type' => 'success', 'message' => 'Data prestasi/sertifikasi diperbarui.']);
    }

    public function destroy(Achievement $achievement): RedirectResponse
    {
        Gate::authorize('delete', $achievement);

        $this->deletePublicFile($achievement->certificate_path);
        $achievement->delete();

        return redirect()
            ->back()
            ->with('toast', ['type' => 'success', 'message' => 'Data prestasi/sertifikasi dihapus.']);
    }

    private function deletePublicFile(?string $publicUrlPath): void
    {
        if (! $publicUrlPath || ! str_starts_with($publicUrlPath, '/storage/')) {
            return;
        }

        $relativePath = substr($publicUrlPath, strlen('/storage/'));

        if ($relativePath !== '' && Storage::disk('public')->exists($relativePath)) {
            Storage::disk('public')->delete($relativePath);
        }
    }
}
