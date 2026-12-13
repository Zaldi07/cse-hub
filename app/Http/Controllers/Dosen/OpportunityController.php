<?php

namespace App\Http\Controllers\Dosen;

use App\Http\Controllers\Controller;
use App\Http\Requests\Dosen\ReviewApplicationRequest;
use App\Http\Requests\Dosen\StoreOpportunityRequest;
use App\Models\Application;
use App\Models\Opportunity;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class OpportunityController extends Controller
{
    public function index(Request $request): Response
    {
        /** @var User $user */
        $user = $request->user();

        $opportunities = Opportunity::query()
            ->when(! $user->isAdmin(), fn ($q) => $q->where('created_by', $user->id))
            ->with([
                'creator:id,name',
                'applications' => fn ($aq) => $aq
                    ->with([
                        'user:id,name,username,nim,angkatan,headline,avatar',
                        'user.skills:id,name,slug',
                    ])
                    ->withCount([])
                    ->latest(),
            ])
            ->withCount('applications')
            ->latest()
            ->get();

        return Inertia::render('Dosen/Opportunities', [
            'opportunities' => $opportunities,
        ]);
    }

    public function store(StoreOpportunityRequest $request): RedirectResponse
    {
        /** @var User $user */
        $user = $request->user();
        $validated = $request->validated();

        $tags = collect(explode(',', (string) ($validated['tags'] ?? '')))
            ->map(fn (string $tag): string => trim($tag))
            ->filter(fn (string $tag): bool => $tag !== '')
            ->values()
            ->all();

        $baseSlug = Str::slug($validated['title']) ?: 'lowongan';
        $slug = $baseSlug;
        $counter = 1;
        while (Opportunity::where('slug', $slug)->exists()) {
            $slug = "{$baseSlug}-{$counter}";
            $counter++;
        }

        Opportunity::create([
            'created_by' => $user->id,
            'type' => $validated['type'],
            'title' => $validated['title'],
            'slug' => $slug,
            'organization' => $validated['organization'],
            'course_name' => $validated['course_name'] ?? null,
            'location' => $validated['location'] ?? null,
            'highlight' => $validated['highlight'] ?? null,
            'quota' => $validated['quota'] ?? null,
            'tags' => $tags,
            'description' => $validated['description'],
            'requirements' => $validated['requirements'] ?? null,
            'external_url' => $validated['external_url'] ?? null,
            'deadline' => $validated['deadline'] ?? null,
            'is_open' => true,
        ]);

        return redirect()
            ->back()
            ->with('toast', ['type' => 'success', 'message' => 'Lowongan berhasil dibuka.']);
    }

    public function toggleOpen(Opportunity $opportunity): RedirectResponse
    {
        Gate::authorize('update', $opportunity);

        $opportunity->update([
            'is_open' => ! $opportunity->is_open,
        ]);

        return redirect()
            ->back()
            ->with('toast', [
                'type' => 'success',
                'message' => $opportunity->is_open ? 'Lowongan dibuka kembali.' : 'Lowongan ditutup.',
            ]);
    }

    public function destroy(Opportunity $opportunity): RedirectResponse
    {
        Gate::authorize('delete', $opportunity);

        $opportunity->delete();

        return redirect()
            ->back()
            ->with('toast', ['type' => 'success', 'message' => 'Lowongan dihapus.']);
    }

    public function reviewApplication(ReviewApplicationRequest $request, Application $application): RedirectResponse
    {
        /** @var User $user */
        $user = $request->user();
        $validated = $request->validated();

        $application->update([
            'status' => $validated['status'],
            'reviewer_note' => $validated['reviewer_note'] ?? null,
            'reviewed_by' => $user->id,
            'reviewed_at' => now(),
        ]);

        return redirect()
            ->back()
            ->with('toast', ['type' => 'success', 'message' => 'Status lamaran diperbarui.']);
    }
}
