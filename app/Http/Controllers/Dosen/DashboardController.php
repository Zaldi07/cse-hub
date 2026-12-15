<?php

namespace App\Http\Controllers\Dosen;

use App\Enums\ApplicationStatus;
use App\Enums\CurationStatus;
use App\Enums\UserRole;
use App\Http\Controllers\Controller;
use App\Models\Application;
use App\Models\Opportunity;
use App\Models\User;
use App\Models\Work;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function __invoke(Request $request): Response
    {
        /** @var User $user */
        $user = $request->user();

        $worksBase = Work::query();

        if (! $user->isAdmin()) {
            $worksBase->where(function ($q) use ($user): void {
                $q->where('supervisor_id', $user->id)
                    ->orWhereNull('supervisor_id');
            });
        }

        $pendingCurations = (clone $worksBase)
            ->where('status', CurationStatus::Pending)
            ->with(['user:id,name,username,nim', 'category:id,name', 'supervisor:id,name'])
            ->latest()
            ->limit(5)
            ->get();

        $recentApplications = Application::query()
            ->whereHas('opportunity', fn ($q) => $q->where('created_by', $user->id))
            ->with([
                'user:id,name,username,nim,angkatan,avatar',
                'opportunity:id,title,course_name',
            ])
            ->latest()
            ->limit(5)
            ->get();

        return Inertia::render('Dosen/Dashboard', [
            'stats' => [
                'pendingCurations' => (clone $worksBase)->where('status', CurationStatus::Pending)->count(),
                'approvedThesis' => (clone $worksBase)->where('status', CurationStatus::Approved)->count(),
                'openOpportunities' => Opportunity::query()->where('created_by', $user->id)->where('is_open', true)->count(),
                'pendingApplicants' => Application::query()
                    ->where('status', ApplicationStatus::Pending)
                    ->whereHas('opportunity', fn ($q) => $q->where('created_by', $user->id))
                    ->count(),
                'totalStudents' => User::query()->where('role', UserRole::Mahasiswa)->count(),
            ],
            'pendingCurations' => $pendingCurations,
            'recentApplications' => $recentApplications,
        ]);
    }
}
