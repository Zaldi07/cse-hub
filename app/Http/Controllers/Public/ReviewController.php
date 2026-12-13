<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Http\Requests\Public\StoreReviewRequest;
use App\Models\Review;
use App\Models\User;
use App\Models\Work;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Gate;

class ReviewController extends Controller
{
    public function store(StoreReviewRequest $request, Work $work): RedirectResponse
    {
        Gate::authorize('view', $work);

        /** @var User $user */
        $user = $request->user();
        $validated = $request->validated();

        Review::create([
            'work_id' => $work->id,
            'user_id' => $user->id,
            'rating' => $validated['rating'],
            'comment' => $validated['comment'],
            'is_academic' => $user->isDosen(),
        ]);

        return redirect()
            ->back()
            ->with('toast', ['type' => 'success', 'message' => 'Ulasan berhasil dikirim.']);
    }

    public function destroy(Review $review): RedirectResponse
    {
        Gate::authorize('delete', $review);

        $review->delete();

        return redirect()
            ->back()
            ->with('toast', ['type' => 'success', 'message' => 'Ulasan dihapus.']);
    }
}
