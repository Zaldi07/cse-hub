<?php

namespace App\Http\Controllers\Mahasiswa;

use App\Enums\CurationStatus;
use App\Enums\WorkType;
use App\Http\Controllers\Controller;
use App\Http\Requests\Mahasiswa\StoreWorkRequest;
use App\Http\Requests\Mahasiswa\UpdateWorkRequest;
use App\Models\User;
use App\Models\Work;
use App\Services\GitHubMetadataService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class WorkController extends Controller
{
    public function __construct(
        public GitHubMetadataService $gitHubMetadataService,
    ) {}

    public function store(StoreWorkRequest $request): RedirectResponse
    {
        /** @var User $user */
        $user = $request->user();
        $validated = $request->validated();

        $isThesis = (bool) ($validated['is_thesis'] ?? false)
            || $validated['type'] === WorkType::MediaSkripsi->value;

        $thumbnailPath = null;
        if ($request->hasFile('thumbnail')) {
            $stored = $request->file('thumbnail')?->store('works/thumbnails', 'public');
            $thumbnailPath = $stored ? '/storage/'.$stored : null;
        }

        $mediaFilePath = null;
        if ($request->hasFile('media_file')) {
            $mediaFilePath = $request->file('media_file')?->store('works/media', 'local') ?: null;
        }

        $githubMeta = $this->gitHubMetadataService->fetchRepoMetadata($validated['repo_url'] ?? null);

        Work::create([
            'user_id' => $user->id,
            'category_id' => $validated['category_id'],
            'supervisor_id' => $validated['supervisor_id'],
            'title' => $validated['title'],
            'slug' => $this->generateUniqueSlug($validated['title']),
            'type' => $validated['type'],
            'is_thesis' => $isThesis,
            'summary' => $validated['summary'] ?? null,
            'description' => $validated['description'],
            'thumbnail_path' => $thumbnailPath,
            'media_file_path' => $mediaFilePath,
            'demo_url' => $validated['demo_url'] ?? null,
            'repo_url' => $validated['repo_url'] ?? null,
            'primary_language' => $githubMeta['language'] ?? ($validated['primary_language'] ?? null),
            'github_stars' => $githubMeta['stars'] ?? 0,
            'github_synced_at' => $githubMeta ? now() : null,
            'status' => CurationStatus::Pending,
            'curated_by' => null,
            'curated_at' => null,
        ]);

        return redirect()
            ->back()
            ->with('toast', [
                'type' => 'success',
                'message' => 'Karya berhasil diajukan dan menunggu persetujuan dosen pembimbing.',
            ]);
    }

    public function update(UpdateWorkRequest $request, Work $work): RedirectResponse
    {
        $validated = $request->validated();

        $isThesis = (bool) ($validated['is_thesis'] ?? false)
            || $validated['type'] === WorkType::MediaSkripsi->value;

        $thumbnailPath = $work->thumbnail_path;
        if ($request->hasFile('thumbnail')) {
            $this->deletePublicFile($work->thumbnail_path);
            $stored = $request->file('thumbnail')?->store('works/thumbnails', 'public');
            $thumbnailPath = $stored ? '/storage/'.$stored : $thumbnailPath;
        }

        $mediaFilePath = $work->media_file_path;
        if ($request->hasFile('media_file')) {
            if ($work->media_file_path && Storage::disk('local')->exists($work->media_file_path)) {
                Storage::disk('local')->delete($work->media_file_path);
            }
            $mediaFilePath = $request->file('media_file')?->store('works/media', 'local') ?: $mediaFilePath;
        }

        $supervisorChanged = (int) $validated['supervisor_id'] !== (int) $work->supervisor_id;
        $needsReapproval = $work->status === CurationStatus::Rejected || $supervisorChanged;
        $nextStatus = $needsReapproval ? CurationStatus::Pending : $work->status;

        $work->update([
            'category_id' => $validated['category_id'],
            'supervisor_id' => $validated['supervisor_id'],
            'title' => $validated['title'],
            'type' => $validated['type'],
            'is_thesis' => $isThesis,
            'summary' => $validated['summary'] ?? null,
            'description' => $validated['description'],
            'thumbnail_path' => $thumbnailPath,
            'media_file_path' => $mediaFilePath,
            'demo_url' => $validated['demo_url'] ?? null,
            'repo_url' => $validated['repo_url'] ?? null,
            'primary_language' => $validated['primary_language'] ?? $work->primary_language,
            'status' => $nextStatus,
            'curation_note' => $needsReapproval ? null : $work->curation_note,
            'curated_by' => $needsReapproval ? null : $work->curated_by,
            'curated_at' => $needsReapproval ? null : $work->curated_at,
        ]);

        return redirect()
            ->back()
            ->with('toast', [
                'type' => 'success',
                'message' => $needsReapproval
                    ? 'Karya diperbarui dan diajukan ulang untuk persetujuan dosen pembimbing.'
                    : 'Karya berhasil diperbarui.',
            ]);
    }

    public function destroy(Work $work): RedirectResponse
    {
        Gate::authorize('delete', $work);

        $this->deletePublicFile($work->thumbnail_path);

        if ($work->media_file_path && Storage::disk('local')->exists($work->media_file_path)) {
            Storage::disk('local')->delete($work->media_file_path);
        }

        $work->delete();

        return redirect()
            ->back()
            ->with('toast', ['type' => 'success', 'message' => 'Karya dihapus dari portofolio.']);
    }

    public function syncGithub(Work $work): RedirectResponse
    {
        Gate::authorize('update', $work);

        $meta = $this->gitHubMetadataService->fetchRepoMetadata($work->repo_url);

        if (! $meta) {
            return redirect()
                ->back()
                ->with('toast', [
                    'type' => 'error',
                    'message' => 'Metadata GitHub tidak dapat ditarik saat ini. Pastikan URL repositori publik valid.',
                ]);
        }

        $work->update([
            'github_stars' => $meta['stars'],
            'primary_language' => $meta['language'] ?? $work->primary_language,
            'github_synced_at' => now(),
        ]);

        return redirect()
            ->back()
            ->with('toast', ['type' => 'success', 'message' => 'Metadata repositori GitHub diperbarui.']);
    }

    private function generateUniqueSlug(string $title): string
    {
        $base = Str::slug($title) ?: 'karya';
        $slug = $base;
        $counter = 1;

        while (Work::where('slug', $slug)->exists()) {
            $slug = "{$base}-{$counter}";
            $counter++;
        }

        return $slug;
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
