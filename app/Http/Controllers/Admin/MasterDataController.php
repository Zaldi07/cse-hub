<?php

namespace App\Http\Controllers\Admin;

use App\Enums\UserRole;
use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\StoreMasterUserRequest;
use App\Models\Category;
use App\Models\Skill;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class MasterDataController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/MasterData', [
            'users' => User::query()
                ->whereIn('role', [UserRole::Mahasiswa, UserRole::Dosen])
                ->orderBy('role')
                ->orderBy('name')
                ->get(['id', 'name', 'username', 'email', 'role', 'nim', 'nip', 'angkatan', 'is_verified']),
            'categories' => Category::query()->withCount('works')->orderBy('name')->get(),
            'skills' => Skill::query()->withCount('users')->orderBy('name')->get(),
        ]);
    }

    public function storeUser(StoreMasterUserRequest $request): RedirectResponse
    {
        $validated = $request->validated();
        $baseUsername = Str::slug($validated['name']) ?: 'user';
        $username = $baseUsername;
        $counter = 1;

        while (User::where('username', $username)->exists()) {
            $username = "{$baseUsername}-{$counter}";
            $counter++;
        }

        User::create([
            'name' => $validated['name'],
            'username' => $username,
            'email' => $validated['email'],
            'password' => Hash::make($validated['password']),
            'email_verified_at' => now(),
            'role' => $validated['role'],
            'nim' => $validated['nim'] ?? null,
            'nip' => $validated['nip'] ?? null,
            'angkatan' => $validated['angkatan'] ?? null,
            'is_verified' => true,
        ]);

        return redirect()
            ->back()
            ->with('toast', ['type' => 'success', 'message' => 'Akun pengguna berhasil ditambahkan.']);
    }

    public function destroyUser(Request $request, User $user): RedirectResponse
    {
        if ($request->user()?->id === $user->id || $user->isAdmin()) {
            return redirect()
                ->back()
                ->with('toast', ['type' => 'error', 'message' => 'Akun Admin Prodi tidak dapat dihapus.']);
        }

        $user->delete();

        return redirect()
            ->back()
            ->with('toast', ['type' => 'success', 'message' => 'Akun pengguna dihapus.']);
    }

    public function storeCategory(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:80', 'unique:categories,name'],
            'description' => ['nullable', 'string', 'max:255'],
        ]);

        Category::create([
            'name' => $validated['name'],
            'slug' => Str::slug($validated['name']),
            'description' => $validated['description'] ?? null,
        ]);

        return redirect()
            ->back()
            ->with('toast', ['type' => 'success', 'message' => 'Kategori karya ditambahkan.']);
    }

    public function destroyCategory(Category $category): RedirectResponse
    {
        $category->delete();

        return redirect()
            ->back()
            ->with('toast', ['type' => 'success', 'message' => 'Kategori karya dihapus.']);
    }

    public function storeSkill(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:60', 'unique:skills,name'],
        ]);

        Skill::create([
            'name' => $validated['name'],
            'slug' => Str::slug($validated['name']),
        ]);

        return redirect()
            ->back()
            ->with('toast', ['type' => 'success', 'message' => 'Keahlian (skill tag) ditambahkan.']);
    }

    public function destroySkill(Skill $skill): RedirectResponse
    {
        $skill->delete();

        return redirect()
            ->back()
            ->with('toast', ['type' => 'success', 'message' => 'Keahlian dihapus.']);
    }
}
