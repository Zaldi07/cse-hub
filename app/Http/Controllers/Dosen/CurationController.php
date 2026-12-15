<?php

namespace App\Http\Controllers\Dosen;

use App\Enums\CurationStatus;
use App\Http\Controllers\Controller;
use App\Http\Requests\Dosen\CurateWorkRequest;
use App\Models\User;
use App\Models\Work;
use App\Notifications\ThesisCuratedNotification;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class CurationController extends Controller
{
    public function index(Request $request): Response
    {
        /** @var User $user */
        $user = $request->user();
        $status = trim((string) $request->string('status', CurationStatus::Pending->value));
        $search = trim((string) $request->string('search'));

        $baseQuery = Work::query();

        if (! $user->isAdmin()) {
            $baseQuery->where(function ($q) use ($user): void {
                $q->where('supervisor_id', $user->id)
                    ->orWhereNull('supervisor_id');
            });
        }

        $query = (clone $baseQuery)
            ->with([
                'user:id,name,username,nim,angkatan',
                'category:id,name,slug',
                'supervisor:id,name',
                'curator:id,name',
            ]);

        if ($status !== '' && $status !== 'all') {
            $query->where('status', $status);
        }

        if ($search !== '') {
            $query->where(function ($q) use ($search): void {
                $q->where('title', 'like', "%{$search}%")
                    ->orWhereHas('user', fn ($uq) => $uq->where('name', 'like', "%{$search}%")->orWhere('nim', 'like', "%{$search}%"));
            });
        }

        return Inertia::render('Dosen/Curations', [
            'works' => $query->latest()->paginate(12)->withQueryString(),
            'counts' => [
                'pending' => (clone $baseQuery)->where('status', CurationStatus::Pending)->count(),
                'approved' => (clone $baseQuery)->where('status', CurationStatus::Approved)->count(),
                'rejected' => (clone $baseQuery)->where('status', CurationStatus::Rejected)->count(),
            ],
            'filters' => [
                'status' => $status,
                'search' => $search,
            ],
        ]);
    }

    public function update(CurateWorkRequest $request, Work $work): RedirectResponse
    {
        /** @var User $user */
        $user = $request->user();
        $validated = $request->validated();

        $work->update([
            'status' => $validated['status'],
            'curation_note' => $validated['curation_note'] ?? null,
            'curated_by' => $user->id,
            'curated_at' => now(),
        ]);

        $work->loadMissing('user');
        if ($work->user) {
            $work->user->notify(new ThesisCuratedNotification($work, $user->name));
        }

        $message = $validated['status'] === CurationStatus::Approved->value
            ? 'Karya disetujui dan dipublikasikan ke katalog.'
            : 'Status dikembalikan ke mahasiswa dengan catatan revisi.';

        return redirect()
            ->back()
            ->with('toast', ['type' => 'success', 'message' => $message]);
    }
}
