<?php

namespace App\Http\Controllers\Public;

use App\Enums\CurationStatus;
use App\Enums\WorkType;
use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Work;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\HttpFoundation\Response as SymfonyResponse;

class WorkCatalogController extends Controller
{
    public function index(Request $request): Response
    {
        $search = trim((string) $request->string('search'));
        $categorySlug = trim((string) $request->string('category'));
        $type = trim((string) $request->string('type'));
        $onlyThesis = $request->boolean('thesis');
        $sort = trim((string) $request->string('sort', 'terbaru'));

        if (! in_array($sort, ['terbaru', 'populer', 'bintang'], true)) {
            $sort = 'terbaru';
        }

        $worksQuery = Work::query()
            ->where('status', CurationStatus::Approved)
            ->with(['user:id,name,username,nim,angkatan,avatar,is_verified', 'category:id,name,slug'])
            ->withCount('reviews');

        if ($search !== '') {
            $worksQuery->where(function ($query) use ($search): void {
                $query->where('title', 'like', "%{$search}%")
                    ->orWhere('summary', 'like', "%{$search}%")
                    ->orWhere('primary_language', 'like', "%{$search}%")
                    ->orWhereHas('user', fn ($uq) => $uq->where('name', 'like', "%{$search}%"));
            });
        }

        if ($categorySlug !== '') {
            $worksQuery->whereHas('category', fn ($cq) => $cq->where('slug', $categorySlug));
        }

        if ($type !== '') {
            $worksQuery->where('type', $type);
        }

        if ($onlyThesis) {
            $worksQuery->where('is_thesis', true);
        }

        match ($sort) {
            'populer' => $worksQuery->orderByDesc('downloads_count')->latest(),
            'bintang' => $worksQuery->orderByDesc('github_stars')->orderByDesc('downloads_count'),
            default => $worksQuery->latest(),
        };

        return Inertia::render('Public/Works/Index', [
            'works' => $worksQuery->paginate(12)->withQueryString(),
            'categories' => Category::query()->orderBy('name')->get(['id', 'name', 'slug']),
            'workTypes' => collect(WorkType::cases())->map(fn (WorkType $item): array => [
                'value' => $item->value,
                'label' => $item->label(),
            ])->all(),
            'filters' => [
                'search' => $search,
                'category' => $categorySlug,
                'type' => $type,
                'thesis' => $onlyThesis,
                'sort' => $sort,
            ],
        ]);
    }

    public function show(Request $request, Work $work): Response
    {
        Gate::authorize('view', $work);

        $work->load([
            'user:id,name,username,nim,angkatan,headline,avatar,github_url,linkedin_url,is_verified',
            'user.skills:id,name,slug',
            'category:id,name,slug',
            'supervisor:id,name,nip',
            'curator:id,name',
            'reviews' => fn ($query) => $query->with('user:id,name,username,role,avatar')->latest(),
        ]);

        return Inertia::render('Public/Works/Show', [
            'work' => $work,
            'canDownload' => $request->user() !== null && $request->user()->can('download', $work),
            'canReview' => $request->user() !== null,
        ]);
    }

    public function download(Request $request, Work $work): SymfonyResponse|RedirectResponse
    {
        Gate::authorize('download', $work);

        $work->increment('downloads_count');

        if ($work->media_file_path && Storage::disk('local')->exists($work->media_file_path)) {
            return Storage::disk('local')->download($work->media_file_path);
        }

        if ($work->demo_url) {
            return redirect()->away($work->demo_url);
        }

        if ($work->repo_url) {
            return redirect()->away($work->repo_url);
        }

        return response()->streamDownload(
            function () use ($work): void {
                echo "# {$work->title}\n\n";
                echo "Pembuat: {$work->user?->name}\n";
                echo "Kategori: {$work->category?->name}\n\n";
                echo "{$work->description}\n";
            },
            "{$work->slug}-info.txt",
            ['Content-Type' => 'text/plain; charset=UTF-8'],
        );
    }
}
