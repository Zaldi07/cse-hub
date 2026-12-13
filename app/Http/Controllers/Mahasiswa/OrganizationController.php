<?php

namespace App\Http\Controllers\Mahasiswa;

use App\Http\Controllers\Controller;
use App\Http\Requests\Mahasiswa\StoreOrganizationRequest;
use App\Http\Requests\Mahasiswa\UpdateOrganizationRequest;
use App\Models\Organization;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Gate;

class OrganizationController extends Controller
{
    public function store(StoreOrganizationRequest $request): RedirectResponse
    {
        /** @var User $user */
        $user = $request->user();
        $validated = $request->validated();
        $isCurrent = (bool) ($validated['is_current'] ?? false);

        Organization::create([
            'user_id' => $user->id,
            'name' => $validated['name'],
            'position' => $validated['position'],
            'location' => $validated['location'] ?? null,
            'start_date' => $validated['start_date'],
            'end_date' => $isCurrent ? null : ($validated['end_date'] ?? null),
            'is_current' => $isCurrent,
            'description' => $validated['description'] ?? null,
        ]);

        return redirect()
            ->back()
            ->with('toast', ['type' => 'success', 'message' => 'Pengalaman organisasi berhasil ditambahkan.']);
    }

    public function update(UpdateOrganizationRequest $request, Organization $organization): RedirectResponse
    {
        $validated = $request->validated();
        $isCurrent = (bool) ($validated['is_current'] ?? false);

        $organization->update([
            'name' => $validated['name'],
            'position' => $validated['position'],
            'location' => $validated['location'] ?? null,
            'start_date' => $validated['start_date'],
            'end_date' => $isCurrent ? null : ($validated['end_date'] ?? null),
            'is_current' => $isCurrent,
            'description' => $validated['description'] ?? null,
        ]);

        return redirect()
            ->back()
            ->with('toast', ['type' => 'success', 'message' => 'Pengalaman organisasi berhasil diperbarui.']);
    }

    public function destroy(Organization $organization): RedirectResponse
    {
        Gate::authorize('delete', $organization);

        $organization->delete();

        return redirect()
            ->back()
            ->with('toast', ['type' => 'success', 'message' => 'Pengalaman organisasi berhasil dihapus.']);
    }
}
