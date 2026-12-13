<?php

namespace App\Http\Controllers\Public;

use App\Enums\ApplicationStatus;
use App\Enums\OpportunityType;
use App\Http\Controllers\Controller;
use App\Http\Requests\Public\ApplyOpportunityRequest;
use App\Models\Application;
use App\Models\Opportunity;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class OpportunityController extends Controller
{
    public function index(Request $request): Response
    {
        $type = trim((string) $request->string('type'));
        $search = trim((string) $request->string('search'));
        $user = $request->user();

        $query = Opportunity::query()
            ->where('is_open', true)
            ->with(['creator:id,name'])
            ->withCount('applications');

        if ($type !== '' && in_array($type, [OpportunityType::Asprak->value, OpportunityType::Alumni->value], true)) {
            $query->where('type', $type);
        }

        if ($search !== '') {
            $query->where(function ($q) use ($search): void {
                $q->where('title', 'like', "%{$search}%")
                    ->orWhere('organization', 'like', "%{$search}%")
                    ->orWhere('course_name', 'like', "%{$search}%")
                    ->orWhere('location', 'like', "%{$search}%");
            });
        }

        $appliedIds = $user
            ? Application::query()->where('user_id', $user->id)->pluck('opportunity_id')->all()
            : [];

        $opportunities = $query->latest()->paginate(12)->withQueryString();
        $opportunities->getCollection()->transform(function (Opportunity $opportunity) use ($appliedIds): Opportunity {
            $opportunity->setAttribute('has_applied', in_array($opportunity->id, $appliedIds, true));

            return $opportunity;
        });

        return Inertia::render('Public/Opportunities/Index', [
            'opportunities' => $opportunities,
            'filters' => [
                'type' => $type,
                'search' => $search,
            ],
        ]);
    }

    public function apply(ApplyOpportunityRequest $request, Opportunity $opportunity): RedirectResponse
    {
        Gate::authorize('apply', $opportunity);

        /** @var User $user */
        $user = $request->user();

        $existing = Application::query()
            ->where('opportunity_id', $opportunity->id)
            ->where('user_id', $user->id)
            ->exists();

        if ($existing) {
            return redirect()
                ->back()
                ->with('toast', ['type' => 'error', 'message' => 'Anda sudah mendaftar pada lowongan ini.']);
        }

        Application::create([
            'opportunity_id' => $opportunity->id,
            'user_id' => $user->id,
            'motivation' => $request->validated('motivation'),
            'status' => ApplicationStatus::Pending,
        ]);

        return redirect()
            ->back()
            ->with('toast', [
                'type' => 'success',
                'message' => 'Lamaran berhasil dikirim beserta tautan portofolio Anda.',
            ]);
    }
}
